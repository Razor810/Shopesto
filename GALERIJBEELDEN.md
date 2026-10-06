# Productgalerij

Gecontroleerd op 6 oktober 2026. Elk van de 22 demo-producten heeft twee afbeeldingen. De eerste is de bestaande close-up; de tweede toont het product vanuit een andere hoek of samen met de onderdelen die in de producttekst worden genoemd. De nieuwe beelden staan in `public/products/detail/<product-id>.webp`.

De Shopesto-producten hebben geen merk en modelnummer. Daarom zijn de beelden **gegenereerde illustraties**, geen echte productfoto's of bewijs van een bepaalde inhoud van een fysieke doos. De gebruikte referenties tonen hoe vergelijkbare echte producten en sets zijn opgebouwd. Voor een webshop met werkelijk leverbare artikelen moeten leverancier, modelnummer, officiële foto's en paklijst per artikel worden vastgelegd.

## Referenties voor beeld en setinhoud

| Demo-product | Referentie | Afgebeeld op de tweede afbeelding |
| --- | --- | --- |
| Accuboormachine | [GAMMA 18V set](https://www.gamma.nl/assortiment/gamma-accuboormachine-abm18-li-2/p/B560881) en [Bosch GSR 18V-45](https://www.bosch-professional.com/nl/nl/products/gsr-185-li-06019K3203) | Boor, twee accu's, lader en kunststof koffer. De koffer is een generiek voorbeeld, geen Bosch- of GAMMA-koffer. |
| Twee laptopstandaards | [Accezz verstelbare standaard](https://www.mediamarkt.nl/nl/product/_accezz-verstelbaar-en-opvouwbare-laptop-standaard-laag-geschikt-voor-laptop-standaard-150544210.html) | Twee standaards, een open en een opgevouwen. |
| Drie solarlampen | [Set van drie tuinlampen](https://www.bol.com/be/nl/p/cheqo-solar-tuinverlichting-tuinverlichting-op-zonne-energie-led-buitenverlichting-automatische-sensor-roestvrij-staal-warm-wit-licht-set-van-3-grondpin-verlichting-buitenverlichting-zonder-kabels-lange-levensduur/9300000240243816/) | Drie lampen met grondpen. |
| Dumbbellset | [Verstelbare 20 kg set](https://www.decathlon.nl/p/mp/dumbellset-halterset-kunststof-20-kg/d861362d-b893-4ba3-bd4a-a9057e777fc8/c1c249) | Twee dumbbells met losse gewichtsschijven en schroefsluitingen. Het gewicht van 20 kg geldt voor de hele set. |
| Elektrische tandenborstel | [Philips Sonicare 7900](https://www.philips.nl/c-p/HX9631_18/series-7900-advanced-whitening-elektrische-sonische-tandenborstel-met-app) | Een tandenborstel, twee opzetborstels en een lader. |
| Haardroger | [Emerio 2200 W](https://www.mediamarkt.nl/nl/product/_emerio-hd-122192-haardroger-zwart-164976728.html) | Haardroger met diffuser en blaasmond. |
| Hogedrukreiniger | [135 bar uitvoering met terrasreiniger](https://www.bol.com/nl/nl/p/hogedrukreiniger-met-patio-cleaner-en-vaste-borstel-1800-w-135-bar-440-l-u/9300000176533353/) | Machine, slang, pistool en terrasreiniger. |
| Robotstofzuiger | [MYBOT X10](https://www.mediamarkt.nl/nl/product/_mybot-robotstofzuiger-x10-zwart-175306983.html) | Robot met dweilaccessoire en laadstation. |
| 3-in-1 oplaadstation | [iSetchi 3-in-1](https://www.mediamarkt.nl/nl/product/_isetchi-3-in-1-15w-qi-oplaadstation-met-snelladen-voor-smartphone-smartwatch-and-oordopjes-oplaadstation-181778082.html) | De drie laadplekken met voorbeeldapparaten. Apparaten worden niet meegeleverd. |

Voor de overige producten is de tweede afbeelding een andere aanblik of een voorbeeld van een gebruikelijk onderdeel. De type- en specificatiereferenties voor alle 22 producten staan in [SPECIFICATIESCONTROLE.md](SPECIFICATIESCONTROLE.md). Accessoires die niet in de producttekst staan, mogen uit de afbeelding niet als meegeleverd worden afgeleid.

## Promptset

Modus: nieuwe AI-illustraties, met gerichte beeldbewerking voor correcties. Basisprompt: *'Square photorealistic studio product illustration of an unbranded [product], matching the existing Shopesto catalogue style: pale mint background, soft shadows, clean commercial lighting, no text or logos. Show [second angle or exact listed set contents], realistic proportions and count; do not add unlisted accessories.'* Per product zijn de naam, het aantal en de beschreven accessoires ingevuld. De smartwatch is nagewerkt om een niet vermelde extra band te verwijderen; bij de rijstkoker is een dubbele binnenpan verwijderd; bij de koptelefoon is een niet vermelde opbergtas verwijderd. De uitvoer is als 1200 × 1200 WebP opgeslagen.
