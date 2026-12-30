# Krishi Bazaar
Run: copy .env.example to .env (set your PostgreSQL URL), then `npm install`, `npm run db`, `npm run dev`.

## Structure
app/ (landing, market, sell + server action), components/, lib/ (db, strings), prisma/ (schema, seed)

Seeded rates are made-up samples. Listing creation uses a demo farmer and is disabled in production until auth is added.
