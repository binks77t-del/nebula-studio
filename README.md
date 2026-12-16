# NEBULA — Studio vidéo IA

Site responsive en français, prêt à être connecté à Kling 4.0 via fal.ai.

## Lancer en local
1. Installer Node.js 20 ou plus récent.
2. Dans ce dossier : `npm install`
3. Copier `.env.example` vers `.env`.
4. Ajouter la clé API fal.ai dans `.env` : `FAL_KEY=ta_cle_api`
5. Lancer `npm start`, puis ouvrir http://localhost:3000.

## Génération réelle
Le serveur appelle `kling/v4/text-to-video` avec le prompt, le format, la durée et la résolution sélectionnés. Kling 4.0 annonce une sortie native jusqu'en 4K. L'accès à l'API et les générations sont payants selon le tarif du fournisseur. Vérifie les tarifs et les limites avant utilisation.

## Mise en ligne
Déploie le dossier sur un hébergeur Node.js (Render, Railway, Fly.io ou VPS), puis ajoute `FAL_KEY` dans les variables d'environnement du service. Ne mets jamais cette clé dans le code du navigateur ou dans un dépôt public.

## Limites de cette première version
- Génération texte-vers-vidéo opérationnelle après configuration de la clé API.
- Image-vers-vidéo, comptes utilisateurs, paiement et galerie persistante non inclus dans cette première version.
- Le résultat 4K dépend du modèle, de la disponibilité du fournisseur et de ses conditions.
