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
    layout: "lettre",               // letter | polaroid | gallery | cinema | split | mosaic
    emoji: "🎄",                      // petit symbole derrière la porte
    cover: "assets/jour-01/25FC2359-025F-4CC4-8374-865111F2774E.JPEG",// (optionnel) image visible derrière la porte
    title: "Notre rencontre",
    text: "Pour commencer JE T'AIME ! \nTout a commencé après un message que tu as reçu sur ton compte instagram... Je t'ai trouvée par hasard en scrollant sur mon compte ! La première chose qui a attiré mon attention c'est le fait que tu faisait du vélo, comme moi  !\nLa vérité c'est que je suis tombé amoureux de toi dès notre première sortie\n Je tenait à te dire que depuis que je suis avec toi je ne vois plus le temps passer, tu es mon amoureuse depuis plus de 1 ans et demi et on ne sen rend même pas compte. Depuis le début aucun jour ne se ressemble, j'adore tout les moments que l'ont a passé emsebles depuis le début !! en plus ce calendrier va te rapeler plein de souvenir que l'ont a passé ensembles !\n J'aime être avec toi car être avec toi m'apaise.\n même si c'est aps tout les jours facile, je sais que même sije fais souvent des erreurs j'ai jaais autant aimé quelqu'un de ma vie et je pourrais tout faire pour toi\nEn se moment notamment je fais des erreurs et je m'en veux, je ne veut pas te perdre tu sais tu es l'amour de ma vie et je ferai tout pour que ça reste ainsi",   // \n = nouveau paragraphe
    signature: "Ton amoureux",        // (optionnel, layout "letter")
    photos: [
      { src: "assets/jour-01/IMG_4403.JPEG", caption: "La première fois au campus" },
      { src: "assets/jour-01/IMG_4702.JPEG", caption: "Notre première photo de couple" },
      { src: "assets/jour-01/IMG_4726.JPEG", caption: "La première fois que tu est veue me voir à une course" },
      { src: "assets/jour-01/25FC2359-025F-4CC4-8374-865111F2774E.JPEG", caption: "Mon anniversaire, tu  étais magnifique" },
      { src: "assets/jour-01/56674FB0-9BBA-46FB-A096-C3F144C40C92.PNG", caption: "Staterpackkk" },
      { src: "assets/jour-01/IMG_4661.JPEG", caption: "Après mon anniversaire !!" },


    ],
    videos: [
      "assets/jour-01/IMG_4716.MP4",                  // fichier dans le dépôt
    ],
  },

  2: {
    layout: "cinema",               // letter | polaroid | gallery | cinema | split | mosaic
    emoji: "🎄",                      // petit symbole derrière la porte
    cover: "assets/jour-02/b.JPEG",// (optionnel) image visible derrière la porte
    title: "Nos premières sorties",
    text: "Tu te souviens ? \n Pour ton anniversaire, on avait été proche de la mer la ou on avait mangé une salade et mangé du gateau !\nTu avais soufflé les bougies dans la voiture et on arrivait plus a respirer !\n et on avait ensuite été en bas sur la plage de galets avec un beau coucher de soleil\n Nos premieres sorties sont inoubliables, nos sorties vélo, nos sorties shopping, ou même les toutes les fois oû tu m'avait ramené de l'école !\nLa décla d'aujourd'hui c'est que j'ai jamais été aussi fière de toi de ma vie chaques jours tu deviens plus forte et tu me plais encore plus chaques jours, tu seras uen super infirmière je le sais !!! Ma future infirmlière à moi <3 tu me feras toutes mes piqures et mes prises de sang !!\nJe sais que c'est pas grand chose ce calendrier mais j'essaie de faire remonter nos premiers souvenirs à nous ! Car finalement je crois que le plus important c'est de pas oublier les débuts !\n En tout cas sache que je t'aimerais toujours quoi qu'il arrive je serait là je te le promet <3\nhugo_davx4 ;)",   // \n = nouveau paragraphe
    signature: "Ton amoureux",        // (optionnel, layout "letter")
    photos: [
      { src: "assets/jour-02/a.JPEG", caption: "" },
      { src: "assets/jour-02/b.JPEG", caption: "" },
      { src: "assets/jour-02/IMG_5011.JPEG", caption: "" },
      { src: "assets/jour-02/IMG_5038.JPEG", caption: "" },
      { src: "assets/jour-02/IMG_4986.JPEG", caption: "" },
      { src: "assets/jour-02/IMG_4996.JPEG", caption: "" },
      { src: "assets/jour-02/IMG_5300.JPEG", caption: "" },
      { src: "assets/jour-02/IMG_5311.JPEG", caption: "" },
      { src: "assets/jour-02/IMG_5470.JPEG", caption: "" },


    ],
    videos: [
      "assets/jour-02/IMG_4992.MP4",                  // fichier dans le dépôt
      "assets/jour-02/IMG_4999.MP4",                  // fichier dans le dépôt
      "assets/jour-02/IMG_5276.MP4",
      "assets/jour-02/IMG_5444.MP4",
      "assets/jour-02/IMG_5443.MP4",

    ],
  },


  3: {
    layout: "lettre",               // letter | polaroid | gallery | cinema | split | mosaic
    emoji: "🎄",                      // petit symbole derrière la porte
    cover: "assets/jour-03/IMG_9646.JPEG",// (optionnel) image visible derrière la porte
    title: "Nous et la nourriture une grande histoire d'amour",
    text: "Dès le premier jour ou on s'est vu, on est allés a la plage avec un burger king, c'est la que j'ai appris que tu n'aimait pas le fromage\n Et pui il y a les nombreux tacos...\n Nos sorties goûter au lidle\n Ou encore nos jeux tiktok, avec des bonbons bien sure !!!\n tu m'as aussi initié aux bols le matin... mais a vrai dire les tiens étaient et soint toujours plus photogéniques que les miens ;)\n\n Aujourd'hui j'aimerais te dire que tout ce que l'ont a vécu m'a permis d'évoluer et c'est surtout grâce à toi, j'ai une copine resplendissante à mes cotés, qui reste toujours souriante et surtout très très très jolie, Jusqu'ici je t'ai trouvé magnifique chaques jours depuis le premier jour sache le <3\n En tout cas j'oublierais jamais les moments de rire et les gros fous rire comme els moments plus tristes ! Chaques moments passé a tes cotés compte énormément a mes yeux !\n\n Je t'aime fort fort fort, Hugo le plus bo",   // \n = nouveau paragraphe
    signature: "Ton amoureux",        // (optionnel, layout "letter")
    photos: [
      { src: "assets/jour-03/IMG_5448.JPEG", caption: "" },
      { src: "assets/jour-03/IMG_5449.JPEG", caption: "" },
      { src: "assets/jour-03/IMG_5447.JPEG", caption: "" },
      { src: "assets/jour-03/IMG_7277.JPEG", caption: "" },
      { src: "assets/jour-03/IMG_7499.JPEG", caption: "" },
      { src: "assets/jour-03/IMG_7496.JPEG", caption: "" },
      { src: "assets/jour-03/IMG_8703.JPEG", caption: "" },
      { src: "assets/jour-03/IMG_9646.JPEG", caption: "" },
      { src: "assets/jour-03/IMG_9600.JPEG", caption: "" },



    ],
    videos: [
      "assets/jour-03/IMG_5053.MP4",
      "assets/jour-03/IMG_5315.MP4",
      "assets/jour-03/IMG_9470.MP4",

    ],
  },


  4: {
    layout: "polaroid",               // letter | polaroid | gallery | cinema | split | mosaic
    emoji: "🎄",                      // petit symbole derrière la porte
    cover: "assets/jour-04/IMG_0190.JPEG",// (optionnel) image visible derrière la porte
    title: "Nous, nos bétises et nos fous rires",
    text: "Cette fois c'est pour se remémorer certains moments rigolos et mignons ensembles, bon ya pas tout parce qu'il faut en garder pour les autres cases mais ya déjà de quoi sourire je te rassure !\n J'aimerais te rappeler que tu es uen fille superbe et que tu m'épates tout les jours, je te serait toujours reconnaissant par rapport à tout ce que tu as fait pour moi ! \n Tu as su me soutenir dans les moments difficiles et ça je m'en souviendrais pour toujours !!\nPour la case d'aujourd'hui je te propose de te remémorer de smoments divers comme des moments drôles qu'on a passé ensembles ou encore des moments mignons !\n Je t'aime fort ma vie <3 ",   // \n = nouveau paragraphe
    signature: "Ton amoureux",        // (optionnel, layout "letter")
    photos: [
      { src: "assets/jour-04/IMG_0190.JPEG", caption: "" },
      { src: "assets/jour-04/IMG_5458.JPEG", caption: "" },
      { src: "assets/jour-04/IMG_9664.JPEG", caption: "" },
      { src: "assets/jour-04/IMG_8545.JPEG", caption: "" },
      { src: "assets/jour-04/12F5A66E-9D1A-4B80-B013-D46B47609475.JPEG", caption: "" },
      { src: "assets/jour-04/IMG_5681.JPEG", caption: "" },



    ],
    videos: [
      "assets/jour-04/IMG_0044.MP4",
      "assets/jour-04/IMG_9459.MP4",
      "assets/jour-04/IMG_1924.MP4",
      "assets/jour-04/IMG_7881.MP4",
      "assets/jour-04/IMG_6823.MP4",
      "assets/jour-04/IMG_5843.MP4",
      "assets/jour-04/IMG_5493.MP4",

    ],
  },

  5: {
    layout: "cinema",               // letter | polaroid | gallery | cinema | split | mosaic
    emoji: "🎄",                      // petit symbole derrière la porte
    cover: "assets/jour-05/IMG_0294.JPEG",// (optionnel) image visible derrière la porte
    title: "Nous, nos bétises et nos fous rires",
    text: "Ajourd'hui, je veux te rappeler quelques moments inoubliables que nous avons partagés, pleins de rires et de complicité !\n Des grimacs surtout et de bons moments de fous rires !",   // \n = nouveau paragraphe
    signature: "Ton amoureux",        // (optionnel, layout "letter")
    photos: [
      { src: "assets/jour-05/IMG_0294.JPEG", caption: "" },
      { src: "assets/jour-05/81990201-F601-4E86-8980-726A0E8966D4.PNG", caption: "" },
      { src: "assets/jour-05/IMG_1887.JPEG", caption: "" },
      { src: "assets/jour-05/IMG_6354.JPEG", caption: "" },
      { src: "assets/jour-05/IMG_7320.PNG", caption: "" },
      { src: "assets/jour-05/IMG_8326.JPEG", caption: "" },
      { src: "assets/jour-05/IMG_9315.JPEG", caption: "" },
      { src: "assets/jour-05/IMG_9351.JPEG", caption: "" },
      { src: "assets/jour-05/IMG_9775.JPEG", caption: "" },



    ],
    videos: [
      "assets/jour-05/IMG_3999.MP4",
      "assets/jour-05/IMG_5498.MP4",
      "assets/jour-05/IMG_6245.MP4",
      "assets/jour-05/IMG_8549.MP4",
      "assets/jour-05/IMG_9320.MP4",
      "assets/jour-05/IMG_9546.MP4",
      "assets/jour-05/IMG_9618.MP4",
      "assets/jour-05/IMG_9987.MP4",


    ],
  },

  6: {
    layout: "mosaic",               // letter | polaroid | gallery | cinema | split | mosaic
    emoji: "🎄",                      // petit symbole derrière la porte
    cover: "assets/jour-06/IMG_1796.JPEG",// (optionnel) image visible derrière la porte
    title: "Nos vacances à asmerdam !",
    text: "Je vais te remémorer des souvenirs de mémorables qu'on a vécu ensembles lors de notre premier voyage !!!\nAmsterdam !!!\nJe t'aime fort ma vie <3",   // \n = nouveau paragraphe
    signature: "Ton amoureux",        // (optionnel, layout "letter")
    photos: [
      { src: "assets/jour-06/a0b1e4b4-dd72-433f-9199-7c7daf7c1aac.JPEG", caption: "" },
      { src: "assets/jour-06/FullSizeRender (1).JPEG", caption: "" },
      { src: "assets/jour-06/FullSizeRender.JPEG", caption: "" },
      { src: "assets/jour-06/IMG_1751.PNG", caption: "" },
      { src: "assets/jour-06/IMG_1796.JPEG", caption: "" },
      { src: "assets/jour-06/IMG_1863.JPEG", caption: "" },
      { src: "assets/jour-06/IMG_1868.JPEG", caption: "" },
      { src: "assets/jour-06/IMG_1885.JPEG", caption: "" },
      { src: "assets/jour-06/IMG_1887 (1).JPEG", caption: "" },
      { src: "assets/jour-06/IMG_1912.JPEG", caption: "" },
      { src: "assets/jour-06/IMG_1915.JPEG", caption: "" },
      { src: "assets/jour-06/IMG_1948.JPEG", caption: "" },
      { src: "assets/jour-06/IMG_2002.JPEG", caption: "" },
      { src: "assets/jour-06/IMG_2121.JPEG", caption: "" },
      { src: "assets/jour-06/IMG_7901.JPEG", caption: "" },
      { src: "assets/jour-06/IMG_7926.JPEG", caption: "" },
      { src: "assets/jour-06/IMG_7933.JPEG", caption: "" },
      { src: "assets/jour-06/IMG_7938.JPEG", caption: "" },
      { src: "assets/jour-06/IMG_7966.JPEG", caption: "" },
      { src: "assets/jour-06/IMG_7985.JPEG", caption: "" },
    ],
    videos: [
      "assets/jour-06/IMG_1934.MP4",
      "assets/jour-06/IMG_2086.MP4",
      "assets/jour-06/IMG_7881 (1).MP4",
      "assets/jour-06/IMG_7899.MP4",
      "assets/jour-06/IMG_7912.MP4",
      "assets/jour-06/IMG_7915.MP4",
      "assets/jour-06/IMG_7954.MP4",
      "assets/jour-06/IMG_7956.MP4",
    ],
  },

  7: {
    layout: "letter",
    emoji: "🎄",
    cover: "assets/jour-07/eef7911f-d1c8-49c9-b7f4-53c5fdced1ac.JPEG",
    title: "Nos vacances en Pologne tout les deux !!",
    text: "Cet été, on a été en Pologne chez ta famille. J'ai passé les meilleurs vacances de ma vie à tes cotés auprès de ta famille dans un environnement encore inconnu pour moi !\nJ'ai vraiment adoré rencontrer ta famille de Pologne et passer du temps avec eux que ce soit chez Ewa ou même voir ta mamie et tout le monde !\n On a visité plein d'endroits tu m'as fait découvrir là ou tu a grandis aussi et ça je l'oublierais jamais, c'était tellement bien !\n Tout ça pour dire que c'est avec toi que j'aime passer du temps et c'est avec toi que je veux continuer ma vie, je t'aime fort !",
    signature: "Ton chat <3",
    photos: [
      { src: "assets/jour-07/4b6c95ab-f050-40b0-b60b-71c98854f259.JPEG", caption: "" },
      { src: "assets/jour-07/05f7f665-f2ba-4994-9ba0-4bd697ebe150.JPEG", caption: "" },
      { src: "assets/jour-07/7B45F16F-42B8-463A-B7BC-DDD9A4386E7E.JPEG", caption: "" },
      { src: "assets/jour-07/00906d72-174f-4f03-9250-6f0225f4e2ea.JPEG", caption: "" },
      { src: "assets/jour-07/d47afc68-0b6e-4bdf-a281-fa72b3e1ac08.JPEG", caption: "" },
      { src: "assets/jour-07/eef7911f-d1c8-49c9-b7f4-53c5fdced1ac.JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9547.JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9554.JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9561.JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9562.JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9564.JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9570.JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9571.PNG", caption: "" },
      { src: "assets/jour-07/IMG_9584.JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9587.JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9600 (1).JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9605.JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9607.JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9611.JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9625.JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9626.JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9646 (1).JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9662.JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9683.JPEG", caption: "" },
      { src: "assets/jour-07/IMG_9688.JPEG", caption: "" },
    ],

    videos: [
      "assets/jour-07/IMG_9545.MP4",
      "assets/jour-07/IMG_9546 (1).MP4",
      "assets/jour-07/IMG_9551.MP4",
      "assets/jour-07/IMG_9568.MP4",
      "assets/jour-07/IMG_9575.MP4",
      "assets/jour-07/IMG_9577.MP4",
      "assets/jour-07/IMG_9580.MP4",
      "assets/jour-07/IMG_9606.MP4",
      "assets/jour-07/IMG_9618 (1).MP4",
      "assets/jour-07/IMG_9685.MP4",
    ],
  },

  8: {
    layout: "split",
    emoji: "🎄",
    cover: "assets/jour-08/IMG_0033.JPEG",
    title: "MIMIE et MOI",
    text: "MIMIE et moi partout !!!\n\nLà ya plein plein plein de photos de nous mignonnes ensemble et drôle des fois ou juste jolies !\nEn tout cas on est très beaux !\nje t'aime fort fort fort ma vie <3",
    signature: "ton petit chouchou ;)",
    photos: [
      { src: "assets/jour-08/IMG_0033.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_0295.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_1923.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_3858.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_3997.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_5318.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_5459.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_5487 (1).JPEG", caption: "" },
      { src: "assets/jour-08/IMG_5495.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_5499.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_5560.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_5562.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_5564.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_5623.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_5872.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_6217.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_6558.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_6567.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_6678.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_6974.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_7041.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_7042.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_7112.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_7243.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_7846.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_7986.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_8532.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_8557.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_8699.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_8943.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_9257.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_9351 (1).JPEG", caption: "" },
      { src: "assets/jour-08/IMG_9388.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_9452.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_9456.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_9482.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_9554.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_9562.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_9648.JPEG", caption: "" },
      { src: "assets/jour-08/IMG_9775 (1).JPEG", caption: "" },
    ],
    videos: [],
  },


  9: {
    layout: "polaroid",
    emoji: "🚴‍♀️",
    cover: "assets/jour-09/C2EB9BC5-47ED-450D-B8AD-D97F51651E61.PNG",
    title: "Ma cycliste à moi !!",
    text: "J'adore quand on roule ensemble et qu'on passe du temps ensemble à vélo !! \nJe t'aime beaucoup !!",
    signature: "❤️",
    photos: [
      "assets/jour-09/C2EB9BC5-47ED-450D-B8AD-D97F51651E61.PNG",
      "assets/jour-09/D3D775AC-6102-49AA-BFD5-F1BBCEBFDB50.PNG",
      "assets/jour-09/IMG_0115.JPEG",
      "assets/jour-09/IMG_3992.JPEG",
      "assets/jour-09/IMG_4001.JPEG",
      "assets/jour-09/IMG_6707.JPEG",
      "assets/jour-09/IMG_6734.JPEG",
      "assets/jour-09/IMG_8526.JPEG",
      "assets/jour-09/IMG_8673.JPEG",
      "assets/jour-09/IMG_8691.JPEG"
    ],
    videos: [
      "assets/jour-09/copy_6E7D8356-124B-48D5-8483-FF591206549C.MP4",
      "assets/jour-09/IMG_3983.MP4",
      "assets/jour-09/IMG_3999.MP4",
      "assets/jour-09/IMG_6689.MP4",
      "assets/jour-09/IMG_6729.MP4",
      "assets/jour-09/IMG_6740.MP4",
      "assets/jour-09/IMG_6741.MP4",
      "assets/jour-09/IMG_8443.MP4"
    ]
  },

  10: {
    layout: "cinema",
    emoji: "🎬",
    cover: "assets/jour-10/IMG_5182.JPEG",
    title: "Des conneries ! Toujours plus de conneries !",
    text: "Aujourd'hui je veux te rappeler que j'adore quand on fait des conneries ensembles, que ce soit à vélo, en voiture ou même à pied !\nJe t'aime fort ma vie <3",
    signature: "❤️",
    photos: [
      "assets/jour-10/IMG_5182.JPEG",
      "assets/jour-10/IMG_6108.JPEG",
      "assets/jour-10/IMG_9106.JPEG"
    ],
    videos: [
      "assets/jour-10/IMG_5054.MP4",
      "assets/jour-10/IMG_5313.MP4",
      "assets/jour-10/IMG_5444.MP4",
      "assets/jour-10/IMG_5456.MP4",
      "assets/jour-10/IMG_5457.MP4",
      "assets/jour-10/IMG_6121.MP4",
      "assets/jour-10/IMG_6570.MP4",
      "assets/jour-10/IMG_8439.MP4",
      "assets/jour-10/IMG_8543.MP4",
      "assets/jour-10/IMG_8720.MP4"
    ]
  },


  11: {
    layout: "polaroid",
    emoji: "🎬",
    cover: "assets/jour-11/IMG_9457.JPEG",
    title: "Notre périple à Belle-île !",
    text: "La tu vas voir toutes les dingueries et les souvenirs autant bons que mauvais à belle île !!\nJe t'aime fort ma vie <3",
    signature: "❤️",
    photos: [
      "assets/jour-11/IMG_9457.JPEG",
      "assets/jour-11/IMG_9467.JPEG",
      "assets/jour-11/IMG_9474.JPEG",
      "assets/jour-11/IMG_9485.JPEG"
    ],
    videos: [
      "assets/jour-11/IMG_9462.MP4",
      "assets/jour-11/IMG_9466.MP4",
      "assets/jour-11/IMG_9470.MP4",
      "assets/jour-11/IMG_9477.MP4",
      "assets/jour-11/IMG_9478.MP4",
      "assets/jour-11/IMG_9481.MP4"
    ]
  },

  12: {
    layout: "mosaic",
    emoji: "",
    cover: "assets/jour-12/IMG_3858.JPEG",
    title: "ptites grimaces",
    text: "",
    signature: "",
    photos: [
      "assets/jour-12/IMG_3858.JPEG",
      "assets/jour-12/IMG_3995.JPEG",
      "assets/jour-12/IMG_3996.JPEG",
      "assets/jour-12/IMG_3997.JPEG",
      "assets/jour-12/IMG_9026.JPEG",
      "assets/jour-12/IMG_9111.JPEG"
    ],
    videos: [
      "assets/jour-12/IMG_9066.MP4"
    ]
  },

  13: {
    layout: "letter",
    emoji: "",
    cover: "assets/jour-13/IMG_8556.JPEG",
    title: "Toujours la au bon moment",
    text: "",
    signature: "",
    photos: [
      "assets/jour-13/IMG_8556.JPEG",
      "assets/jour-13/IMG_8700.JPEG",
      "assets/jour-13/IMG_8877.JPEG",
      "assets/jour-13/IMG_8943.JPEG",
      "assets/jour-13/IMG_8944.JPEG"
    ],
    videos: [
      "assets/jour-13/IMG_8719.MP4",
      "assets/jour-13/IMG_8720.MP4",
      "assets/jour-13/IMG_8861.MP4"
    ]
  },

  14: {
    layout: "polaroid",
    emoji: "",
    cover: "assets/jour-14/F798A753-E2F0-4126-BE5A-A58AC69E9A0C.JPEG",
    title: "Activités ludiques et sportives",
    text: "",
    signature: "",
    photos: [
      "assets/jour-14/F798A753-E2F0-4126-BE5A-A58AC69E9A0C.JPEG",
      "assets/jour-14/IMG_1961.JPEG",
      "assets/jour-14/IMG_7985.JPEG",
      "assets/jour-14/IMG_7986.JPEG",
      "assets/jour-14/IMG_8412.JPEG",
      "assets/jour-14/IMG_8465.JPEG"
    ],
    videos: [
      "assets/jour-14/IMG_8438.MP4",
      "assets/jour-14/IMG_8439.MP4",
      "assets/jour-14/IMG_8440.MP4",
      "assets/jour-14/IMG_8467.MP4"
    ]
  },
  15: {
    layout: "gallery",
    emoji: "",
    cover: "assets/jour-15/013C18C0-1538-423E-BF4A-D7A14F576E25.JPEG",
    title: "toujours en train de grimacer",
    text: "",
    signature: "",
    photos: [
      "assets/jour-15/013C18C0-1538-423E-BF4A-D7A14F576E25.JPEG",
      "assets/jour-15/IMG_1796.JPEG",
      "assets/jour-15/IMG_5865.JPEG",
      "assets/jour-15/IMG_6562.JPEG",
      "assets/jour-15/IMG_6701.JPEG",
      "assets/jour-15/IMG_6783.JPEG",
      "assets/jour-15/IMG_7494.JPEG",
      "assets/jour-15/IMG_7832.JPEG",
      "assets/jour-15/IMG_7906.PNG"
    ],
    videos: []
  },

  16: {
    layout: "polaroid",
    emoji: "",
    cover: "assets/jour-16/IMG_5589.JPEG",
    title: "mimis",
    text: "",
    signature: "",
    photos: [
      "assets/jour-16/IMG_5589.JPEG",
      "assets/jour-16/IMG_5621.JPEG",
      "assets/jour-16/IMG_5622.JPEG",
      "assets/jour-16/IMG_6716.JPEG",
      "assets/jour-16/IMG_6898.JPEG",
      "assets/jour-16/IMG_6973.JPEG",
      "assets/jour-16/IMG_7027.JPEG",
      "assets/jour-16/IMG_7103.JPEG",
      "assets/jour-16/IMG_7307.JPEG",
      "assets/jour-16/IMG_7715.JPEG",
      "assets/jour-16/IMG_7901.JPEG",
      "assets/jour-16/IMG_9262.JPEG",
      "assets/jour-16/IMG_9456.JPEG"
    ],
    videos: []
  },

  17: {
    layout: "polaroid",
    emoji: "",
    cover: "assets/jour-17/D3D775AC-6102-49AA-BFD5-F1BBCEBFDB50.PNG",
    title: "Le vélo c'est la vie",
    text: "",
    signature: "",
    photos: [
      "assets/jour-17/D3D775AC-6102-49AA-BFD5-F1BBCEBFDB50.PNG",
      "assets/jour-17/IMG_5473.JPEG",
      "assets/jour-17/IMG_6707.JPEG",
      "assets/jour-17/IMG_6734.JPEG",
      "assets/jour-17/IMG_7042.JPEG",
      "assets/jour-17/IMG_8699.JPEG",
      "assets/jour-17/IMG_8877 (1).JPEG",
      "assets/jour-17/IMG_9701.JPEG",
      "assets/jour-17/IMG_9844.JPEG"
    ],
    videos: [
      "assets/jour-17/IMG_3999.MP4",
      "assets/jour-17/IMG_5460.MP4",
      "assets/jour-17/IMG_6729.MP4",
      "assets/jour-17/IMG_6741.MP4",
      "assets/jour-17/IMG_8856.MP4",
      "assets/jour-17/IMG_8965.MP4",
      "assets/jour-17/v24044gl0000d0tgjh7og65nl7f8ra10.MP4"
    ]
  },
  18: {
    layout: "gallery",
    emoji: "",
    cover: "assets/jour-18/IMG_0205.JPEG",
    title: "premier ete avec toi",
    text: "",
    signature: "",
    photos: [
      "assets/jour-18/IMG_0205.JPEG",
      "assets/jour-18/IMG_6097.JPEG",
      "assets/jour-18/IMG_6108.JPEG",
      "assets/jour-18/IMG_6118.PNG",
      "assets/jour-18/IMG_6119.PNG",
      "assets/jour-18/IMG_6123.PNG",
      "assets/jour-18/IMG_6556.JPEG",
      "assets/jour-18/IMG_6597.JPEG",
      "assets/jour-18/IMG_6821.JPEG"
    ],
    videos: [
      "assets/jour-18/IMG_6096.MP4",
      "assets/jour-18/IMG_6104.MP4",
      "assets/jour-18/IMG_6133.MP4",
      "assets/jour-18/IMG_6138.MP4",
      "assets/jour-18/IMG_6696.MP4",
      "assets/jour-18/IMG_6770.MP4"
    ]
  },


  19: { layout: "letter", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  20: { layout: "polaroid", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  21: { layout: "gallery", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  22: { layout: "cinema", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  23: { layout: "split", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
  24: { layout: "mosaic", emoji: "", cover: "", title: "", text: "", signature: "", photos: [], videos: [] },
};


