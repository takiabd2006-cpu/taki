# Cabinet Vétérinaire Batna – site web premium

Site vitrine multilingue (français, arabe, anglais) construit avec React + Vite.

## Prérequis
- Node.js version LTS (18 ou plus récent recommandé)
- npm

## Installation et lancement
Dans le dossier du projet :

```bash
npm install
npm run dev
```

Ouvrez ensuite l'adresse locale indiquée par Vite (généralement http://localhost:5173).

## Vérifier la version de production

```bash
npm run build
npm run preview
```

Le dossier `dist` contient le site prêt à être déployé.

## Personnaliser les informations
Modifiez `src/config.js` : nom, téléphone, WhatsApp, adresse, horaires, liens Facebook/Instagram et lien des avis Google.

Les photos du vétérinaire et des animaux sont volontairement laissées vides. Les zones de galerie sont des emplacements réservés.

## Déploiement sur Vercel
1. Envoyez le dossier du projet sur un dépôt GitHub.
2. Dans Vercel, importez le dépôt.
3. Framework : Vite (détection automatique).
4. Build command : `npm run build`.
5. Output directory : `dist`.
6. Déployez.

## Notes
- Le formulaire de rendez-vous ouvre WhatsApp avec un message prérempli. Le client doit encore appuyer sur Envoyer dans WhatsApp.
- Les liens Facebook et Instagram restent masqués tant qu'ils ne sont pas renseignés.
- Le site ne contient pas de panneau d'administration ni de base de données.
