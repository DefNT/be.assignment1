const {
    getAllSongs,
    getSongById,
    createSong,
    replaceSong,
    updateSong,
    deleteSong
} = require("./handlers");

const { sendJson, sendError } = require("./utils");

async function router(req, res) {
    const url = new URL(req.url, "http://localhost");
    const pathname = url.pathname;

    if (pathname === "/") {
        if (req.method === "GET") {
            sendJson(res, 200, {
                message: "Songs REST API",
                endpoints: [
                    "GET /api/songs",
                    "GET /api/songs/:id",
                    "POST /api/songs",
                    "PUT /api/songs/:id",
                    "PATCH /api/songs/:id",
                    "DELETE /api/songs/:id"
                ]
            });
        } else {
            res.setHeader("Allow", "GET");
            sendError(res, 405, "Method not allowed");
        }

        return;
    }

    if (pathname === "/api/songs") {
        if (req.method === "GET") {
            await getAllSongs(req, res, url);
        } else if (req.method === "POST") {
            await createSong(req, res);
        } else {
            res.setHeader("Allow", "GET, POST");
            sendError(res, 405, "Method not allowed");
        }

        return;
    }

    if (pathname.startsWith("/api/songs/")) {
        const encodedId = pathname.slice("/api/songs/".length);

        let id;

        try {
            id = decodeURIComponent(encodedId);
        } catch (error) {
            sendError(res, 400, "Invalid song ID");
            return;
        }

        if (!id || id.includes("/")) {
            sendError(res, 400, "Invalid song ID");
            return;
        }

        if (req.method === "GET") {
            await getSongById(req, res, id);
        } else if (req.method === "PUT") {
            await replaceSong(req, res, id);
        } else if (req.method === "PATCH") {
            await updateSong(req, res, id);
        } else if (req.method === "DELETE") {
            await deleteSong(req, res, id);
        } else {
            res.setHeader("Allow", "GET, PUT, PATCH, DELETE");
            sendError(res, 405, "Method not allowed");
        }

        return;
    }

    sendError(res, 404, "Route not found");
}

module.exports = router;
