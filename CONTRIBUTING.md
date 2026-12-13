# Contribuer à ezShell

Merci de vouloir contribuer ! ezShell est distribué sous licence MIT. Les contributions utiles, documentées et testées sont les bienvenues.

## Avant de commencer

1. Cherchez une issue existante ou ouvrez-en une pour discuter d'un changement important.
2. Forkez le dépôt et créez une branche dédiée à votre contribution.
3. Gardez les changements ciblés et ajoutez des tests pour tout nouveau comportement ou correctif.

## Environnement de développement

### CLI Python

Python 3.10 ou plus récent est requis.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -e . -r requirements-dev.txt
pytest
ruff check src tests
```

### Service web

Le site et l'API (Next.js, Hexclave, PostgreSQL) sont dans le dépôt séparé [`ezShell-web`](https://github.com/Waddle-io/ezShell-web). Les instructions d'installation, de test et de build y sont décrites.
Les changements qui touchent au contrat entre la CLI et l'API (routes `/api/v1/...`, schémas de requête et de réponse) doivent être proposés dans les deux dépôts.

## Règles de contribution

- Préservez la compatibilité Linux, macOS et Windows lorsque le changement touche le CLI.
- Ne stockez ni ne journalisez les requêtes, commandes de terminal ou réponses du modèle.
- Les quotas hébergés sont de 5 requêtes par jour sans compte et 25 par jour pour un compte connecté. Le quota d'un compte est partagé entre ses appareils; les appareils anonymes partageant une IP partagent également leur quota.
- Toute modification du schéma PostgreSQL doit rester idempotente et migrer les données existantes de façon explicite.
- Ne commitez jamais de clé API, jeton, mot de passe, fichier `.env.local` ou donnée utilisateur. Si un secret est exposé, révoquez-le immédiatement et prévenez les mainteneurs.
- N'ajoutez pas de dépendance sans expliquer pourquoi elle est nécessaire.

## Pull requests

Une pull request doit expliquer le problème, la solution retenue et la façon de la vérifier. Incluez les résultats des tests pertinents et des captures d'écran pour tout changement visuel. Signalez clairement les étapes opérationnelles nécessaires, notamment les nouvelles variables d'environnement et migrations.

## Signaler une vulnérabilité

Ne publiez pas de détails exploitables dans une issue publique. Contactez les mainteneurs en privé via les canaux de contact du dépôt GitHub.
