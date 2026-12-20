const http = require("http");
const router = require("./router");
const { sendError } = require("./utils");

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
    const startTime = Date.now();

    res.on("finish", () => {
        const duration = Date.now() - startTime;
        const timestamp = new Date().toISOString();

        console.log(
            `[${timestamp}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`
        );
    });

    try {
        await router(req, res);
    } catch (error) {
        console.error(error);

        if (!res.headersSent) {
            const statusCode = error.statusCode || 500;
            const message = statusCode === 400
                ? error.message
                : "Internal server error";

            sendError(res, statusCode, message);
        } else if (!res.writableEnded) {
            res.end();
        }
    }
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
