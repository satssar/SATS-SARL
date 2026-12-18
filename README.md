# Site vitrine SATS

Site 100 % statique (HTML, CSS, JavaScript) : aucun serveur, aucune base de données, aucun abonnement.

## Mettre le site en ligne gratuitement avec GitHub Pages

1. Créez un compte gratuit sur https://github.com (si ce n'est pas déjà fait).
2. Cliquez sur **+** (en haut à droite) puis **New repository**. Nom : `sats` (ou ce que vous voulez). Cochez **Public**, puis **Create repository**.
3. Sur la page du dépôt, cliquez sur **uploading an existing file**. Dézippez ce dossier sur votre téléphone ou ordinateur, puis glissez TOUT son contenu (index.html, 404.html, dossiers css, js, assets, et le fichier .nojekyll) dans la page. Cliquez sur **Commit changes**.
   - Important : index.html doit être à la racine du dépôt, pas dans un sous-dossier.
4. Allez dans **Settings** > **Pages**. Sous **Build and deployment**, choisissez **Deploy from a branch**, branche **main**, dossier **/ (root)**, puis **Save**.
5. Attendez 1 à 2 minutes. Votre site est en ligne à l'adresse :
   `https://VOTRE-NOM-UTILISATEUR.github.io/sats/`

C'est cette adresse (ou son QR code) que vous pouvez imprimer sur la carte de visite.

## Alternatives gratuites équivalentes
- **Netlify Drop** : https://app.netlify.com/drop — glissez le dossier, l'adresse est créée immédiatement.
- **Cloudflare Pages** : gratuit, avec une adresse en `.pages.dev`.

## Nom de domaine personnalisé (optionnel, payant)
L'adresse `github.io` est gratuite. Un nom comme `sats-transport.com` coûte environ 10 à 15 € par an chez un registraire ; GitHub Pages sait ensuite l'utiliser (Settings > Pages > Custom domain).

## Modifier le contenu
- Textes : `index.html`
- Couleurs et mise en page : `css/style.css` (variables en haut du fichier)
- Numéro WhatsApp et e-mail : en haut de `js/main.js` (constantes WA et MAIL) et dans les liens `wa.me` / `mailto` de `index.html`
- Photos : dossier `assets/img/` (gardez les mêmes noms de fichiers)

## Après la mise en ligne
Dans `index.html`, remplacez `content="assets/og.jpg"` (balise `og:image`) par l'adresse complète de l'image, par exemple
`https://VOTRE-NOM-UTILISATEUR.github.io/sats/assets/og.jpg`, pour que l'aperçu s'affiche correctement quand le lien est partagé sur WhatsApp ou Facebook.
