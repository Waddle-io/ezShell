# ezShell web service

The CLI never contains the hosted model API key. It sends requests to this Next.js service, which applies quotas and calls the configured LLM provider.

## Local development

Requirements: Node.js 20.19+ and PostgreSQL.

```bash
cd web
npm ci
cp .env.example .env.local
# Fill in local server values, then:
npm run db:migrate
npm test
npm run typecheck
npm run dev
```

Tests use `TEST_DATABASE_URL` (default: `postgresql://postgres:pw@localhost:5433/ezsh_test`) and recreate its schema. Use a disposable test database only.

## Production setup

1. Create a PostgreSQL database and set `DATABASE_URL`.
2. Set `GROQ_API_KEY`, `LLM_MODEL`, `TOKEN_PEPPER`, and `PUBLIC_BASE_URL`.
3. Create a [Hexclave](https://hexclave.com) project (formerly Stack Auth) and set `NEXT_PUBLIC_HEXCLAVE_PROJECT_ID`, `NEXT_PUBLIC_HEXCLAVE_PUBLISHABLE_CLIENT_KEY` and `HEXCLAVE_SECRET_SERVER_KEY`. In its dashboard:
   - enable GitHub, Google and magic link, using your own OAuth apps in production (the callback URL to register is shown there);
   - add `<PUBLIC_BASE_URL>` to the trusted domains (it covers `/login/verify` and `/handler/*`);
   - configure the sender of the sign-in emails.
4. Set `ADMIN_EMAILS` to a comma-separated list of administrator addresses.
5. Run `npm run db:migrate`, deploy with the web directory as the application root, and verify `/api/v1/health`.

Never commit `.env.local` or put server secrets in `NEXT_PUBLIC_*` variables. Keep database and Hexclave credentials in the deployment platform's secret store.

## Quotas and data

- Anonymous: 5 requests per UTC day. Anonymous devices sharing an IP address share this quota.
- Signed-in account: 25 requests per UTC day, shared across its linked devices.
- Daily usage is counted atomically in PostgreSQL and resets at 00:00 UTC. Failed upstream model requests are refunded.
- The service stores usage counters and operational metrics, not prompts, terminal commands, or model responses.

The user-facing sign-in options are GitHub, Google, and email magic link. The CLI uses the device authorization flow to link a terminal to the signed-in account.

## Checks

```bash
npm test
npm run typecheck
npm run build
```
