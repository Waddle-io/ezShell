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

Le service web utilise Next.js, Hexclave (connexion) et PostgreSQL. Node.js 20.19 ou plus récent est requis. Configurez `web/.env.local` à partir de [`web/.env.example`](web/.env.example), puis utilisez une base de données locale jetable pour les tests.

```bash
cd web
npm ci
npm run db:migrate
npm test
npm run typecheck
npm run build
```

Les tests web recréent le schéma de `TEST_DATABASE_URL` (par défaut `postgresql://postgres:pw@localhost:5433/ezsh_test`). N'utilisez jamais une base contenant des données à conserver.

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
