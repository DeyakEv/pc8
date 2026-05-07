const http = require('http');
const fs = require('fs');

const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/upload') {
    const writeStream = fs.createWriteStream('upload.txt');

    req.pipe(writeStream);

    writeStream.on('finish', () => {
      res.writeHead(200);
      res.end();
    });

    writeStream.on('error', () => {
      res.writeHead(500);
      res.end('Write error');
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(port);
