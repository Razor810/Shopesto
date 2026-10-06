# Shopesto demo webshop

Next.js App Router versie van de zes meegeleverde Shopesto HTML schermen. De productcatalogus komt uit `reference/shopesto-data.js` en is omgezet naar `data/products.json`.

## Starten

```powershell
cd shopesto
npm.cmd ci
npm.cmd run dev
```

Open daarna http://localhost:3000. Als Venobot al op poort 3000 draait, gebruik `npm.cmd run dev -- --port 3001`.

Voer deze commando's uit in `C:\Users\stage\venobot\shopesto`, niet in de hoofdmap van Venobot. `npm ci` kan waarschuwingen tonen over ESLint of een geblokkeerd optioneel installatiescript; de installatie is geslaagd zodra het commando eindigt met `added ... packages` en zonder `npm error`.

De routes zijn `/`, `/categorie/[slug]`, `/product/[id]`, `/winkelmand`, `/afrekenen` en `/bevestiging`. De winkelmand en kortingscode `DEAL10` staan alleen in de browser. De bevestiging is een demo: er is geen betaalfunctie, serverbestelling of e-mail.

De catalogus bevat 22 demo-producten. Elke productpagina heeft een close-up en een extra illustratie die de set, accessoires of een andere aanblik laat zien. De productafbeeldingen zijn originele AI-illustraties voor deze demo, geen foto's van specifieke merken of van de aangeboden artikelen. De aangeleverde HTML bevatte alleen `productfoto`-placeholders. De illustratievellen en extra galerijbeelden staan lokaal in `public/products`, zodat ze ook zonder externe afbeeldingsdienst laden. Prijzen, voorraad, beoordelingen en specificaties zijn voorbeeldgegevens; doorgestreepte prijzen zijn fictieve vergelijkprijzen, geen echte historische prijzen. De bronnen en keuzes voor de voorbeeldspecificaties staan in [SPECIFICATIESCONTROLE.md](SPECIFICATIESCONTROLE.md), de beeldkeuzes in [GALERIJBEELDEN.md](GALERIJBEELDEN.md).

## Publiceren

Deze map is een zelfstandige Git-repository voor [Razor810/Shopesto](https://github.com/Razor810/Shopesto). Importeer die repository in Vercel als **Next.js** project met de root directory op `/`. Er zijn geen omgevingsvariabelen nodig. Controleer na publicatie de productpagina, winkelmand, korting en demo bevestiging op telefoon en laptop.

De productieversie staat op [shopesto.vercel.app](https://shopesto.vercel.app). Nieuwe commits op `main` worden via de gekoppelde GitHub-repository automatisch door Vercel gepubliceerd.
