# Talco Exchange

Messagerie façon iMessage — Firebase (Auth + Realtime Database), PWA installable, fonctionne hors connexion.

## Page de connexion
Même kit que les autres sites Talco (carte arrondie, 6 cases, onglets « Se connecter / Créer un compte »).

| Champ | Valeur |
|---|---|
| Nom | Talco Exchange |
| Logo / favicon | `icons/icon-192.png` (icône Messages verte, sans pastille de notification) |
| Couleur | `#34c759` (clair) · `#30d158` (sombre) |

- **Connexion** : code à 6 chiffres (l'e-mail est demandé une seule fois par appareil). Si la double authentification est active, un second code à 6 chiffres est demandé.
- **Création en 3 étapes** : Nom + Prénom → (chargement 1 s) → E-mail + Téléphone → (1 s) → code à 6 chiffres (+ option double authentification 2 × 6 chiffres).

## Mise en route
1. Firebase › **Authentication** › Méthode de connexion : activer **E-mail/Mot de passe**. Domaines autorisés : ajouter `natlacaxi.github.io`.
2. Firebase › **Realtime Database** › Règles : coller le contenu de `database.rules.json` puis Publier.
3. GitHub › Settings › Pages › Source : **GitHub Actions**. Ajouter `unzip-deploy.yml` dans `.github/workflows/`.
4. Pour chaque mise à jour : déposer le `.zip` à la racine du dépôt → il est dézippé, listé, supprimé, les fichiers sont écrasés et le site redéployé.

## Fonctionnement
- Conversations et messages enregistrés en localStorage (ouverture hors connexion, envoi différé).
- Photos : compressées, converties en base64 à l'envoi, reconverties à l'arrivée, effacées après 3 jours.
- Appui long (ou clic droit) sur une bulle : réagir, répondre, copier, supprimer, signaler. Aucun menu Android/Apple natif.
- Notifications (logo + petit badge monochrome) et son « ding » tant que l'application est ouverte ou en arrière-plan.

## Limites connues
- Pas de notification push application fermée (demande Firebase Cloud Messaging + une Cloud Function).
- La double authentification est vérifiée côté application (pas côté serveur).
- Conversations privées uniquement (pas encore de groupes).
