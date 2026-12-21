# Fonte

App web (PWA) de suivi des calories et de la musculation, pensée pour Android. Les données restent sur le téléphone (IndexedDB), sans compte ni serveur.

- `npm run dev` : construit puis sert l'app sur http://localhost:5180
- `npm run build` : produit `docs/`, publié par GitHub Pages et utilisable sur n'importe quel hébergement statique en HTTPS
- `npm test` : teste les calculs, la base d'aliments et le format de sauvegarde

HTTPS est obligatoire sur le téléphone pour l'installation, le hors-ligne et l'appareil photo.
L'analyse par photo utilise l'API Anthropic avec la clé saisie dans les réglages ; ne mets jamais de clé dans le code.
