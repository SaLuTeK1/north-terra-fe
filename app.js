const { createServer } = require('http');
const next = require('next');

const dev = false; // production
const app = next({ dev });
const handle = app.getRequestHandler();
const port = process.env.PORT || 3000;

app.prepare().then(() => {
	createServer((req, res) => handle(req, res)).listen(port);
});
