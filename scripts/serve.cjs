'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
require('./build.cjs');

const dist = path.resolve(__dirname, '../dist');
const port = Number(process.env.PORT || 4173);
const files = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/drive.js': ['drive.js', 'text/javascript; charset=utf-8']
};

http.createServer((req, res) => {
  const route = new URL(req.url, 'http://localhost').pathname;
  const file = files[route];
  if (!file) {
    res.writeHead(404);
    return res.end('Not found');
  }
  res.writeHead(200, { 'Content-Type': file[1], 'Cache-Control': 'no-store' });
  fs.createReadStream(path.join(dist, file[0])).pipe(res);
}).listen(port, '127.0.0.1', () => {
  console.log(`DRIVE demo: http://localhost:${port}`);
});
