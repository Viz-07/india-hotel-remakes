import { createServer } from 'http';
import fs from 'node:fs';
import path from 'node:path';

const port = 8899;
const root = path.dirname(path.fromFileUrl ? path.dirname(fileURLToPath(import.meta.url)) : process.cwd());

createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ok: true, message: 'Caravela enquiry API stub — no booking or payment taken on this concept site.' }));
}).listen(port, () => {
  console.log(`Enquiry API stub listening on http://127.0.0.1:${port}`);
});
