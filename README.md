
# Thrift Shop PRO — Zero-Error Start

## Quick Start (works even without DB/Stripe)
```
npm install
npm run dev
```
Open http://localhost:3000

Products & cart work immediately (fallback data is used until you set up DB).

## Enable Database (SQLite + Prisma)
```
npx prisma migrate dev --name init
npm run db:seed
```
Then refresh the site. Admin page will allow adding/deleting products.

## Enable Payments (Stripe Test)
1. Create Stripe account (Test Mode).
2. Edit `.env`:
   - STRIPE_SECRET_KEY=sk_test_...
   - NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_...
3. Restart: Ctrl+C then `npm run dev`
4. Use test card 4242 4242 4242 4242

## Admin
- http://localhost:3000/admin
- ADMIN_PASSWORD in .env (default: changeme123)