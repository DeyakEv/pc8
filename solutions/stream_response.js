const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);

  if (req.method === 'GET' && parsed.pathname === '/file') {
    const fileName = parsed.query.fileName;

    if (!fileName) {
      res.writeHead(400);
      return res.end('Missing fileName');
    }

    const filePath = path.join(process.cwd(), fileName);
    const stream = fs.createReadStream(filePath);

    stream.on('error', () => {
      res.writeHead(400);
      res.end('File not found');
    });

    stream.on('open', () => {
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
      stream.pipe(res);
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);
