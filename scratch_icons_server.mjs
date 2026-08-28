import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = 'D:/Worktop/rajasthanicommunity.nl/design';
const port = 5544;

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.css': 'text/css',
  '.json': 'application/json',
};

http.createServer((req, res) => {
  const decoded = decodeURIComponent(req.url.split('?')[0]);
  const filePath = path.join(root, decoded === '/' ? '/RCN Website Mockups (standalone).html' : decoded);
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found: ' + filePath);
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(port, () => console.log(`serving ${root} on http://localhost:${port}`));
