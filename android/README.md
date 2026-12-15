# Application Android (optionnel)
`MainActivity.kt` lance le site en Trusted Web Activity. Le plus simple : `npx @bubblewrap/cli init --manifest https://…/manifest.webmanifest`
(génère le projet Gradle complet), puis remplace l'activité par ce fichier si tu veux la personnaliser.
Ajoute `assetlinks.json` à `/.well-known/` du site pour retirer la barre d'adresse.
