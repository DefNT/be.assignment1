const {
    getInfo,
    getAllSongs,
    getSongById,
    createSong,
    updateSong,
    patchSong,
    deleteSong
} = require("./handlers");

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

    if (path === "/api/songs") {

        if (method === "GET") {
            return getAllSongs(req, res, url);
        }

        if (method === "POST") {
            return createSong(req, res);
        }

        res.setHeader("Allow", "GET, POST");
        return sendError(res, 405, "Method not allowed");
    }

    const parts = path.split("/");

    if (parts.length === 4 && parts[1] === "api" && parts[2] === "songs") {

        const id = decodeURIComponent(parts[3]);

        if (method === "GET") {
            return getSongById(req, res, id);
        }

        if (method === "PUT") {
            return updateSong(req, res, id);
        }

        if (method === "PATCH") {
            return patchSong(req, res, id);
        }

        if (method === "DELETE") {
            return deleteSong(req, res, id);
        }

        res.setHeader("Allow", "GET, PUT, PATCH, DELETE");
        return sendError(res, 405, "Method not allowed");
    }

    sendError(res, 404, "Route not found");
}


module.exports = {
    routeRequest
};