import { answer } from '../../../lib/sanktye';
import { wordRisk } from '../../../lib/safety';

export const dynamic = 'force-dynamic';

// Per visitor limit, kept in memory: fine for one server, move to a database for several.
const LIMIT = 12, WINDOW = 10 * 60 * 1000, seen = new Map();
function tooMany(ip) {
  const now = Date.now();
  if (seen.size > 5000) for (const [k, v] of seen) if (now - v[v.length - 1] > WINDOW) seen.delete(k);
  const hits = (seen.get(ip) || []).filter(t => now - t < WINDOW);
  if (hits.length >= LIMIT) return true;
  seen.set(ip, [...hits, now]);
  return false;
}

export async function POST(req) {
  let b;
  try { b = await req.json(); } catch { return Response.json({ error: 'bad request' }, { status: 400 }); }
  const message = typeof b?.message === 'string' ? b.message.trim().slice(0, 1500) : '';
  const mood = [0, 1, 2, 3].includes(b?.mood) ? b.mood : -1;
  const lang = ['ht', 'en', 'fr', 'es'].includes(b?.lang) ? b.lang : 'en';
  const history = (Array.isArray(b?.history) ? b.history : []).slice(-8)
    .filter(h => (h?.who === 'person' || h?.who === 'sanktye') && typeof h.text === 'string')
    .map(h => ({ who: h.who, text: h.text.slice(0, 1500) }));
  if (!message && mood < 0) return Response.json({ error: 'empty' }, { status: 400 });

  // Help is never rate limited and never waits for the AI.
  if (wordRisk(message)) return Response.json({ kind: 'crisis' });

  const ip = req.headers.get('do-connecting-ip') || (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (tooMany(ip)) return Response.json({ error: 'slow down' }, { status: 429 });
  try {
    return Response.json(await answer({ message, mood, lang, history }));
  } catch (e) {
    console.error('sanktye:', e.name, e instanceof SyntaxError ? 'AI reply was not JSON' : e.message); // never log what people write
    return Response.json({ error: 'unavailable' }, { status: 502 });
  }
}
