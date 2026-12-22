---
name: UPop Outaouais
description: La bulle du logo devient une affiche de spectacle de bar
colors:
  kraft: "#cea27b"
  bleu: "#37aae9"
  jaune: "#ffc62e"
  vert: "#0a5f1b"
  mauve: "#b480c0"
  blanc: "#ffffff"
  nuit: "#08243a"
typography:
  display:
    fontFamily: "Montserrat Alternates, Trebuchet MS, sans-serif"
    fontSize: "clamp(2.2rem, 4.75vw, 4.7rem)"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Montserrat Alternates, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.95rem, 4.2vw, 3.3rem)"
    fontWeight: 800
    lineHeight: 1.06
  body:
    fontFamily: "Sofia Sans, Segoe UI, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  bulle: "30px"
components:
  button-primary:
    backgroundColor: "{colors.jaune}"
    textColor: "{colors.nuit}"
    padding: "0.75em 1.3em"
  button-solid:
    backgroundColor: "{colors.nuit}"
    textColor: "{colors.blanc}"
    padding: "0.75em 1.3em"
---

## Overview
Le logo donne tout : papier kraft, bulle bleue, ampoule jaune, coup de pinceau vert. L'accueil agrandit la bulle pour en faire une affiche, avec les séances présentées comme des dates de tournée.

## Colors
- Le kraft texturé est le fond de toutes les pages. Le bleu est réservé aux bulles.
- Le mauve de la bannière sert à une seule bande, au bas de la page À propos.
- Texte nuit sur kraft, bleu, jaune et mauve. Texte blanc sur vert et nuit. Jamais de texte blanc sur le bleu, qui manque de contraste (2,6 pour 1). Le numéro de la prochaine séance est nuit sur une étiquette blanche.

## Typography
Montserrat Alternates 800 italique pour les titres et les dates, parce que ses rondeurs rappellent les lettres du logo. Sofia Sans pour le reste.

## Layout
Titre à gauche, texte ou séances à droite. Une seule colonne sous 940 px.

## Elevation & Depth
Une seule ombre : la feuille blanche décalée de 10 px derrière la bulle, comme dans le logo.

## Shapes
Bulle à coins de 30 px avec une queue en bas à gauche. La même queue relie la section verte à la section jaune.

## Components
- **Affiche** : titre du cours, coup de pinceau, lieu, trois dates. La prochaine séance a son numéro sur une étiquette blanche, et les séances passées sont barrées.
- **Cours passé** : titre et lieu à gauche, séances à droite.
- **Épisode** : bouton d'écoute, cours, séance.
- **Groupe** : l'illustration de la bannière, sur kraft seulement, les pieds posés sur la bande verte.

## Do's and Don'ts
- Une seule bulle bleue par page, en haut.
- L'animation (pinceau, puis ampoule) joue une seule fois, à l'accueil.
- La gratuité vient du document de vision. Ne pas écrire « sans inscription » tant que l'équipe ne l'a pas confirmé.
