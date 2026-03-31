module.exports = (req, res) => {
  if (req.method === 'POST' && req.url.startsWith('/echo')) {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ youSent: body }));
    });
    return true;
  }
  return false;
};