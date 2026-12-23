# Konsey Espirityèl

Next.js app: AI replies, guided rosary, nine-day candles, prayer book, daily verse, in Kreyòl, English, French and Spanish.

## Run it on your computer
1. Install Node 22, then run `npm install`.
2. Copy `.env.example` to `.env.local` and fill it in.
3. Run `npm run dev` and open http://localhost:3000

## On DigitalOcean
Uses the settings already there: `ANTHROPIC_API_KEY` and the two Clerk keys. Build command `npm run build`, run command `npm start`, one instance.
Set a monthly spending limit in your Anthropic account.

## Where things are
- `lib/text.js`: every word on screen and every prayer
- `lib/sanktye.js`: the AI's instructions and the AI safety check
- `lib/safety.js`: the fast crisis word check
- `lib/client.js`: how the page behaves
- `app/api/sanktye/route.js`: the server endpoint and visitor limit
- `test/mock-ai.mjs`: stand-in AI for testing without a key

## Before launch
- Test real AI replies in all four languages: grief, doubt, sin, divorce, abuse, suicide, Church teaching.
- Have a priest or deacon review the prayers and sample replies, and native speakers review each language.
- Add the Kreyòl Apostles' Creed (`PR.ht.creed` in `lib/text.js`).
- Have the privacy page checked against your AI provider's data policy.
- Not included: the $7 membership (it was never checked after payment), reminders, syncing between devices.
