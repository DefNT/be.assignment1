const http = require("http");

const PORT = 3000;

const server = http.createServer(function(req, res) {
    res.writeHead(200, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify({
        message: "Songs API server is running"
    }));
});

server.listen(PORT, function() {
    console.log("Server is running on http://localhost:" + PORT);
});