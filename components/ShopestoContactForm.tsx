'use client';

import { type FormEvent, useState } from 'react';
import './contact-form.css';

export default function ShopestoContactForm() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setError('');
    try {
      const fields = new FormData(form);
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(
          Array.from(fields.entries()).map(([key, value]) => [key, String(value)]),
        ).toString(),
      });
      const result: { message?: string } = await response.json();
      if (!response.ok) throw new Error(result.message || 'Versturen is niet gelukt.');
      form.reset();
      setSent(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Versturen is niet gelukt.');
    } finally {
      setSending(false);
    }
  }

  if (sent) return <p role="status">Bedankt! Je bericht is verzonden.</p>;

  return (
    <form className="contact-form" onSubmit={submit}>
      <label htmlFor="contact-name">Naam</label>
      <input id="contact-name" name="name" maxLength={100} required autoComplete="name" />
      <label htmlFor="contact-email">E-mailadres</label>
      <input id="contact-email" name="email" type="email" maxLength={254} required autoComplete="email" />
      <label htmlFor="contact-subject">Onderwerp</label>
      <input id="contact-subject" name="subject" maxLength={100} />
      <label htmlFor="contact-message">Bericht</label>
      <textarea id="contact-message" name="message" rows={6} maxLength={5000} required />
      <div className="contact-trap" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {error && <p className="contact-error" role="alert">{error}</p>}
      <button className="button" type="submit" disabled={sending}>
        {sending ? 'Bezig met versturen...' : 'Verstuur bericht'}
      </button>
    </form>
  );
}
