const http = require('http');
const { add } = require('./calc');
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  if (req.url === '/health') { res.writeHead(200); return res.end('ok'); }
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('2 + 3 = ' + add(2, 3) + '\n');
}).listen(port, () => console.log('Serveur demarre sur le port ' + port));
