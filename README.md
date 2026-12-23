# Konsey Espirityèl

Next.js app: AI replies, guided rosary, nine-day candles, prayer book, daily verse, in Kreyòl, English, French and Spanish.

## Run it on your computer
1. Install Node 22, then run `npm install`.
2. Copy `.env.example` to `.env.local` and fill in `AI_API_KEY` and `AI_MODEL`.
3. Run `npm run dev` and open http://localhost:3000

## Put it on DigitalOcean App Platform
1. Push this folder to a **new branch** or a new GitHub repo, not straight over the live site.
2. Create an app from it. Build command: `npm run build`. Run command: `npm start`.
3. Add `AI_API_KEY` (mark it encrypted) and `AI_MODEL` as run-time environment variables.
4. Use one instance. The visitor limit is kept in memory.

Set a monthly spending limit with your AI provider before sharing the link.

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
- Not included: sign-in, reminders, syncing between devices.
