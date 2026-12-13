# Changelog

Notes de version en langage utilisateur. `ezsh --update` les affiche avant la mise à jour ;
elles alimentent aussi la release GitHub et le site (dépôt [`ezShell-web`](https://github.com/Waddle-io/ezShell-web)),
qui relit ce fichier à chaque build.

Comment publier : mettre à jour `src/__init__.py` et ce fichier, pousser le tag `vX.Y.Z`
(la CI publie sur PyPI et crée la release GitHub), puis redéployer le site : il ne considère
une version comme publiée qu'une fois sa release GitHub créée.

## 0.4.0

### À noter en premier

- ezShell passe en open source sous licence MIT. Les anciens forfaits payants sont remplacés par un quota unique pour les comptes connectés.

### Nouveautés

- 5 requêtes par jour sans compte et 25 par jour une fois connecté; le quota du compte est partagé entre ses appareils et renouvelé à minuit UTC.
- Connexion Google sur le site, en complément de GitHub et du lien magique par e-mail.
- Guide de contribution et annonce de lancement open source.

### Corrections

- Les liens magiques expirent au bout de 15 minutes, conformément au message affiché; les erreurs d'envoi sont remontées.
- Les anciens réglages et dérogations de quotas sont supprimés; les anciens comptes sont migrés vers le quota standard.

## 0.3.4

### Nouveautés

- Nouvelle interface desktop ezShell avec l'icône officielle en tête de fenêtre et dans la fenêtre « À propos ».
- Mise en place de quotas journaliers pour les appareils anonymes et les comptes.
- Console d'administration mise en page avec sidebar, tableau paginé, actions par utilisateur et export CSV des emails.
- Collecte des opt-in newsletter des comptes et inscription des visiteurs à la liste d'attente.

### Corrections

- Le quota est maintenant remis à zéro chaque jour à minuit UTC et appliqué côté serveur.

## 0.3.3

### À noter en premier

- La connexion au site change : vous serez déconnecté une seule fois et devrez vous reconnecter. Vos terminaux déjà connectés avec `ezsh login` continuent de fonctionner, sans rien refaire.

### Nouveautés

- Nouveau système de connexion web (lien magique par e-mail ou GitHub), plus sûr et plus fiable.
- Connexion d'un terminal : après vous être connecté sur la page d'activation, vous approuvez explicitement le code affiché, ce qui évite qu'un lien piégé connecte l'appareil d'un tiers.

### Corrections

- Les liens de connexion envoyés par e-mail pointent toujours vers l'adresse officielle du site.

## 0.3.2

### À noter en premier

- La connexion au site change : vous serez déconnecté une seule fois et devrez vous reconnecter. Vos terminaux déjà connectés avec `ezsh login` continuent de fonctionner, sans rien refaire.

### Nouveautés

- Nouveau système de connexion web (lien magique par e-mail ou GitHub), plus sûr et plus fiable.
- Connexion d'un terminal : après vous être connecté sur la page d'activation, vous approuvez explicitement le code affiché, ce qui évite qu'un lien piégé connecte l'appareil d'un tiers.

### Corrections

- Les liens de connexion envoyés par e-mail pointent toujours vers l'adresse officielle du site.

## 0.3.1

### Corrections

- Correction du flux de connexion CLI et des liens d'activation qui pouvaient pointer vers `localhost`.
- Correction de l'affichage des pages `/login` et `/activate`.
- Renforcement de la validation des connexions GitHub et des liens magiques.

## 0.3.0

### Nouveautés

- Authentification CLI et web avec activation sécurisée des appareils.
- Comptes utilisateurs, tableau de bord, quotas et console d'administration.
- Raccourcis clavier personnalisables avec détection des conflits.

### Corrections

- Compatibilité améliorée du shell hook avec Bash, PowerShell et Windows.
- Build de production web compatible avec le prerendering Next.js.

## 0.2.0

### Nouveautés

- Nouvelle commande `ezsh --update` : affiche les nouveautés puis demande confirmation avant de mettre à jour.
- Rappel discret (une fois par jour) quand une nouvelle version est disponible.
- Installation depuis PyPI : `pipx install ezshell`.

## 0.1.0

### Nouveautés

- Première version : Alt+E, panneau inline, TUI, fenêtre de bureau, détection de risque.
