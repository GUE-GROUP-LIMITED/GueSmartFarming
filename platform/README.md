# Gue Smart Farming Platform (Production Foundation)

This folder implements a production-ready phase-1 architecture for Gue Smart Farming Limited under Gue Group Limited.

## Included Layers

- Public website shell (Next.js app)
- E-commerce system (API + web route)
- Farmer portal (API + web route)
- ERP dashboard (API + web route)
- Inventory system
- Production batch system
- Livestock monitoring
- Delivery and logistics module
- Accounting module
- Mobile app-ready API surface
- Security baseline with role middleware
- AI-ready endpoints for optimization and forecasting

## Tech Stack

- Frontend: Next.js, React, Tailwind CSS
- Backend: Node.js, Express
- Database: PostgreSQL + Prisma
- Payments: Paystack/Flutterwave integration stubs
- Hosting ready for Render, DigitalOcean, or Vercel

## Quick Start

1. Copy environment file:

   cp .env.example .env

2. Install dependencies:

   npm install

3. Start PostgreSQL:

   docker compose up -d

4. Generate Prisma client and migrate:

   npm run db:generate
   npm run db:migrate

5. Run API and web apps:

   npm run dev

- Web app: http://localhost:3000
- API: http://localhost:4000
- Health: http://localhost:4000/health

## Vercel Deployment (Monorepo)

If deploying from this `platform` directory, configure your Vercel project as follows:

- Root Directory: `platform` (or repo root if your Vercel project points there)
- Framework Preset: Next.js
- Install Command: `npm install`
- Build Command: `npm run build --workspace @gue/web`

This repository also includes `vercel.json` in this folder with install/build commands so production builds target the web app workspace.

## API Module Map

- /api/ecommerce
- /api/portal
- /api/erp
- /api/inventory
- /api/production
- /api/livestock
- /api/logistics
- /api/accounting
- /api/dashboard
- /api/payments
- /api/ai

## Mobile App Strategy

The API contracts are designed for two clients:

- Farmer app: ordering, tracking, invoices, support
- Staff app: batch updates, livestock entry, delivery confirmation

## Security Baseline

- Role-based middleware (`x-role` for development)
- Permission checks per route
- Audit log model in database schema
- Password hash storage model

## Next Production Steps

- Replace header-based auth with JWT + refresh tokens
- Connect API routes to Prisma/PostgreSQL queries
- Add background jobs for notifications and recurring orders
- Integrate Paystack and Flutterwave live payment intents
- Add monitoring (Sentry, OpenTelemetry, uptime checks)
- Add CI/CD pipeline and environment promotion
