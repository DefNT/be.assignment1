const http = require("http");

const { routeRequest } = require("./router");
const { sendError } = require("./utils");

const PORT = 3000;

const server = http.createServer(async function(req, res) {
    try {
        await routeRequest(req, res);

    } catch (error) {
        if (!res.headersSent) {
            sendError(res, 500, "Internal server error");
        }
    }
});

server.listen(PORT, function() {
    console.log("Server is running on http://localhost:" + PORT);
});