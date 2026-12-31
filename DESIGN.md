# Design System — Portfolio Ibrahim Lompo
*(Spécification type Stitch / Figma — appliquée directement dans le code)*

## Direction
Portfolio géospatial haut de gamme : fond nuit cartographique (`#060D14`), grille de coordonnées,
courbes de niveau SVG, accent cyan cartographique (`#18B7D6`), accent émeraude (`#2EE6A8`),
texte clair. Sensation : console SIG / atlas numérique — sobre, technique, crédible.

## Tokens
- `--bg:#060D14; --bg2:#0A1622; --card:#0D1C2A; --line:rgba(148,197,221,.16)`
- `--cyan:#18B7D6; --cyan2:#4DD7F7; --green:#2EE6A8; --sand:#E8C97A`
- `--text:#EAF4F8; --muted:#9DB4C0`
- Fonts : `Sora` (titres), `Inter` (texte), `JetBrains Mono` (coordonnées/chiffres)
- Rayon : 18–24px cartes, 999px pills ; ombres douces ; grille 1200px, padding section 96px

## Composants
Header flottant · Hero carte (photo + panneau coordonnées Ouagadougou 12.3714°N, 1.5197°O) ·
Bandeau services défilant · Stats · À propos · Services (6 cartes) · Plugins QGIS (4) ·
WebSIG (2 captures) · Expertise (3 colonnes) · Parcours (timeline) · Recherche (3 cartes) ·
Contact (coordonnées + formulaire API) · Footer.

## Règles
H1 unique, H2/H3 ordonnés, JSON-LD Person/WebSite/ProfessionalService, GA4 `G-JEQGQX0KQG`,
canonical `https://lompo-ibrahim.vercel.app/`, images lazy + alt descriptifs, aucun contenu inventé.
Mention plugins : « 30 000+ téléchargements (déclaré par Ibrahim Lompo, décembre 2026) ».
