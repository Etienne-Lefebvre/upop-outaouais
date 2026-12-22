/* COURS DE L'UPOP OUTAOUAIS (mise à jour : 21 décembre 2026)
   C'est le seul fichier à modifier pour changer les cours.
   Un cours passe tout seul dans « Cours passés » le lendemain de sa dernière séance.

   date     : AAAA-MM-JJ. Laisser "" si l'information manque.
   contenu  : lien vers le contenu du cours sur En commun. Laisser "" en attendant.
   balado   : lien vers l'enregistrement d'une séance. Laisser "" en attendant.
   sansBalado : true si le cours ne sera pas dans le balado. */
const TROQUET = { nom: "Le Troquet", adresse: "41 rue Laval, Gatineau (secteur Hull)" };
const DERIVE = { nom: "À la Dérive", adresse: "1015 rue Jacques-Cartier, Gatineau (secteur Gatineau)" };

window.COURS = [
  { id: "urbanisme", saison: "Hiver 2027",
    titre: "L’urbanisme pour aménager des quartiers conviviaux", lieu: DERIVE, contenu: "",
    seances: [
      { date: "2027-03-07", debut: "19:00", fin: "21:00", titre: "Territoires, aménagement et urbanisme",
        avec: "Catherine Craig-St-Louis et Alexandre Bégin", agenda: "", facebook: "", balado: "" },
      { date: "2027-03-14", debut: "19:00", fin: "21:00", titre: "Mobilité",
        avec: "Catherine Craig-St-Louis, Patrick Robert-Meunier et Émilie Rachiele-Tremblay", agenda: "", facebook: "", balado: "" },
      { date: "2027-03-21", debut: "19:00", fin: "21:00", titre: "Logement",
        avec: "Catherine Craig-St-Louis et Raphaël Déry", agenda: "", facebook: "", balado: "" }
    ] },
  { id: "bien-etre", saison: "Automne 2026",
    titre: "Économie du bien-être", lieu: TROQUET, contenu: "",
    seances: [
      { date: "2026-11-25", debut: "19:00", fin: "21:00", titre: "Introduction et fondements",
        avec: "Andrew Gibson, Julie Martineau et Mathieu Charron",
        agenda: "https://calendar.app.google/sF8ENBcezeRKdiZo7", facebook: "https://www.facebook.com/events/1770689224422660/", balado: "" },
      { date: "2026-12-02", debut: "19:00", fin: "21:00", titre: "Applications régionales et économie sociale",
        avec: "Jean-Sébastien Caron de Montigny et Lynda Gagnon",
        agenda: "https://calendar.app.google/MSqgdoVzRdZZsb1n9", facebook: "https://www.facebook.com/events/2583763705464496/", balado: "" },
      { date: "2026-12-07", debut: "19:00", fin: "21:00", titre: "Travail non rémunéré et mobilisation",
        avec: "Marianne Pertuiset-Ferland et Yannick Beaudoin",
        agenda: "https://calendar.app.google/VPB3Nh6iMnVPeJfP8", facebook: "https://www.facebook.com/events/1126555209785808", balado: "" }
    ] },
  { id: "se-nourrir", saison: "Automne 2026",
    titre: "Se nourrir en Outaouais",
    sousTitre: "Un système alimentaire local, pour tous et en harmonie avec l’environnement", lieu: TROQUET, contenu: "",
    seances: [
      { date: "2026-10-19", titre: "Portrait partiel du système alimentaire industriel", avec: "",
        facebook: "https://www.facebook.com/events/1747973949839874", balado: "" },
      { date: "2026-10-26", titre: "Le gaspillage, la faim et le droit à l’alimentation", avec: "",
        facebook: "https://www.facebook.com/events/4652282441672737", balado: "" },
      { date: "2026-11-02", debut: "19:00", fin: "21:00", titre: "Solutions de production locale et écologique",
        avec: "Léa Birochau, Maxime Lelièvre et Noémie Lebrun",
        agenda: "https://calendar.app.google/7g4MKfjFwxKpjtVk7", facebook: "https://www.facebook.com/share/1D2xo31hTS/", balado: "" }
    ] },
  { id: "decroissance", saison: "Printemps 2026", sansBalado: true,
    titre: "La décroissance", lieu: TROQUET, contenu: "",
    seances: [
      { date: "2026-04-28", titre: "Démystifier la décroissance", avec: "", facebook: "https://www.facebook.com/events/1619681859353253", balado: "" },
      { date: "2026-05-05", titre: "Penser au-delà du capitalisme", avec: "", facebook: "https://www.facebook.com/events/1455239602963164", balado: "" },
      { date: "2026-05-12", titre: "L’action politique pour faire advenir la décroissance", avec: "", facebook: "https://www.facebook.com/events/1413140523342902", balado: "" }
    ] }
];
