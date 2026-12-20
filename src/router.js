const {
    getInfo,
    getAllSongs,
    getSongById,
    createSong,
    replaceSong,
    updateSong,
    deleteSong
} = require("./handlers");

const { sendError } = require("./utils");

async function router(req, res) {
    const url = new URL(req.url, "http://localhost");
    const pathname = url.pathname;
    const method = req.method;

    if (pathname === "/") {
        if (method === "GET") {
            return getInfo(req, res);
        }

        res.setHeader("Allow", "GET");
        return sendError(res, 405, "Method not allowed");
    }

    if (pathname === "/api/songs") {
        if (method === "GET") {
            return getAllSongs(req, res, url);
        }

        if (method === "POST") {
            return createSong(req, res);
        }

        res.setHeader("Allow", "GET, POST");
        return sendError(res, 405, "Method not allowed");
    }

    const match = pathname.match(/^\/api\/songs\/([^/]+)$/);

    if (match) {
        let id;

        try {
            id = decodeURIComponent(match[1]);
        } catch (error) {
            return sendError(res, 404, "Song not found");
        }

        if (method === "GET") {
            return getSongById(req, res, id);
        }

        if (method === "PUT") {
            return replaceSong(req, res, id);
        }

        if (method === "PATCH") {
            return updateSong(req, res, id);
        }

        if (method === "DELETE") {
            return deleteSong(req, res, id);
        }

        res.setHeader("Allow", "GET, PUT, PATCH, DELETE");
        return sendError(res, 405, "Method not allowed");
    }

    sendError(res, 404, "Route not found");
}

module.exports = router;