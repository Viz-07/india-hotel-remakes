import { createServer } from 'http';

const port = 8898;

createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ok: true, message: 'Bogmallo enquiry API stub — no booking or payment taken on this concept site.' }));
}).listen(port, () => {
  console.log(`Enquiry API stub listening on http://127.0.0.1:${port}`);
});
