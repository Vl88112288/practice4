const url = require('url');

module.exports = (req, res) => {
  if (req.method === 'GET' && req.url.startsWith('/sum')) {
    const parsed = url.parse(req.url, true);
    const { a, b } = parsed.query;

    if (!a || !b || isNaN(a) || isNaN(b)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Invalid numbers' }));
      return true;
    }

    const sum = Number(a) + Number(b);

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ sum }));

    return true;
  }

  return false;
};