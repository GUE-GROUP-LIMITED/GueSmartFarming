# Gue Smart Farming Platform

The `platform` directory is an npm workspaces monorepo. It contains the public Next.js website, an Express API, and a PostgreSQL database managed with Prisma.

## Run locally on Windows

Use Node.js 20.9 or later, npm, and Docker Desktop. The Next.js 16 apps and `sharp` image optimizer require Node 20.9+. In PowerShell, use `npm.cmd` if the machine blocks the `npm.ps1` script.

From this directory, create local environment files:

```powershell
Copy-Item .env.example apps\api\.env
Copy-Item .env.example packages\db\.env
Copy-Item apps\web\.env.example apps\web\.env.local
```

Set `DATABASE_URL` in both `apps/api/.env` and `packages/db/.env` to the local PostgreSQL URL from `.env.example`. In `packages/db/.env`, set a real `ADMIN_EMAIL` and a unique `ADMIN_PASSWORD` of at least 12 characters. The seed script rejects the example’s blank credentials. Keep these files local; `.gitignore` excludes them.

Install dependencies, start PostgreSQL, create the Prisma client and database tables, then seed the initial admin and product catalog:

```powershell
npm.cmd install
docker compose up -d postgres
npm.cmd run db:generate
npm.cmd run db:migrate
npm.cmd run db:seed
```

Start the website and API together:

```powershell
npm.cmd run dev
```

- Website: <http://localhost:3000>
- Admin dashboard: <http://localhost:3000/admin>
- API liveness: <http://localhost:4000/health>
- API and database readiness: <http://localhost:4000/health/ready>

Sign in with the seeded admin email and password at `/account`. The seed creates catalog products with zero stock, so set available quantities under **Admin → Products** before accepting orders. Running the seed again updates the seeded admin password to the value in `packages/db/.env` and preserves existing product stock.

## Workspace map

```text
apps/web/       Next.js App Router website, storefront, customer pages, admin UI
apps/api/       Express API, authentication, orders, admin endpoints
packages/db/    Prisma schema, migrations, and initial data seed
docs/           Platform architecture notes
```

The admin dashboard at `/admin` manages products, order fulfilment status, product and raw-material stock, and user roles/access. The API enforces the admin role on every `/api/admin/*` route. Public registration only creates customer or farmer accounts. Create the first administrator through the seed command; other admins can then be promoted from **Admin → Accounts**.

Product image paths are local paths under `apps/web/public`, such as `/product-starter.jpg`. Copy an image into that directory and reference its public path in the product editor. Next Image optimization serves responsive AVIF/WebP variants and caches transformed assets. The large source images remain in the repository for design work; the main site uses compressed, product-specific variants.

## Useful commands

```powershell
npm.cmd run test       # API and security tests
npm.cmd run build      # Production build for the public/admin web app
npm.cmd run dev:api    # API only
npm.cmd run dev:web    # Web app only
```

The API health endpoint is a liveness check. `/health/ready` also connects to PostgreSQL. If login or checkout fails, check that Docker is running, migrations and seed completed, and the API workspace has the correct `DATABASE_URL`.

## Current product scope

Products, stock, accounts, customer orders, invoices, and order history use PostgreSQL. Order creation takes prices from the database, checks and decrements stock in a transaction, and creates an unpaid invoice. Admin order statuses follow a fulfilment state machine; cancellation restores stock.

Paystack and Flutterwave remain unconfigured integration stubs: placing an order does not charge a customer. Live payment processing requires provider credentials, verified payment callbacks/webhooks, and a production deployment configuration. Some non-store operations endpoints (AI recommendations and some farm/ERP reports) are still sample/demo data.
