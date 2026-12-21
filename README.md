# Site de l'UPop Outaouais (ébauche)

Voir le site : https://etienne-lefebvre.github.io/upop-outaouais/

Cette ébauche sert à s'entendre sur le contenu et l'apparence. Le site final sera dans WordPress. Le lien « Voir les questions à régler », en haut de chaque page, affiche ce qu'il reste à décider, à l'endroit concerné. Les moteurs de recherche sont priés de ne pas indexer le site.

## Changer les cours

Tout est dans le fichier `cours.js`. Copiez un cours existant, changez les valeurs et enregistrez.

- L'accueil montre le cours en cours, ou le prochain.
- Le lendemain de sa dernière séance, un cours passe tout seul dans « Cours passés ».
- Pour ajouter le contenu d'un cours, collez le lien En commun dans `contenu`.
- Pour ajouter un enregistrement, collez son lien dans `balado`, à la séance concernée.

Pour voir le site comme il sera à une autre date, ajoutez `?aujourdhui=2027-03-10` à la fin de l'adresse.

## Passer à WordPress

| Dans l'ébauche | Dans WordPress |
|---|---|
| `index.html`, `archives.html`, `balado.html`, `a-propos.html` | Quatre pages, une section de l'ébauche par bloc « Groupe » |
| En-tête et pied de page | Parties du modèle, modifiées une seule fois pour tout le site |
| Chaque cours de `cours.js` | Un article, dans la catégorie « À l'affiche » ou « Cours passés » |
| Couleurs et polices de `DESIGN.md` | Réglages « Styles » du thème |
| Page du balado | Le lecteur du service d'hébergement choisi |
| Bandeau et notes d'ébauche | À supprimer |

Dans WordPress, il faudra changer la catégorie d'un cours à la main quand il se termine, sauf si on installe une extension de calendrier.

À prévoir avant le transfert :

1. Choisir une adresse : un nom de domaine propre à l'UPop, ou une section du site de Décroissance Outaouais.
2. Répondre aux questions affichées dans l'ébauche.
3. Obtenir le fichier original du logo. Celui de l'ébauche vient de l'image publique du groupe En commun, en basse résolution.
4. Retirer la consigne `noindex` pour que le site soit trouvable.

## Provenance

La description de l'UPop vient de sa page publique sur En commun. Les polices Montserrat Alternates et Sofia Sans sont sous licence libre SIL Open Font License.
