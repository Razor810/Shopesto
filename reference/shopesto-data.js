(function () {
  const P = [
    {
      id: 'koptelefoon',
      name: 'Draadloze noise-cancelling koptelefoon',
      cat: 'Elektronica',
      sub: 'Audio',
      old: 249,
      rating: '4,7',
      reviews: 812,
      sold: 76,
      primary: 'new',
      offers: {
        new: { price: 129, stock: 24 },
        A: { price: 104, stock: 7 },
        B: { price: 89, stock: 3 },
      },
      desc: 'Over-ear koptelefoon met actieve ruisonderdrukking, tot 30 uur accuduur en snelladen. Comfortabele kussens voor lange sessies.',
      specs: [
        ['Accuduur', 'Tot 30 uur'],
        ['Verbinding', 'Bluetooth 5.3'],
        ['Ruisonderdrukking', 'Actief (ANC)'],
        ['Gewicht', '254 g'],
      ],
    },
    {
      id: 'airfryer',
      name: 'Airfryer XL 5,5 liter',
      cat: 'Keuken',
      sub: 'Airfryers',
      old: 119,
      rating: '4,6',
      reviews: 1204,
      sold: 88,
      primary: 'A',
      offers: {
        new: { price: 79, stock: 31 },
        A: { price: 59, stock: 9 },
        B: { price: 49, stock: 4 },
      },
      desc: 'Ruime airfryer voor 4 tot 6 personen met 8 programma’s, digitaal display en vaatwasserbestendige mand.',
      specs: [
        ['Inhoud', '5,5 liter'],
        ['Vermogen', '1700 W'],
        ['Programma’s', '8'],
        ['Vaatwasserbestendig', 'Ja'],
      ],
    },
    {
      id: 'smartwatch',
      name: 'Smartwatch met GPS en hartslagmeter',
      cat: 'Elektronica',
      sub: 'Wearables',
      old: 229,
      rating: '4,5',
      reviews: 431,
      sold: 52,
      primary: 'new',
      offers: { new: { price: 149, stock: 41 }, A: { price: 119, stock: 5 } },
      desc: 'Sporthorloge met ingebouwde GPS, hartslag- en slaapmeting en meer dan 100 sportprofielen. Waterdicht tot 50 meter.',
      specs: [
        ['Accuduur', 'Tot 12 dagen'],
        ['GPS', 'Ingebouwd'],
        ['Waterdicht', '5 ATM'],
        ['Scherm', '1,4" AMOLED'],
      ],
    },
    {
      id: 'steelstofzuiger',
      name: 'Steelstofzuiger 2-in-1 draadloos',
      cat: 'Huishouden',
      sub: 'Stofzuigers',
      old: 279,
      rating: '4,4',
      reviews: 296,
      sold: 91,
      primary: 'B',
      offers: {
        new: { price: 159, stock: 14 },
        A: { price: 119, stock: 6 },
        B: { price: 89, stock: 6 },
      },
      desc: 'Lichte steelstofzuiger die je ombouwt tot kruimelzuiger. Tot 45 minuten zuigen op één lading.',
      specs: [
        ['Looptijd', 'Tot 45 min'],
        ['Gewicht', '2,4 kg'],
        ['Opvangbak', '0,6 liter'],
        ['Laadtijd', '3,5 uur'],
      ],
    },
    {
      id: 'espresso',
      name: 'Espressomachine met melkopschuimer',
      cat: 'Keuken',
      sub: 'Koffie',
      old: 349,
      rating: '4,8',
      reviews: 588,
      sold: 70,
      primary: 'A',
      offers: {
        new: { price: 219, stock: 10 },
        A: { price: 169, stock: 12 },
        B: { price: 139, stock: 2 },
      },
      desc: 'Halfautomatische espressomachine met 15 bar pomp en stoompijpje voor cappuccino en latte macchiato.',
      specs: [
        ['Pompdruk', '15 bar'],
        ['Waterreservoir', '1,5 liter'],
        ['Melkopschuimer', 'Stoompijpje'],
        ['Opwarmtijd', '30 sec'],
      ],
    },
    {
      id: 'tandenborstel',
      name: 'Elektrische tandenborstel met app',
      cat: 'Verzorging',
      sub: 'Mondverzorging',
      old: 99,
      rating: '4,6',
      reviews: 2031,
      sold: 44,
      primary: 'new',
      offers: { new: { price: 49, stock: 63 } },
      desc: 'Sonische tandenborstel met drukcontrole, 4 poetsstanden en een app die je poetsgedrag bijhoudt.',
      specs: [
        ['Standen', '4'],
        ['Accuduur', 'Tot 3 weken'],
        ['Drukcontrole', 'Ja'],
        ['Opzetborstels', '2 meegeleverd'],
      ],
    },
    {
      id: 'speaker',
      name: 'Waterdichte bluetooth speaker',
      cat: 'Elektronica',
      sub: 'Audio',
      old: 89,
      rating: '4,5',
      reviews: 742,
      sold: 67,
      primary: 'A',
      offers: {
        new: { price: 55, stock: 20 },
        A: { price: 39, stock: 18 },
        B: { price: 32, stock: 5 },
      },
      desc: 'Compacte speaker met krachtig geluid, 15 uur speeltijd en waterdicht volgens IP67.',
      specs: [
        ['Speeltijd', '15 uur'],
        ['Waterdicht', 'IP67'],
        ['Verbinding', 'Bluetooth 5.0'],
        ['Gewicht', '540 g'],
      ],
    },
    {
      id: 'boormachine',
      name: 'Accuboormachine 18V met 2 accu’s',
      cat: 'Tuin & klussen',
      sub: 'Gereedschap',
      old: 139,
      rating: '4,7',
      reviews: 365,
      sold: 58,
      primary: 'new',
      offers: { new: { price: 79, stock: 27 }, A: { price: 64, stock: 4 } },
      desc: 'Krachtige schroefboormachine met 2 accu’s, snellader en koffer. Ideaal voor klussen in en om het huis.',
      specs: [
        ['Spanning', '18 V'],
        ['Accu’s', '2 × 2,0 Ah'],
        ['Koppel', '45 Nm'],
        ['Inclusief', 'Koffer en lader'],
      ],
    },
    {
      id: 'robotstofzuiger',
      name: 'Robotstofzuiger met dweilfunctie',
      cat: 'Huishouden',
      sub: 'Stofzuigers',
      old: 449,
      rating: '4,6',
      reviews: 973,
      sold: 62,
      primary: 'new',
      offers: {
        new: { price: 249, stock: 38 },
        A: { price: 199, stock: 8 },
        B: { price: 169, stock: 3 },
      },
      desc: 'Zuigt en dweilt in één keer, met laser-navigatie, app-bediening en automatische terugkeer naar het laadstation.',
      specs: [
        ['Navigatie', 'Laser (LiDAR)'],
        ['Looptijd', 'Tot 150 min'],
        ['Dweilfunctie', 'Ja'],
        ['App', 'Ja'],
      ],
    },
    {
      id: 'blender',
      name: 'Krachtige blender 1,8 liter',
      cat: 'Keuken',
      sub: 'Blenders',
      old: 129,
      rating: '4,5',
      reviews: 418,
      sold: 39,
      primary: 'B',
      offers: { new: { price: 79, stock: 16 }, B: { price: 52, stock: 7 } },
      desc: 'Blender met 1200 W motor en glazen kan voor smoothies, soepen en crushed ice.',
      specs: [
        ['Vermogen', '1200 W'],
        ['Inhoud', '1,8 liter'],
        ['Kan', 'Glas'],
        ['Snelheden', '6 + pulse'],
      ],
    },
    {
      id: 'haardroger',
      name: 'Ionische haardroger met diffuser',
      cat: 'Verzorging',
      sub: 'Haarverzorging',
      old: 79,
      rating: '4,4',
      reviews: 302,
      sold: 48,
      primary: 'A',
      offers: { new: { price: 45, stock: 22 }, A: { price: 34, stock: 9 } },
      desc: 'Lichte haardroger met ionentechnologie tegen pluizig haar, 3 warmtestanden en koude knop.',
      specs: [
        ['Vermogen', '2200 W'],
        ['Standen', '3 warmte, 2 snelheid'],
        ['Ionen', 'Ja'],
        ['Opzetstukken', 'Diffuser en blaasmond'],
      ],
    },
    {
      id: 'fitnesstracker',
      name: 'Fitness tracker met slaapanalyse',
      cat: 'Sport',
      sub: 'Wearables',
      old: 69,
      rating: '4,3',
      reviews: 655,
      sold: 71,
      primary: 'new',
      offers: { new: { price: 34, stock: 58 }, A: { price: 27, stock: 11 } },
      desc: 'Slanke tracker voor stappen, hartslag en slaap. Tot 14 dagen accuduur en meldingen van je telefoon.',
      specs: [
        ['Accuduur', 'Tot 14 dagen'],
        ['Waterdicht', '5 ATM'],
        ['Hartslag', '24/7'],
        ['Scherm', 'Kleur'],
      ],
    },
    {
      id: 'hogedrukreiniger',
      name: 'Hogedrukreiniger 135 bar',
      cat: 'Tuin & klussen',
      sub: 'Tuin',
      old: 199,
      rating: '4,5',
      reviews: 287,
      sold: 55,
      primary: 'B',
      offers: {
        new: { price: 129, stock: 12 },
        A: { price: 104, stock: 3 },
        B: { price: 89, stock: 5 },
      },
      desc: 'Hogedrukreiniger voor terras, auto en tuinmeubels, met slanghaspel en terrasreiniger.',
      specs: [
        ['Druk', '135 bar'],
        ['Vermogen', '1800 W'],
        ['Slang', '8 meter'],
        ['Inclusief', 'Terrasreiniger'],
      ],
    },
    {
      id: 'yogamat',
      name: 'Extra dikke yogamat met draagband',
      cat: 'Sport',
      sub: 'Fitness',
      old: 49,
      rating: '4,6',
      reviews: 518,
      sold: 34,
      primary: 'new',
      offers: { new: { price: 24, stock: 74 } },
      desc: 'Antislip yogamat van 10 mm voor extra comfort bij yoga, pilates en stretchen.',
      specs: [
        ['Dikte', '10 mm'],
        ['Afmeting', '183 × 61 cm'],
        ['Materiaal', 'NBR'],
        ['Inclusief', 'Draagband'],
      ],
    },
  ];
  const COND = {
    new: { label: 'Nieuw', short: 'Nieuw', info: 'Ongeopend, in de originele verpakking.' },
    A: {
      label: 'Bijna nieuw · A',
      short: 'Als nieuw',
      info: 'Verpakking geopend, ongebruikt of nauwelijks gebruikt. Geen zichtbare sporen.',
    },
    B: {
      label: 'Bijna nieuw · B',
      short: 'Lichte sporen',
      info: 'Werkt perfect. Kleine cosmetische sporen, beschreven en gefotografeerd.',
    },
  };
  const KEY = 'shopesto-cart';
  const read = () => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch (e) {
      return [];
    }
  };
  const write = (c) => {
    localStorage.setItem(KEY, JSON.stringify(c));
    window.dispatchEvent(new Event('shopesto-cart'));
  };
  const find = (id) => P.find((p) => p.id === id);
  window.SHOPESTO = {
    products: P,
    COND,
    find,
    eur: (n) =>
      '€' + (Math.round(n * 100) % 100 ? n.toFixed(2).replace('.', ',') : String(Math.round(n))),
    pct: (price, old) => Math.round((1 - price / old) * 100),
    cart: read,
    count: () => read().reduce((a, i) => a + i.qty, 0),
    add: (id, cond, qty) => {
      const c = read();
      const it = c.find((i) => i.id === id && i.cond === cond);
      if (it) it.qty += qty || 1;
      else c.push({ id, cond, qty: qty || 1 });
      write(c);
    },
    setQty: (id, cond, qty) => {
      let c = read();
      const it = c.find((i) => i.id === id && i.cond === cond);
      if (it) it.qty = qty;
      c = c.filter((i) => i.qty > 0);
      write(c);
    },
    clear: () => write([]),
    lines: () =>
      read()
        .map((i) => {
          const p = find(i.id);
          if (!p || !p.offers[i.cond]) return null;
          const o = p.offers[i.cond];
          return { ...i, p, price: o.price, total: o.price * i.qty, oldTotal: p.old * i.qty };
        })
        .filter(Boolean),
  };
})();
