import { createHmac } from 'node:crypto';

export const runtime = 'nodejs';

const siteName = 'Shopesto';
const mailTo = 'mail@shopestix.com';
const limitScript = `
local count = redis.call('INCR', KEYS[1])
if count == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end
return count
`;
const localLimits = new Map<string, { count: number; expiresAt: number }>();

function value(form: FormData, key: string): string | null {
  const item = form.get(key);
  return typeof item === 'string' ? item.trim() : null;
}

function reply(message: string, status: number) {
  return Response.json({ message }, { status, headers: { 'Cache-Control': 'no-store' } });
}

async function checkLimit(key: string, max: number, seconds: number) {
  if (process.env.NODE_ENV === 'development' &&
      (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN)) {
    const now = Date.now();
    const previous = localLimits.get(key);
    const next = previous && previous.expiresAt > now
      ? { count: previous.count + 1, expiresAt: previous.expiresAt }
      : { count: 1, expiresAt: now + seconds * 1000 };
    localLimits.set(key, next);
    return next.count <= max;
  }
  const url = process.env.UPSTASH_REDIS_REST_URL!;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN!;
  const response = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(['EVAL', limitScript, 1, key, seconds]),
    cache: 'no-store',
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error('Rate limiter unavailable');
  const data: unknown = await response.json();
  if (!data || typeof data !== 'object' || !('result' in data)) {
    throw new Error('Invalid rate limit response');
  }
  const count = (data as { result: unknown }).result;
  if (typeof count !== 'number') throw new Error('Invalid rate limit count');
  return count <= max;
}

export async function POST(request: Request) {
  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.includes('application/x-www-form-urlencoded')) {
    return reply('Ongeldig formulier.', 415);
  }
  if (Number(request.headers.get('content-length') ?? 0) > 12000) {
    return reply('Het bericht is te lang.', 413);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply('Ongeldig formulier.', 400);
  }
  const name = value(form, 'name');
  const email = value(form, 'email');
  const message = value(form, 'message');
  const website = value(form, 'website');
  const subject = value(form, 'subject') ?? '';

  // Bots vullen dit veld vaak in. Geef geen aanwijzing dat het bericht is geweigerd.
  if (website) return reply('Bericht ontvangen.', 200);

  if (!name || name.length > 100 || !email || email.length > 254 ||
      !/^[^\s@\r\n]+@[^\s@\r\n]+\.[^\s@\r\n]+$/.test(email) ||
      !message || message.length > 5000 || subject.length > 100) {
    return reply('Controleer naam, e-mailadres en bericht.', 400);
  }

  const apiKey = process.env.MAILGUN_API_KEY;
  const domain = process.env.MAILGUN_DOMAIN;
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!apiKey || !domain ||
      (process.env.NODE_ENV !== 'development' && (!redisUrl || !redisToken)) ||
      !/^[-a-zA-Z0-9.]+$/.test(domain)) {
    console.error('Contactformulier is niet volledig geconfigureerd');
    return reply('Versturen is tijdelijk niet mogelijk. Probeer het later opnieuw.', 503);
  }

  const forwarded = request.headers.get('x-vercel-forwarded-for') ??
    request.headers.get('x-forwarded-for') ?? 'unknown';
  const ip = forwarded.split(',')[0]?.trim() || 'unknown';
  const hash = (input: string) => createHmac('sha256', apiKey).update(input).digest('hex');
  const prefix = `contact:${siteName.toLowerCase()}`;

  try {
    const allowedIp = await checkLimit(`${prefix}:ip:${hash(ip)}`, 5, 3600);
    const allowedEmail = await checkLimit(`${prefix}:email:${hash(email.toLowerCase())}`, 3, 3600);
    const allowedSite = await checkLimit(`${prefix}:all`, 100, 86400);
    if (!allowedIp || !allowedEmail || !allowedSite) {
      return reply('Je hebt te vaak een bericht gestuurd. Probeer het later opnieuw.', 429);
    }
  } catch (error) {
    console.error('Contactformulier: rate limiter niet bereikbaar', error);
    return reply('Versturen is tijdelijk niet mogelijk. Probeer het later opnieuw.', 503);
  }

  const region = process.env.MAILGUN_REGION === 'EU' ? 'api.eu.mailgun.net' : 'api.mailgun.net';
  const mail = new FormData();
  mail.set('from', `${siteName} contact <contact@${domain}>`);
  mail.set('to', mailTo);
  mail.set('h:Reply-To', email);
  mail.set('subject', `${siteName}: ${subject || 'nieuw contactbericht'}`);
  mail.set('text', `Naam: ${name}\nE-mail: ${email}\n\n${message}`);

  try {
    const response = await fetch(`https://${region}/v3/${domain}/messages`, {
      method: 'POST',
      headers: { Authorization: `Basic ${Buffer.from(`api:${apiKey}`).toString('base64')}` },
      body: mail,
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) {
      console.error('Mailgun weigerde het contactbericht', response.status);
      return reply('Versturen is niet gelukt. Probeer het later opnieuw.', 502);
    }
    return reply('Bericht verzonden.', 200);
  } catch (error) {
    console.error('Mailgun is niet bereikbaar', error);
    return reply('Versturen is niet gelukt. Probeer het later opnieuw.', 502);
  }
}
