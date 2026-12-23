// Stand-in for the Claude API, for testing without a key: node test/mock-ai.mjs
import http from 'node:http';
http.createServer(async (q, s) => {
  let b = ''; for await (const c of q) b += c; const j = JSON.parse(b), sys = j.system, u = j.messages[0].content;
  const send = (o, c = 200) => { s.writeHead(c, { 'content-type': 'application/json' }); s.end(JSON.stringify({ content: [{ type: 'thinking', thinking: '{x}' }, { type: 'text', text: typeof o === 'string' ? o : JSON.stringify(o) }] })); };
  if (q.url !== '/v1/messages' || !q.headers['x-api-key'] || !q.headers['anthropic-version']) return send({}, 401);
  const check = sys.startsWith('You screen');
  if (u.includes('OLDKEY') && j.model.includes('sonnet')) return send({}, 404);
  if (u.includes('AIDOWN')) return send({}, 500);
  if (u.includes('CHECKDOWN') && check) return send({}, 500);
  if (u.includes('GARBAGE') && !check) return send('sorry, no json');
  if (check) return send('```json\n' + JSON.stringify({ risk: u.includes('ready to go home') ? 'crisis' : u.includes('hits me') ? 'abuse' : 'none' }) + '\n```');
  const n = JSON.parse(u).earlier.length;
  send({ reply: 'Turn ' + n + '. You miss your mother. <img src=x onerror=window.pwned=1>', prayer: 'God, hold my mother close. <b>Amen.</b>' });
}).listen(4010);
