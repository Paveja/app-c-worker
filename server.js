const http = require('http');
const HEADER = 'X-Worker-Code';
const VALUE = 'MANGO77';

function isAllowed(headers) {
  return headers[HEADER.toLowerCase()] === VALUE;
}

if (require.main === module) {
  http.createServer((req, res) => {
    res.writeHead(isAllowed(req.headers) ? 200 : 403);
    res.end();
  }).listen(process.env.PORT || 3003);
}
module.exports = { isAllowed };
