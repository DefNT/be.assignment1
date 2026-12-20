const { sendError } = require("./utils");


async function routeRequest(req, res) {
    const url = new URL(req.url, "http://localhost");

    const path = url.pathname;
    const method = req.method;

    if (path === "/" && method === "GET") {
        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            message: "Songs API is running"
        }));

        return;
    }

    sendError(res, 404, "Route not found");
}


module.exports = {
    routeRequest
};