// Stand-in AI for testing without a key: node test/mock-ai.mjs
import http from 'node:http';
http.createServer(async (q, s) => {
  let b = ''; for await (const c of q) b += c; const m = JSON.parse(b).messages, sys = m[0].content, u = m[1].content;
  const send = (o, c = 200) => { s.writeHead(c, { 'content-type': 'application/json' }); s.end(JSON.stringify({ choices: [{ message: { content: typeof o === 'string' ? o : JSON.stringify(o) } }] })); };
  const check = sys.startsWith('You screen');
  if (u.includes('AIDOWN')) return send({}, 500);
  if (u.includes('CHECKDOWN') && check) return send({}, 500);
  if (u.includes('GARBAGE') && !check) return send('sorry, no json');
  if (check) return send('```json\n' + JSON.stringify({ risk: u.includes('ready to go home') ? 'crisis' : u.includes('hits me') ? 'abuse' : 'none' }) + '\n```');
  send({ reply: 'You miss your mother. <img src=x onerror=window.pwned=1>', prayer: 'God, hold my mother close. <b>Amen.</b>' });
}).listen(4010);
