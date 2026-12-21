/* COURS DE L'UPOP OUTAOUAIS (mise à jour : 13 décembre 2026)
   C'est le seul fichier à modifier pour changer les cours.
   Un cours passe tout seul dans « Cours passés » le lendemain de sa dernière séance.

   date     : AAAA-MM-JJ. Laisser "" si l'information manque.
   contenu  : lien vers le contenu du cours sur En commun. Laisser "" en attendant.
   balado   : lien vers l'enregistrement d'une séance. Laisser "" en attendant. */
const TROQUET = { nom: "Le Troquet", adresse: "41 rue Laval, Gatineau (secteur Hull)" };
const DERIVE = { nom: "À la Dérive", adresse: "1015 Jacques-Cartier, Gatineau (secteur Gatineau)" };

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
      { date: "", titre: "Séance 1", avec: "", facebook: "", balado: "" },
      { date: "", titre: "Séance 2", avec: "", facebook: "", balado: "" },
      { date: "2026-11-02", debut: "19:00", fin: "21:00", titre: "Séance 3",
        avec: "Léa Birochau, Maxime Lelièvre et Noémie Lebrun",
        agenda: "https://calendar.app.google/7g4MKfjFwxKpjtVk7", facebook: "https://www.facebook.com/share/1D2xo31hTS/", balado: "" }
    ] }
];
