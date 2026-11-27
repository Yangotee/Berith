# 💍 Berith

**A faith-centred Christian matchmaking platform built on the Stellar network.**

Berith (בְּרִית) is the Hebrew word for **"covenant"**. In Malachi 2:14, a wife is described as a wife by covenant.

Berith helps Christians find a serious spouse in a way that puts Christ at the centre and values purity, wise counsel and trust. Users match on faith and values, chat only after mutual acceptance, pay and tip in XLM or USDC, and can save together for their wedding in an on-chain vault.

Berith is for adults (18+) from all Christian traditions, with optional denomination filters.

> **Status:** 🚧 Early development. This README describes the **target** architecture and feature set. Check the [Roadmap](#-roadmap) for progress: ✅ done, 🛠️ in progress, 🗓️ planned. The current repository contains a Next.js web app, a NestJS API focused on accounts/wallets/payments/credits, and Soroban payment escrow/revenue-distribution contracts. Matchmaking and courtship features, the mobile app, and the AI service are not implemented yet.

---

## 📑 Table of Contents

- [Why Berith](#-why-berith)
- [Features](#-features)
- [How It Works](#-how-it-works)
- [Architecture](#-architecture)
- [Repository Structure](#-repository-structure)
- [Tech Stack](#-tech-stack)
- [Stellar Integration](#-stellar-integration)
- [Smart Contracts](#-smart-contracts)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Scripts](#-scripts)
- [API Overview](#-api-overview)
- [AI Assistant](#-ai-assistant)
- [Safety, Privacy and Moderation](#-safety-privacy-and-moderation)
- [Content Guidelines](#-content-guidelines)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [Disclaimer](#-disclaimer)
- [License](#-license)

---

## ✝️ Why Berith

Many dating apps aren't designed for Christians seeking marriage. They can encourage casual connections, leave little room for faith or wise counsel, and give users few ways to show serious intent. Berith is built around three ideas:

1. **Courtship with purpose.** Users match on faith, values and life goals, with marriage in view.
2. **Wise counsel welcome.** A parent, pastor, mentor or marriage counsellor can walk alongside a user, if the user invites them.
3. **Trust through transparency.** Stellar provides low-fee payments, non-custodial wallets and smart contracts, so wedding savings and intent deposits can be verified.

---

## ✨ Features

The following is the **target** feature set; see the Roadmap and current
implementation note above for delivery status.

### Core

| Feature | Description |
|---|---|
| **Sign up and profile** | Email or wallet sign-up, with faith details, marriage goals and photos. Users choose what to share, such as denomination, church involvement, prayer life and testimony |
| **Matching** | Filter by faith, denomination, location, age, education and family goals, with a compatibility score |
| **Chat** | Opens only after a mutual match, with limits, reporting and AI moderation |
| **Wallet** | Send and receive XLM and USDC inside the app |
| **Subscriptions** | Pay for premium plans in XLM or USDC, with on-chain payment verification |
| **Daily devotionals** | A daily verse, devotional or prayer prompt by push or email |
| **Bible quiz and rewards** | Earn XLM for correct answers, with streaks and leaderboards |
| **Community feed** | Share testimonies and experiences; post, like, comment and follow |
| **AI support assistant** | Helps with sign-up and subscription problems |

### What makes Berith different

| Feature | Description |
|---|---|
| 🕊️ **Counsel Circle** | Invite a parent, pastor or mentor to view selected match details (read-only) or give feedback on introductions. The user makes the final decision |
| 💒 **Wedding Vault** | A couple saves towards their wedding on-chain. Each person can always recover what they personally contributed until both approve its use |
| ✅ **Verified Intent Badge** | A small, refundable USDC stake that signals serious intent. It can be slashed only for confirmed abuse |
| 🤍 **Purposeful chat** | Mutual acceptance, optional chaperone mode, message limits and AI content flagging |
| 🧭 **Faith-based compatibility** | Weighs beliefs, church life, family goals and values, according to what each user says matters |
| 📖 **Courtship Journey** | Optional guided questions on faith, money, children, family and conflict, plus a premarital counselling checklist |
| ⛪ **Church Verification** | An optional badge confirmed by a participating church or ministry. It does not certify a person's character or faith |
| 🏅 **On-chain badges** | Non-transferable badges for completed verification and quiz streaks |
| 👨‍👩‍👧 **Family Intro Pack** | A privacy-controlled summary for family or mentors, shared by an expiring, revocable link |
| 🎁 **Giving round-ups** | An optional share of subscriptions goes to a transparent benevolence fund |

---

## 🔄 How It Works

```
Sign up ──► Build profile ──► Get matches ──► Mutual accept ──► Chat
                │                                  │              │
                │                    (optional) Counsel Circle ───┤
                ▼                                                 ▼
        (optional) Verified                               Begin courtship
        Intent stake                                              │
                                                                  ▼
                                                  Courtship Journey and counselling
                                                                  │
                                                                  ▼
                                                    (optional) Wedding Vault
                                                                  │
                                                   Used when both approve, or each
                                                   person withdraws their own share
```

Users can also read devotionals, take Bible quizzes and join the community feed.

---

## 🏗️ Target Architecture

```
┌─────────────┐     ┌─────────────┐
│  Web app    │     │ Mobile app  │◄──► User's Stellar wallet
└──────┬──────┘     └──────┬──────┘      (signs transactions)
       └─────────┬─────────┘
                 ▼  REST / WebSocket
          ┌─────────────┐        ┌──────────────┐
          │     API     │───────►│  AI service  │──► Google Gemini
          └──────┬──────┘        └──────────────┘
                 │
     ┌───────────┼──────────────┬─────────────────┐
     ▼           ▼              ▼                 ▼
 PostgreSQL    Redis      Object storage     Workers / queues
                                                  │
                                                  ▼
                                    Stellar (Horizon, Soroban RPC)
```

**Target design principles**

- **Non-custodial first.** Users should hold their own keys. The current backend also has an operator signing key for its optional escrow/payout workflow; it must never be confused with a user's key.
- **The chain is the source of truth for money.** Payment and vault status is confirmed from Stellar, not from client claims.
- **Privacy by default.** Photos, messages and Counsel Circle access are permission-gated.
- **Nothing personal on-chain.** Names, messages, beliefs and relationship details are never written to the blockchain. Wallet addresses and transactions are publicly visible, and users are told this.
- **Fail safe.** AI or quiz reward failures never block core features.

---

## 📁 Repository Structure

This is the current repository layout. The `apps/`, shared `packages/`, mobile
client and AI service in the target architecture have not been scaffolded.

```
berith/
├── frontend/                # Next.js App Router application
├── backend/                 # NestJS REST + Socket.IO API
├── contracts/               # Soroban payment_escrow and revenue_distribution
├── docs/                    # Payment and escrow notes
├── docker-compose.yml       # Local PostgreSQL, Redis and API services
├── Makefile                 # Contract build/test/deploy/audit commands
└── README.md
```

---

## 🧰 Tech Stack

| Current layer | Technology |
|---|---|
| Web | Next.js 15 (App Router), React, TypeScript, Tailwind CSS |
| API | NestJS, TypeScript, Socket.IO |
| Database | PostgreSQL with TypeORM migrations |
| Cache and queues | Redis, Bull |
| Blockchain | Stellar SDK and Soroban RPC |
| Contracts | Rust, Soroban SDK |
| Tooling | npm, Cargo, ESLint, Jest, Vitest, Playwright, GitHub Actions |

The planned mobile, AI, storage and shared-package technologies described in
the target architecture are not in this checkout yet. The codebase does not
currently use pnpm workspaces, Turborepo or Prisma.

---

## ⭐ Target Stellar Integration

| Use case | How it works |
|---|---|
| **XLM / USDC payments** | The app builds a transaction, the user signs it in their wallet, and the app shows the confirmed result |
| **Subscriptions** | Each checkout has a unique memo or payment ID. A worker checks the memo, asset and amount before activating the plan |
| **Quiz rewards** | The backend validates answers and pays XLM from a funded rewards account, with daily caps |
| **Wedding Vault** | A Soroban contract tracks each person's contributions |
| **Verified Intent stake** | A contract holds a refundable USDC deposit |
| **Badges** | Non-transferable on-chain records, issued only with the user's consent |
| **Giving round-ups** | The chosen share goes to a published benevolence fund account |

**Networks:** Develop and test on **testnet**. Set `STELLAR_NETWORK=public` only for production, and update the endpoints, asset issuer, accounts and contract IDs to match.

**USDC:** Use Circle's official USDC issuer for the selected network. Set it through configuration, not in application code.

**Key handling rules**

- Never request, store or log users' secret keys or seed phrases.
- Keep rewards and contract administrator keys in a secrets manager, never in the repository.
- Use integer or decimal arithmetic for amounts, never floating-point numbers.

---

## 📜 Smart Contracts

Contracts are written in **Rust** for **Soroban** and live in `contracts/`.
The interfaces below describe roadmap contract designs, not deployed
implementations. The current `payment_escrow` and `revenue_distribution`
contracts are documented in [`contracts/README.md`](./contracts/README.md);
they are not Wedding Vault, intent-stake or badge contracts.

### `wedding-vault`

A shared savings vault with separate contribution records.

- `create(partner_a, partner_b, asset)` requires both partners' authorization
- `contribute(partner, amount)` records the contributor's deposit
- `withdraw_own(partner, amount)` returns funds, up to that partner's unspent contribution
- `propose_spend(proposer, recipient, amount, contributions)` proposes a payment and how much comes from each partner
- `approve_spend(partner, proposal_id)` pays only after both partners authorize the same proposal
- Emits events for every state change

Neither partner, nor a Berith administrator, can take the other partner's contribution alone. A pending proposal does not lock funds. Payment fails if the required contributions are no longer available.

### `intent-stake`

- `stake(user, amount)` deposits the stake
- `unstake(user)` returns it after the lock period, unless a documented case is under review
- `open_case(user, reason_code)` places a time-limited hold, using an authorized moderation role
- `slash(user, reason_code)` runs only after review and the appeal period
- Review holds expire if no decision is made in time
- Slashed funds go to a published destination

### `badges`

- `award(user, badge_id)` is limited to authorized verifiers
- `revoke(user, badge_id)` removes a badge issued in error or no longer valid
- `has_badge(user, badge_id)` is a read-only check

On-chain history remains visible after a badge is revoked. Badges must not reveal denomination or other sensitive information.

### Build and test

```bash
cd contracts/wedding-vault
cargo test
stellar contract build
```

> ⚠️ These contracts are designed to handle real funds. Get an independent security audit before mainnet deployment.

---

## 🚀 Getting Started

### Prerequisites

- Node.js compatible with the lockfiles
- npm
- Docker with Docker Compose
- Rust and Cargo (only for contract work)

### Setup

```bash
# Start the local database and Redis from the repository root
docker compose up -d postgres redis

# Install and configure the API
cd backend
npm ci
cp .env.example .env
# Set DATABASE_HOST=localhost and local PostgreSQL credentials in backend/.env.
# Set JWT_SECRET to a strong local value; keep SOROBAN_ENABLED=false.
npm run migration:run
npm run start:dev
```

In a second terminal, install and start the web app:

```bash
cd frontend
npm ci
cp .env.example .env.local
npm run dev
```

| Service | URL |
|---|---|
| Web app | http://localhost:3000 |
| API | http://localhost:6100 |
| API docs | http://localhost:6100/api/docs |
| API readiness | http://localhost:6100/health/ready |

The app currently provides account, wallet and payment foundations. Creating
an account does not yet create a dating profile or enable matchmaking.

---

## 🔐 Environment Variables

The checked-in examples for the current code are [`backend/.env.example`](./backend/.env.example)
and [`frontend/.env.example`](./frontend/.env.example). Copy them to
`backend/.env` and `frontend/.env.local` respectively, then set local values.
Do not commit either local file.

The root README's future AI, mobile, Wedding Vault and intent-stake settings
are target configuration only; those services/contracts are not implemented.
Variables prefixed with `NEXT_PUBLIC_` are exposed in the browser bundle and
must never contain secrets.

---

## 🧪 Scripts

Run application commands from the corresponding directory. There is no root
pnpm/Turborepo workspace.

| Command | Description |
|---|---|
| Command | Run from | Description |
|---|---|---|
| `npm run dev` | `frontend/` | Start Next.js in development |
| `npm run build` | `frontend/` | Build the web app |
| `npm test` | `frontend/` | Run Vitest tests |
| `npm run test:e2e` | `frontend/` | Run Playwright tests |
| `npm run start:dev` | `backend/` | Start NestJS in watch mode |
| `npm run build` | `backend/` | Compile the API |
| `npm test` | `backend/` | Run Jest tests |
| `make test` | repository root | Run Soroban contract tests |
| `make build` | repository root | Build contracts for wasm32 |

---

## 🔗 API Overview

The current API's OpenAPI documentation is available at `/api/docs` when
enabled. The profile/matching and courtship routes below are planned examples,
not implemented endpoints. See [`backend/README.md`](./backend/README.md) for
the current API route inventory.

| Area | Status |
|---|---|
| Implemented foundations | Account registration/login, wallet linking/provisioning, payments, credits, admin and health APIs |
| Planned product APIs | Profiles, matching, consent-based chat, Counsel Circle, Courtship Journey, moderation, devotionals, quizzes and community |
| Planned Stellar contracts | Wedding Vault, Verified Intent stake and badges |

Private API routes use the backend session cookie or supported bearer-token
authentication. The current backend is not an AI-service proxy and does not
require an AI `X-API-Key`.

---

## 🤖 Planned AI Assistant

The planned service in `apps/ai` is not present in the current repository.
When implemented, it is intended to use FastAPI and Google Gemini with a
Berith-specific system prompt.

**What it does**

- Helps with verification emails, wallet connection and profile errors
- Helps with pending payments, incorrect memos and inactive plans
- Suggests respectful conversation starters and courtship discussion questions

**What it does not do**

- It does not speak for God, claim prophetic insight or say whom a user should marry.
- It does not settle disputed doctrine or replace a pastor, priest or qualified counsellor.
- It never asks for or repeats a secret key or seed phrase. If one appears, it warns the user to treat it as compromised and secure their funds.
- It never signs or submits Stellar transactions.

**Safety controls**

- Check inputs and outputs for harmful content.
- Detect and redact wallet secrets before logging or sending text to the model.
- Get account and payment status from the API, never model memory.
- Do not cache responses containing account data.

---

## 🛡️ Safety, Privacy and Moderation

| Area | Approach |
|---|---|
| **Age** | Adults only (18+), with age checks and reporting |
| **Mutual consent** | Chat opens only after both users accept |
| **Counsel Circle** | Optional, limited and revocable. Private chats are not shared with mentors |
| **Chaperone mode** | Requires clear consent from both participants, shows when a chaperone is present and does not expose earlier messages |
| **Photo privacy** | Photos can be hidden or blurred until a mutual match |
| **Reporting and blocking** | Available for profiles, posts and messages |
| **AI moderation** | Flags harassment, explicit content and scams for action or human review. Users are told that messages are screened |
| **Anti-scam** | Rate limits, new-account limits and warnings about requests for money, investments or off-platform payments |
| **Payment warnings** | Wallet payments may be irreversible. A badge or church verification does not guarantee that someone is safe |
| **Slashing safeguards** | Evidence, human review, notice and an appeal before slashing. Never based only on AI, rejection or denominational disagreement |
| **Data protection** | Explicit consent for sensitive faith data, encryption, limited retention and account deletion. Public blockchain records cannot be deleted |
| **Rewards abuse** | Server-side validation, daily caps, rate limits and duplicate-account checks |

---

## 📖 Content Guidelines

- Cite the Bible reference and translation for quoted verses.
- Use public-domain translations, such as the World English Bible, or obtain any required permission for other translations. Check requirements in the regions served.
- Credit devotional authors and get permission where needed.
- Have quiz questions and devotionals reviewed before publication.
- Respect differences between Christian traditions. Account for different Bible canons, and avoid scoring disputed doctrine as a quiz fact.
- Never rank a person's spiritual worth through compatibility scores, badges or leaderboards.

---

## ✅ Testing

```bash
npm test                       # Frontend Vitest tests (from frontend/)
npm run test:e2e               # Frontend Playwright tests (from frontend/)
npm test                       # Backend Jest tests (from backend/)
npm run test:e2e               # Backend E2E tests (from backend/)
make test                      # Soroban contract tests (from repository root)
```

- The repository currently has automated tests for the frontend, API and
  payment/revenue contracts.
- Add the Wedding Vault, intent-stake, moderation and consent-access test
  scenarios as those roadmap features are implemented.

---

## ☁️ Deployment

| Component | Suggested target |
|---|---|
| Web | Vercel |
| API, workers and AI service | Render, Fly.io or another Docker host |
| PostgreSQL and Redis | Managed services |
| Contracts | Stellar testnet, then mainnet after an audit |

CI should run linting, type checks, all tests and contract builds on every pull request. Deploy from `main` only after checks pass.

### Pre-mainnet checklist

- [ ] Complete an independent contract audit and resolve serious findings
- [ ] Move production secrets to a managed store and rotate keys
- [ ] Limit the balance in the rewards account
- [ ] Establish moderation and appeals teams
- [ ] Publish privacy, safety and usage terms
- [ ] Get legal advice on payments, vaults, rewards, stakes, charitable giving and sensitive data in each target region
- [ ] Publish how benevolence funds are managed and spent

---

## 🗺️ Roadmap

### Phase 1: Foundation (MVP)

- 🛠️ Account registration/sign-in and wallet/payment foundations (profiles and matching are not included yet)
- 🗓️ Faith-based profiles and matching
- 🗓️ Mutual-accept chat, reporting, blocking and core safety controls
- 🗓️ XLM and USDC payments on testnet (the current payment rail is not yet a complete consumer wallet)
- 🗓️ XLM and USDC subscriptions
- 🗓️ Daily devotionals

### Phase 2: Community and engagement

- 🗓️ Bible quiz with XLM rewards
- 🗓️ Community feed
- 🗓️ AI support assistant

### Phase 3: Trust and courtship

- 🗓️ Counsel Circle and chaperone mode
- 🗓️ Courtship Journey
- 🗓️ Church Verification
- 🗓️ Verified Intent stake
- 🗓️ Wedding Vault
- 🗓️ On-chain badges

### Phase 4: Growth and launch

- 🗓️ Family Intro Packs
- 🗓️ Giving round-ups
- 🗓️ Mobile release
- 🗓️ Contract audit and mainnet launch

---

## 🤝 Contributing

Contributions are welcome.

1. Check for an existing issue and comment before starting.
2. Fork the repository and branch from `dev`: `git checkout -b feat/your-feature`.
3. Make your changes and add tests.
4. Run the relevant frontend/backend test commands and `make test` for contract changes.
5. Open a clear pull request against `dev`.

**Guidelines**

- Follow the code style and use Conventional Commits (`feat:`, `fix:`, `docs:`).
- Never commit secrets, private keys or real user data.
- Follow the [Content Guidelines](#-content-guidelines).

---

## ⚠️ Disclaimer

- Berith connects people. It does not conduct, validate or guarantee a marriage.
- App content and AI replies are for general information. They do not replace pastoral, professional, legal or financial advice.
- Verification badges do not guarantee a person's identity, character, faith or safety beyond the specific check completed.
- The Wedding Vault is not a bank account or an interest-paying investment.
- Digital assets carry risks, including price changes, token issuer risks, software faults and mistaken transfers. Testnet assets have no real-world value.

---

## 📜 License

To be released under the **MIT License**. Add a `LICENSE` file before distribution.

---

> *"If a man prevails against one who is alone, two shall withstand him; and a threefold cord is not quickly broken."*
> Ecclesiastes 4:12 (World English Bible)