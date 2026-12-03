# Calendrier de l'Avent

Site 100 % statique (HTML / CSS / JS, aucune installation) : 24 cases, une qui s'ouvre chaque jour à minuit.

## Remplir le contenu

Tout se passe dans **`content.js`** :

- `CONFIG` : prénom, sous-titre, année, image de fond.
- `DAYS` : une entrée par case (texte, photos, vidéos, disposition).

Les fichiers vont dans `assets/jour-XX/` (un dossier par jour est déjà prêt), et l'image de fond dans `assets/background.jpg`.

### Les 6 dispositions (`layout`)

| layout | rendu |
|---|---|
| `letter` | lettre sur papier, photos dessous |
| `polaroid` | polaroïds penchés avec légendes |
| `gallery` | grand carrousel de photos |
| `cinema` | bloc sombre, vidéo en vedette |
| `split` | médias d'un côté, texte de l'autre |
| `mosaic` | mosaïque de photos |

Vidéos : fichier `.mp4` dans le dépôt, ou lien YouTube / Vimeo (conseillé pour les longues vidéos).

## Tester

Ouvre `index.html`, ou ajoute `?date=2026-12-15` à l'URL pour simuler un jour (si `allowPreview: true`).
Mets `allowPreview: false` avant de lui envoyer le lien.

## Mettre en ligne (GitHub Pages)

1. Crée un dépôt GitHub et envoie-y tout le contenu de ce dossier.
2. `Settings` → `Pages` → Source : `Deploy from a branch` → branche `main`, dossier `/ (root)`.
3. Au bout d'une minute, le site est sur `https://TON-PSEUDO.github.io/NOM-DU-DEPOT/`.

## Bon à savoir

- Les cases s'ouvrent selon l'horloge de l'appareil, à minuit heure locale.
- Un fichier GitHub est limité à 100 Mo : compresse les vidéos (idéalement < 25 Mo) ou passe par YouTube en « non répertoriée ».
- Redimensionne les photos (~1600 px de large) pour que ça charge vite sur téléphone.
- Dans un dépôt public, le contenu est techniquement lisible par quelqu'un qui fouille le code. Pousse le contenu des cases tardives au fil des jours si tu veux garder la surprise.
