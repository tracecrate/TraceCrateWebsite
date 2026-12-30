const http = require("http");
const next = require("next");

const port = Number(process.env.PORT) || 3000;

const app = next({
    dev: false,
    dir: __dirname,
});

const handler = app.getRequestHandler();

app.prepare().then(() => {
    http.createServer((req, res) => {
        handler(req, res);
    }).listen(port);
}).catch((error) => {
    console.error(error);
    process.exit(1);
});