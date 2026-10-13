# Contactformulieren van Shopestix en Shopesto

De formulieren sturen server-side naar `mail@shopestix.com`. De browser ontvangt pas een succesmelding als Mailgun de verzending accepteert. Een ingevuld verborgen veld wordt genegeerd. De server beperkt inzendingen via Upstash Redis tot 5 per IP per uur, 3 per e-mailadres per uur en 100 per site per dag. Als de limietdienst niet werkt, wordt er geen mail verstuurd.

Stel in **beide deployments** de volgende geheime omgevingsvariabelen in:

| Variabele | Waarde |
| --- | --- |
| `MAILGUN_API_KEY` | Mailgun API-sleutel met verzendrechten |
| `MAILGUN_DOMAIN` | Geverifieerd Mailgun-verzenddomein, bijvoorbeeld `mg.shopestix.com` |
| `MAILGUN_REGION` | `EU` als het domein in de EU-regio staat; anders `US` |
| `UPSTASH_REDIS_REST_URL` | HTTPS REST-URL van een Upstash Redis-database |
| `UPSTASH_REDIS_REST_TOKEN` | REST-token van die database |

Het afzenderadres is `contact@<MAILGUN_DOMAIN>`. Het ingevulde adres wordt alleen als antwoordadres gebruikt. Zet API-sleutels nooit in `NEXT_PUBLIC_`-variabelen of in de repository.

Na het instellen: herdeploy beide sites, stuur vanaf elke site één testbericht en controleer of het daadwerkelijk aankomt op `mail@shopestix.com`. Op 13 oktober 2026 zijn vanuit de lokale versies echte testmails via Mailgun bij mail@shopestix.com aangekomen. De online versies zijn nog niet gecontroleerd. Zonder Upstash-instellingen werkt in development een tijdelijke limiet in het serverproces; in production blijft Upstash verplicht.

Het sollicitatieformulier van Shopestix verstuurt persoonsgegevens en motivatie, maar geen bestand. Cv's kunnen apart naar `mail@shopestix.com` worden gestuurd.
