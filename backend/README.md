# Berith API

The Berith backend is a NestJS API for the project's early wallet and payment
foundation. Berith's intended product is a faith-centred Christian
matchmaking and courtship platform, but matching and relationship features are
not implemented in this service yet.

## Current scope

- Account registration, login, session cookies and role-protected user lookup.
- Wallet provisioning and external Stellar wallet-link verification.
- Payment initiation, payment status/history, webhook confirmation,
  reconciliation, refunds and a Socket.IO payment gateway.
- An internal double-entry credits ledger, revenue splits and settlement
  workflows.
- Optional Soroban payment escrow and revenue-distribution integrations. They
  are disabled unless explicitly configured.
- Administrative audit, health checks, metrics, and scheduled retention tasks.

There are currently no profile, matching, chat, Counsel Circle, devotional,
quiz, community-feed, Wedding Vault, intent-stake or badge APIs. Those belong
to the product roadmap; do not treat the future routes in the root README as
implemented endpoints.

## Stack and workspace

- NestJS and TypeScript
- PostgreSQL with TypeORM migrations (`synchronize` is disabled)
- Redis for rate-limit counters and background queues
- Stellar SDK and Soroban for the optional escrow/payment rail
- Jest for unit and integration tests

The API is in `backend/`; it is not currently a pnpm/Turborepo workspace.

## Local development

### Prerequisites

- Node.js compatible with the lockfile
- Docker with Docker Compose

### Start dependencies

From the repository root, start only PostgreSQL and Redis:

```bash
docker compose up -d postgres redis
```

In another terminal:

```bash
cd backend
npm ci
cp .env.example .env
```

Update the database settings in `backend/.env` to match the local Compose
service (`postgres` / `postgres` / `Berith` when connecting from the host, use
`localhost` for `DATABASE_HOST`). Set a strong local `JWT_SECRET`. Keep
`SOROBAN_ENABLED=false` for local work unless you have deliberately configured
the Soroban rail and its contracts.

Apply migrations, then start the API:

```bash
npm run migration:run
npm run start:dev
```

The API listens on port `6100` by default. Useful local endpoints:

| Endpoint | Purpose |
|---|---|
| `http://localhost:6100/health` | Liveness |
| `http://localhost:6100/health/ready` | Readiness |
| `http://localhost:6100/health/dependencies` | Dependency status |
| `http://localhost:6100/api/docs` | OpenAPI docs (enabled outside production by default) |

If running the complete Compose stack instead, `docker compose up --build`
also starts the API. Review the development credentials in
`docker-compose.yml` before using that configuration anywhere outside a local
machine.

## Database migrations

The application never synchronizes entity changes to the database at startup.
Apply checked-in migrations before starting an environment:

```bash
npm run migration:run
```

Generate a migration after changing an entity, inspect the generated file,
and commit it with the entity change:

```bash
npm run migration:generate -- src/migrations/DescriptiveName
```

To undo the most recently applied migration in a local/development database:

```bash
npm run migration:revert
```

The CLI uses `src/database/data-source.ts`. For managed PostgreSQL, set
`DATABASE_SSL` to `require` or `verify-full`; `DATABASE_SSL_CA` accepts inline
PEM contents, not a file path. Production defaults to TLS when the mode is
unset. The runtime and migration CLI share the same TLS configuration.

## API overview

All routes are served from the API origin. The exact request and response
schemas are in the OpenAPI document at `/api/docs`.

| Area | Implemented route examples |
|---|---|
| Authentication | `POST /auth/register`, `POST /auth/login`, `GET /auth/me`, `POST /auth/logout`, `POST /auth/change-password` |
| Wallets | `GET /wallets/me`, `POST /wallets/provision`, `POST /wallets/link/challenge`, `POST /wallets/link/verify` |
| Payments | `POST /payments/initiate`, `GET /payments`, `GET /payments/:id`, `POST /payments/:id/cancel`, `POST /payments/:id/verify-return` |
| Credits | `POST /credits/charge`, `POST /credits/usage`, `GET /credits/balance`, `GET /credits/statement` |
| Health | `GET /health`, `GET /health/ready`, `GET /health/dependencies` |
| Administration | Payment, credits, key-rotation and audit routes are role-protected; see OpenAPI for the full list |

Authentication tokens are delivered in an `httpOnly`, `SameSite=strict`
cookie named `accessToken` (secure in production). The API also accepts bearer
tokens for supported clients. Never place a user's secret key or seed phrase
in an API request.

## Security and operations

- Set `JWT_SECRET` to a unique, high-entropy secret in every environment.
- Never commit `.env` files, production credentials, wallet secrets or user
  data.
- Do not enable the Soroban rail for production without verifying the network,
  asset contracts, contract IDs, signer custody and payout configuration.
- `STELLAR_SECRET_KEY` is an operator signing key used by the current
  backend's escrow/payout workflow. It is not a user's secret key. Keep it in
  a managed secrets store and restrict its balance and permissions.
- Rate limiting uses Redis across replicas. Set `TRUST_PROXY` only when the
  deployment is behind a correctly configured trusted proxy.
- `/metrics` requires `METRICS_ACCESS_TOKEN` outside local development.
- OpenAPI is disabled by default in production. Enable it only in a controlled
  environment with the documented configuration.

See `src/auth/README.md`, `src/payments/README.md`,
`src/wallets/README.md`, `src/credits/README.md` and `src/retention/README.md`
for subsystem details.

## Commands

Run these from `backend/`:

```bash
npm run start:dev      # watch mode
npm run build           # compile
npm test                # unit tests
npm run test:e2e        # end-to-end tests
npm run migration:run   # apply database migrations
```

Soroban contracts are in `contracts/`. From the repository root, run
`make test` for contract tests or `make build` for optimized WASM builds.
