# Talco Exchange

Messagerie + réseau social — Firebase (Auth + Realtime Database), PWA installable, adaptée à tous les écrans (téléphone, tablette, bureau).

## Ce que fait le site
| Onglet | Contenu |
|---|---|
| **Messages** | Conversations privées et **groupes** (création, ajout de membres, quitter), photos, réactions, réponses, accusés de lecture, fonds d'écran, hors-ligne |
| **Communauté** | **Salon général** ouvert à tous en temps réel + **sujets** (5 catégories) avec réponses, « j'aime », suppression, signalement |
| **Personnes** | Annuaire, recherche par pseudo / e-mail / numéro, profils (bio, abonnés), **suivre** / ne plus suivre, message direct |

Mise en page : barre d'onglets en bas sur mobile, rail latéral + 2 colonnes sur grand écran. Orientation libre.

## Nouveautés v3 (Apple Messages · iOS 26 « Liquid Glass »)
- Interface refaite : liste (épinglés, filtres, mode Modifier, recherche messages), conversation (queues de bulles, Tapback, menu « soulevé », réponses/fils, modification, annuler l'envoi, saisie en cours, vocaux, vidéos, fichiers, aperçus de liens, recherche dans la conversation).
- Français / anglais (Réglages › Langue, ou bouton FR · EN sur la connexion). Dictionnaire : `js/00a-en.js`.
- Clavier : l'interface ne bouge plus, seule la zone de saisie se place au-dessus (`js/01b-keyboard.js`).
- Administratif : 10 documents (`js/16-legal.js`) + bannière cookies avec consentement (`js/17-cookies.js`) ; **complète `PUB` en haut de `16-legal.js`** (adresse, SIREN, directeur de publication) et fais relire par un juriste.
- Création de compte : erreurs Firebase explicites, réparation des comptes « orphelins ».

## Structure
```
index.html            coquille HTML
css/                  base · auth · list · chat · sheets · community · shell (responsive)
js/00-firebase.js     initialise Firebase, charge les modules dans l'ordre
js/01…11              utilitaires, état, mentions légales, connexion, session, synchro, notifications, liste, conversation, réglages, installation
js/12-groups.js       groupes        js/13-people.js     personnes & abonnements
js/14-community.js    salon + sujets  js/15-tabs.js       navigation
js/18-splash.js · 19-start.js          écran d'ouverture · démarrage
icons/ · favicon.ico  générés par tools/make_icons.py
tools/                make_icons.py (icônes) · build.py (cache hors-ligne) · serve.py (test local)
android/              lanceur Kotlin (optionnel)
database.rules.json   règles Realtime Database (À RE-PUBLIER)
```

## Mise en ligne
1. **Firebase › Realtime Database › Règles** : coller `database.rules.json` puis **Publier** (indispensable : nouvelles zones `lounge`, `topics`, `topicPosts`, `follows`, `followers`, groupes `grp_…`).
2. Authentication : E-mail/Mot de passe actif, domaine `natlacaxi.github.io` autorisé.
3. `python3 tools/build.py` (met à jour le cache hors-ligne), puis déposer le zip comme d'habitude.
4. Test local : `python3 tools/serve.py` → http://localhost:8080

## Icônes
`python3 tools/make_icons.py ton-icone.png` régénère tout. Trois variantes : carré arrondi transparent (onglet/installation), **maskable** avec zone de sécurité (Android ne coupe plus la bulle), apple-touch opaque plein cadre (iOS).
**Après mise à jour, désinstalle puis réinstalle la PWA** : Android/iOS gardent l'ancienne icône en cache.

## Limites connues
- Pas de notification push application fermée (Firebase Cloud Messaging + Cloud Function nécessaires).
- Double authentification vérifiée côté application.
- Modération communautaire = signalement (collection `reports`) ; pas de bannissement automatique.
