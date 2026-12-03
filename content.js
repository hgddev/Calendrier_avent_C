/* ============================================================
   CONTENU DU CALENDRIER — c'est LE fichier à modifier
   ============================================================ */

const CONFIG = {
  siteTitle: "Ton calendrier de l'Avent",
  forName: "",                         // ex : "Camille" → affiche "Pour Camille"
  subtitle: "24 petites surprises, une par jour, que pour toi ma vie.",
  year: 2026,                          // année des cases (1er → 24 décembre)
  backgroundImage: "assets/background.JPEG",  // image de fond (accueil + page des cases)
  footer: "Fait par ton copain hugodavx4",
  allowPreview: true,                  // true = on peut tester avec ?date=2026-12-15 dans l'URL
  // → mets false une fois le site prêt, avant de l'envoyer
};

/* ------------------------------------------------------------
   MODÈLE D'UNE CASE (copie-colle et remplis) :

   5: {
     layout: "polaroid",               // letter | polaroid | gallery | cinema | split | mosaic
     emoji: "🎄",                      // petit symbole derrière la porte
     cover: "assets/jour-05/cover.jpg",// (optionnel) image visible derrière la porte
     title: "Notre premier voyage",
     text: "Premier paragraphe.\nDeuxième paragraphe.",   // \n = nouveau paragraphe
     signature: "Ton amoureux",        // (optionnel, layout "letter")
     photos: [
       "assets/jour-05/photo1.jpg",
       { src: "assets/jour-05/photo2.jpg", caption: "Cette journée-là" },
     ],
     videos: [
       "assets/jour-05/video.mp4",                  // fichier dans le dépôt
       "https://www.youtube.com/watch?v=XXXXXXXXXXX" // ou lien YouTube / Vimeo
     ],
   }

   Les 6 dispositions :
   - letter   : lettre manuscrite sur papier, photos en dessous
   - polaroid : photos façon polaroïds penchés avec légendes
   - gallery  : grand carrousel de photos à faire glisser
   - cinema   : bloc sombre « cinéma », vidéo en vedette
   - split    : photos/vidéos d'un côté, texte de l'autre
   - mosaic   : mosaïque de photos
   Tout est optionnel : une case peut n'avoir qu'un texte, qu'une vidéo, etc.
   ------------------------------------------------------------ */

const DAYS = {
  1: {
    layout: "polaroid",               // letter | polaroid | gallery | cinema | split | mosaic
    emoji: "🎄",                      // petit symbole derrière la porte
    cover: "assets/jour-01/25FC2359-025F-4CC4-8374-865111F2774E.JPEG",// (optionnel) image visible derrière la porte
    title: "Notre rencontre",
    text: "Tout a commencé après un message que tu as reçu sur ton compte instagram... Je treouvé pae hasard en scrollat sur mon compte ! La première chose qui a attiré mon attention c'est le fait que tu faisait du vélo, comme moi  !\nLa vérité c'est que je suis tombé amoureux de toi dès notre première sortie",   // \n = nouveau paragraphe
    signature: "Ton amoureux",        // (optionnel, layout "letter")
    photos: [
      "assets/jour-01/IMG_4403.JPEG",
      { src: "assets/jour-01/IMG_4702.JPEG", caption: "Dès le premier jour" },
    ],
    videos: [
      "assets/jour-01/video.mp4",                  // fichier dans le dépôt
    ],
  },
  2: { layout: "polaroid", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  3: { layout: "gallery", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  4: { layout: "cinema", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  5: { layout: "split", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  6: { layout: "mosaic", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  7: { layout: "letter", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  8: { layout: "polaroid", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  9: { layout: "gallery", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  10: { layout: "cinema", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  11: { layout: "split", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  12: { layout: "mosaic", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  13: { layout: "letter", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  14: { layout: "polaroid", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  15: { layout: "gallery", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  16: { layout: "cinema", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  17: { layout: "split", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  18: { layout: "mosaic", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  19: { layout: "letter", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  20: { layout: "polaroid", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  21: { layout: "gallery", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  22: { layout: "cinema", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  23: { layout: "split", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  24: { layout: "mosaic", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
};


