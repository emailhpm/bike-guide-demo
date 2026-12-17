/* Admin-Dashboard für HiLo sports (seit 17.12.2026): was vom gemeinsamen Dashboard admin/index.html abweicht. Felder erklärt in
   kunden/_vorlage/admin/kunde.js. Anlass: Sebastian im Check-in am 17.12. („Hat man da ein Dashboard, wie das benutzt wird, oder wie
   werten wir das nachher aus?“), er will auch sehen, ob Kunden eher daheim fahren oder Urlaubsreisen machen.
   Produkte, Preise, Bereiche, Plan-Fragen, Sitz-Check und Club wie im Test-Hub (hub/produkt-hub.html). Alle Mengen und Anteile sind
   Beispiele [Annahme], die 1.000 angemeldeten Bestandskunden wie auf der Startseite des Hubs, die Saison nach Sebastian (Anstieg ab
   Mitte Februar, Höhepunkt ab Ende März, dann über den Sommer) */
window.ADMIN_KUNDE = {
  id: "hilo-sports",
  name: "HiLo sports",
  hub: "HiLo Guide",
  logo: "bilder/logo.webp",
  farbe: "#0e6fb8",
  produkte: [
    { id: "sattel", name: "KOMFORO™ Fahrradsattel", kurz: "Sattel", anteil: .55 },
    { id: "transport", name: "E-Bike Transportschutz-Set", kurz: "Set", anteil: .45 }
  ],
  /* Menü des Hubs: Anteil der aktiven Kunden, die den Bereich im Zeitraum öffnen; produkt = nur im Guide zu diesem Produkt */
  bereiche: [
    { name: "Überblick", anteil: .9 },
    { name: "Sattel einstellen", anteil: .52, produkt: "sattel" },
    { name: "Hüllen anlegen", anteil: .57, produkt: "transport" },
    { name: "Sitz-Check", anteil: .31, produkt: "sattel" },
    { name: "Fragen", anteil: .26 },
    { name: "Reise-Plan", anteil: .37 },
    { name: "Touren", anteil: .33 },
    { name: "Ratgeber", anteil: .27 },
    { name: "Zubehör", anteil: .41 },
    { name: "Meine Bestellungen", anteil: .35 },
    { name: "HiLo Club", anteil: .44 },
    { name: "WhatsApp und „Frag das Team“", anteil: .09 }
  ],
  /* Ohne QR-Karte im Paket: Sebastian will den Einstieg online (Check-in 17.12.) */
  einstiege: [["Mails aus Klaviyo", 46], ["Danke-Seite", 17], ["WhatsApp", 11], ["Direkt oder Lesezeichen", 26]],
  geraete: [["Handy", 64], ["Desktop", 36]],
  inhalte: {
    titel: "Meistgelesen im Ratgeber", anteil: .2,
    werte: [
      ["E-Bike-Sattel: Breite, Polster, Neigung", 22, "sattel"], ["Die richtige Sitzposition", 18, "sattel"],
      ["Neuer Sattel: Sitzknochen und Eingewöhnung", 11, "sattel"], ["Fahrrad sicher am Heckträger", 19, "transport"],
      ["Komplett-Hülle oder Set? Der Test", 9, "transport"], ["Wetterschutz für dein E-Bike", 7, "transport"],
      ["Radreise planen: Etappen und Packliste", 15], ["Einmal um den Bodensee", 12], ["Der Donauradweg im Überblick", 10],
      ["Reifendruck: So viel Luft gehört rein", 8], ["Platten unterwegs: Schlauch flicken", 6], ["Kette reinigen und ölen", 5]
    ]
  },
  plan: {
    name: "Reise-Plan", kennzahl: "Reise-Pläne erstellt", satz: "einen Reise-Plan erstellt", ereignis: "Reise-Plan erstellt",
    anteil: .3, mitMail: .62, mitMailText: "mit Erinnerungen per Mail",
    fragen: [
      { titel: "Wohin geht die Reise?", werte: [["Italien", 31], ["Österreich", 17], ["Deutschland", 14], ["Frankreich", 9], ["Spanien", 8], ["Schweiz", 7], ["Portugal", 3], ["Anderes Land", 11]] },
      { titel: "Wie reisen die Räder mit?", werte: [["Heckträger am Auto", 63], ["Wohnmobil", 28], ["Wohnwagen", 9]] },
      { titel: "Wie lange?", sortieren: false, werte: [["1 Woche", 34], ["2 Wochen", 49], ["3 Wochen", 17]] },
      { titel: "Wie viele E-Bikes?", sortieren: false, werte: [["1 E-Bike", 18], ["2 E-Bikes", 71], ["3 E-Bikes", 11]] },
      { titel: "Wann geht's los?", art: "monate", werte: [2, 3, 7, 12, 16, 15, 13, 12, 11, 6, 2, 1] }
    ]
  },
  /* Sebastians Frage im Check-in. Den Wohnort kennt der Hub nicht: Touren-Suchen am Ziel des Reise-Plans gegen alle anderen Orte */
  einblicke: [{
    titel: "Eher daheim oder auf Reisen?",
    text: "Wo Kunden im Hub Touren suchen: am Ziel ihres Reise-Plans oder rund um andere Orte. Den Wohnort kennt der Hub nicht, andere Orte sind meist rund um zu Hause.",
    teile: [["Touren am Reiseziel", 38], ["Touren rund um andere Orte, meist daheim", 62]]
  }],
  checks: [{
    name: "Sitz-Check", produkt: "sattel", anteil: .26, frage: "Was merkst du beim Fahren?",
    werte: [["Druck im Dammbereich", 27], ["Die Sitzknochen tun weh", 21], ["Wunder Po nach der Tour", 17], ["Das Knie zwickt", 11], ["Druckstellen trotz gutem Sattel", 9], ["Ich rutsche hin und her", 8], ["Die Hände kribbeln", 7]]
  }],
  verkaeufe: {
    bestellungenProTag: 2.4, artikelProBestellung: 1.25, rabatt: .1,
    /* [Name, Preis laut Hub, Anteil, nur im Guide zu] */
    produkte: [
      ["Radunterhose Damen gepolstert", 53.99, 18, "sattel"], ["Radunterhose Herren gepolstert", 53.99, 14, "sattel"],
      ["Radunterhose Damen gepolstert, 2+1 gratis", 97.98, 5, "sattel"], ["Sattelbezug wasserdicht, 2 Stück", 17.99, 12, "sattel"],
      ["KOMFORO™ Fahrradsattel", 62.99, 5, "sattel"], ["Fahrradträger Warntafel Italien & Spanien", 43.19, 13, "transport"],
      ["Rahmen- und Pedal Schutz Set", 26.99, 10, "transport"], ["Heckträger Fahrradschutzhülle für 2 E-Bikes", 79.99, 7, "transport"],
      ["E-Bike Transportschutz-Set", 69.99, 6, "transport"], ["Wohnmobil Fahrradschutzhülle für 2–3 E-Bikes", 89.99, 3, "transport"],
      ["Radrucksack Allrounder 14", 62.99, 6]
    ],
    orte: [["Zubehör im Guide", 34], ["Mails aus Klaviyo", 25], ["Reise-Plan", 16], ["Sitz-Check", 8, "sattel"], ["HiLo Club", 9], ["„Nochmal bestellen“ in Meine Bestellungen", 8]],
    codes: [["HILO10", "10 % für Bestandskunden", .91], ["Club-Codes", "TAL5, PASS10, GIPFEL20, CLUB5", .38], ["WHATSAPP5", "5 € auf WhatsApp", .05], ["Geschenk-Codes", "am Gipfel", .04]]
  },
  extras: [{
    id: "club", titel: "HiLo Club", quelle: "Aus Shopify (Codes, die Shopify Flow beim Versand anlegt) und Klaviyo (Ereignis „Club Code“)",
    kennzahlen: [
      { label: "Mitglieder", basis: "angemeldet", faktor: 1, text: "alle angemeldeten Bestandskunden" },
      { label: "Codes verschickt", basis: "bestellungen", faktor: 2.6, text: "einer je versendeter Bestellung" },
      { label: "Codes eingelöst", basis: "bestellungen", faktor: 2.6, quote: .36 },
      { label: "Geschenke eingelöst", basis: "bestellungen", faktor: .05, text: "Sattelbezug am Gipfel" },
      { label: "E-Books geladen", basis: "aktiv", faktor: .07, text: "ab dem Pass" }
    ],
    stufen: { titel: "Mitglieder je Stufe", basis: "angemeldet", werte: [["Tal", 47], ["Pass", 26], ["Gipfel", 15], ["Danach, dauerhaft 5 %", 12]] }
  }],
  /* Ausgedachte Beispiele [Annahme], tage = vor wie vielen Tagen */
  feedback: [
    { tage: 0, name: "Lena Berger", mail: "lena@example.com", produkt: "transport", seite: "Hüllen anlegen", text: "Ein kurzes Video zur Motorhülle wäre super. Beim ersten Mal hat es bei mir 20 Minuten gedauert.", status: "neu" },
    { tage: 2, name: "Thomas Keller", mail: "thomas@example.com", produkt: "sattel", seite: "Sitz-Check", text: "Bei mir drückt es eher seitlich. Das fehlt mir bei den Antworten.", status: "neu" },
    { tage: 4, name: "Monika Sauer", mail: "monika@example.com", seite: "Reise-Plan", text: "Könnt ihr Kroatien aufnehmen? Wir fahren im Mai nach Istrien.", status: "neu" },
    { tage: 9, name: "Peter Wagner", mail: "peter@example.com", seite: "Touren", text: "Die Touren am Gardasee sind toll. Schön wäre ein Filter nach Länge.", status: "gelesen" },
    { tage: 16, name: "Andrea Huber", mail: "andrea@example.com", seite: "Meine Bestellungen", text: "Die Sendungsverfolgung ging erst am zweiten Tag.", status: "erledigt" },
    { tage: 23, name: "Jürgen Maier", mail: "juergen@example.com", seite: "HiLo Club", text: "Wann kommt mein Code? Meine Bestellung ist schon da.", status: "erledigt" },
    { tage: 41, name: "Sabine Lorenz", mail: "sabine@example.com", produkt: "sattel", seite: "Sattel einstellen", text: "Die Schritte mit Bildern wären für mich leichter zu verstehen.", status: "gelesen" },
    { tage: 67, name: "Klaus Brandt", mail: "klaus@example.com", produkt: "transport", seite: "Zubehör", text: "Gibt es die Warntafel auch für Kroatien?", status: "erledigt" }
  ],
  beispiel: {
    angemeldet: 1000, neuProTag: .75, besucheProTag: 46, wiederkehr: 2.4, wochenende: 1.3,
    saison: [.38, .55, 1, 1.15, 1.2, 1.22, 1.25, 1.2, .95, .7, .48, .42]
  }
};
