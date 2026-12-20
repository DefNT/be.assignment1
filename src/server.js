const http = require("http");

const { routeRequest } = require("./router");
const { sendError } = require("./utils");


const PORT = 3000;

const server = http.createServer(async function(req, res) {

    const startTime = Date.now();

    try {
        await routeRequest(req, res);

    } catch (error) {

        if (!res.headersSent) {

            if (error.statusCode === 400) {
                sendError(res, 400, error.message);
            } else {
                sendError(res, 500, "Internal server error");
            }
        } else if (!res.writableEnded) {
            res.end();
        }

    } finally {
        const duration = Date.now() - startTime;

        console.log(
            req.method + " " +
            req.url + " " +
            res.statusCode + " " +
            duration + "ms"
        );
    }
});

server.listen(PORT, function() {
    console.log("Server is running on http://localhost:" + PORT);
});