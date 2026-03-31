const http = require('http');

const rootRoute = require('./solutions/root_route');
const timeRoute = require('./solutions/time_route');
const echoRoute = require('./solutions/echo_route');
const sumRoute = require('./solutions/sum_route');
const notFoundRoute = require('./solutions/notfound_route');

const routes = [rootRoute, timeRoute, echoRoute, sumRoute];

const server = http.createServer((req, res) => {
  console.log(req.method, req.url);

  for (const route of routes) {
    if (route(req, res)) return;
  }

  notFoundRoute(req, res);
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});