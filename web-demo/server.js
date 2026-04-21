import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function serve(file, port, label) {
  http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html', 'Access-Control-Allow-Origin': '*' });
    res.end(fs.readFileSync(path.join(__dirname, file)));
  }).listen(port, () => console.log(`✅ ${label} → http://localhost:${port}`));
}

serve('passenger.html', 3001, '🏍️ Passenger App');
serve('captain.html',   3002, '🚴 Captain App  ');
