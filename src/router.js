const { getInfo } = require("./handlers");
const { sendError } = require("./utils");


async function routeRequest(req, res) {
    const url = new URL(req.url, "http://localhost");

    const path = url.pathname;
    const method = req.method;

    if (path === "/") {
        if (method === "GET") {
            return getInfo(req, res);
        }

        res.setHeader("Allow", "GET");
        return sendError(res, 405, "Method not allowed");
    }

    sendError(res, 404, "Route not found");
}


module.exports = {
    routeRequest
};