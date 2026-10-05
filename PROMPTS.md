# Promptlogboek

## 2026-10-02

**Vraag:** Zet het Shopesto design en de stageopdracht om naar een Next.js project.

**Aanpak:** De zes HTML schermen en `shopesto-data.js` bekeken. De productdata naar JSON omgezet, App Router routes gebouwd, gedeelde componenten gemaakt en een winkelmand met `localStorage` toegevoegd. De betaalstap uit het ontwerp is vervangen door een demo bevestiging zonder betaalmethode.

**Controle:** `npm run typecheck`, `npm run lint` en de productiebuild met webpack zijn geslaagd. De build toont alle zes routes. Voor de lokale controle is tijdelijk de al aanwezige Next.js installatie uit `frontend` gebruikt; een normale installatie in `shopesto` loopt via `npm ci`.

## 2026-10-02 · installatie herstellen

**Melding:** `npm.cmd ci` gaf fouten bij de gebruiker.

**Aanpak:** Installatie in de projectmap opnieuw uitgevoerd; die slaagde met 358 pakketten. De build bleek afhankelijk van het ophalen van Google Fonts. Geist en Geist Mono zijn nu lokaal opgenomen; Instrument Serif heeft een CSS fallback wanneer Google Fonts niet bereikbaar is.

**Controle:** `npm.cmd run build` slaagt met de eigen `node_modules` installatie en toont alle zes routes.

## 2026-10-02 · mobiel ontwerp

**Vraag:** Maak de webshop responsive voor telefoons.

**Aanpak:** De bestaande breekpunten uitgebreid voor schermen tot 720 en 480 px. De navigatie blijft horizontaal bereikbaar, productkaarten krijgen op smalle telefoons één kolom, en winkelmand, productkeuze, afrekenen en bevestiging stapelen zonder brede zijbalk.

**Controle:** TypeScript, lint en productiebuild zijn geslaagd. De weergave op een echt toestel of in browserapparaatmodus moet nog visueel worden nagelopen.

## 2026-10-02 · mobiele header

**Melding:** De header bleef op telefoon een brede desktoprij.

**Aanpak:** Onder 900 px staat het logo bovenaan naast menu en winkelmand, met het zoekveld op een eigen rij. De categorieën zitten achter een uitklapbaar menu. Onder 480 px verdwijnt het woord "Winkelmand" om de bovenrij compact te houden.

**Controle:** TypeScript, lint en productiebuild zijn geslaagd.

## 2026-10-02 · klantreis controleren

**Vraag:** Ga verder nadat de mobiele weergave is gecontroleerd.

**Aanpak:** Categoriepagina opnieuw laten starten bij wijzigingen in route of URL-filter. Opgeslagen winkelmandaantallen worden begrensd op de beschikbare voorraad.

**Controle:** TypeScript, lint en productiebuild slagen. Alle acht gecontroleerde URL's geven HTTP 200. Rekenvoorbeelden voor standaardverzending onder en boven €25, `DEAL10` en avondbezorging geven de verwachte totalen. Interactieve browsercontrole is in deze omgeving niet beschikbaar.

## 2026-10-02 · Vercel-publicatie

**Vraag:** Upload de webshop naar Vercel.

**Aanpak:** Aangemeld via de Vercel device flow, project `shopesto` in Vercel-team Shopesto aangemaakt en de productieversie via Vercel CLI gepubliceerd. De automatische GitHub-koppeling is geprobeerd, maar Vercel krijgt nog geen toegang tot de repository.

**Controle:** De Vercel-build is geslaagd. `https://shopesto.vercel.app` en alle zes webshoproutes geven publiek HTTP 200.

## 2026-10-02 · productafbeeldingen

**Melding:** Op de webshop stonden overal `productfoto`-placeholders.

**Aanpak:** Vier bij elkaar passende illustratievellen gegenereerd voor de 14 demo-producten. Ze zijn lokaal als WebP opgeslagen en via één gedeelde component gekoppeld aan home, categorie, productdetail, winkelmand en afrekenen.

**Controle:** Alle 14 product-ID's hebben een afbeeldingspaneel en er staan geen `productfoto`-placeholders meer in de Next.js-schermen. TypeScript, lint en productiebuild zijn geslaagd.

## 2026-10-05 · extra demo-producten

**Vraag:** Voeg meer producten toe met een afbeelding, voorraad en dezelfde velden als de bestaande catalogus.

**Aanpak:** Acht demo-producten toegevoegd aan `data/products.json`, verspreid over de zes categorieën. Twee nieuwe 2×2 illustratievellen gemaakt en gekoppeld via `components/product-visual.tsx`. Voor beide vellen is de prompt gebruikt: vier losstaande producten in gelijke kwadranten, zachte studioverlichting, licht mintgrijze achtergrond, zonder mensen, tekst of logo's. Vel 5 toont laptopstandaards, luchtreiniger, waterkoker en scheerapparaat; vel 6 toont solarlampen, dumbbells, oplaadstation en rijstkoker.

**Controle:** De catalogus bevat 22 unieke producten. Alle acht nieuwe detailpagina's geven HTTP 200 en blijven op 320 px binnen het scherm; afbeelding en voorraad zijn per product gecontroleerd. Prijzen, voorraad, beoordelingen en specificaties zijn demo-gegevens.

## 2026-10-05 · geloofwaardigere demo-prijzen

**Vraag:** Maak de prijsverschillen realistischer; de dumbbellset stond bijvoorbeeld voor €49 met €119 als doorgestreepte prijs.

**Aanpak:** Prijzen van alle 22 producten nagelopen. De nieuwe en gebruikte conditieprijzen liggen nu dichter bij de vergelijkprijs. Voor de dumbbellset is de vergelijkprijs €69, nieuw €59, bijna nieuw A €54 en bijna nieuw B €49. Vergelijkbare Nederlandse winkelprijzen zijn gebruikt als grove referentie; alle prijzen blijven fictieve demo-gegevens.

**Controle:** Elk conditieaanbod is goedkoper dan de vergelijkprijs en de prijs daalt van nieuw naar A naar B. Het hoogste getoonde kortingspercentage is 41%.

## 2026-10-05 · DEAL10-advertentie

**Vraag:** Maak een advertentie voor extra goedkope dealtjes met code `DEAL10` en zet er direct onder dat de webshop een demo is waarin niets echt wordt verkocht.

**Aanpak:** Een promotiebanner op de homepage toegevoegd met de bestaande kortingscode, een link naar de catalogus en een expliciete demomelding eronder. De banner is met HTML en CSS gemaakt.

**Controle:** Tekst, link en demomelding gecontroleerd op 320 px, 390 px en desktop. Geen horizontale overflow op deze breedtes.
