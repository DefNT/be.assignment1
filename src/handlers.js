const crypto = require("crypto");

const { readAll, writeAll } = require("./storage");
const { sendJson, sendError, parseBody } = require("./utils");
const { validateSong } = require("./validate");


function getInfo(req, res) {
    sendJson(res, 200, {
        fullName: "Zhortbas Turlykhan",
        group: "SE-2530",
        variant: 7,
        resource: "Songs",

        endpoints: [
            "GET /",
            "GET /api/songs",
            "GET /api/songs/:id",
            "POST /api/songs",
            "PUT /api/songs/:id",
            "PATCH /api/songs/:id",
            "DELETE /api/songs/:id"
        ]
    });
}


async function getAllSongs(req, res, url) {
    const songs = await readAll();

    const artist = url.searchParams.get("artist");

    if (artist !== null) {
        const filteredSongs = songs.filter(function(song) {
            return song.artist.toLowerCase() === artist.toLowerCase();
        });

        sendJson(res, 200, {
            count: filteredSongs.length,
            data: filteredSongs
        });

        return;
    }

    sendJson(res, 200, {
        count: songs.length,
        data: songs
    });
}


async function getSongById(req, res, id) {
    const songs = await readAll();

    const song = songs.find(function(item) {
        return item.id === id;
    });

    if (!song) {
        sendError(res, 404, "Song not found");
        return;
    }

    sendJson(res, 200, {
        data: song
    });
}


async function createSong(req, res) {
    const body = await parseBody(req);

    const errors = validateSong(body);

    if (errors.length > 0) {
        sendError(res, 400, "Validation failed", errors);
        return;
    }

    const songs = await readAll();

    const now = new Date().toISOString();

    const newSong = {
        id: crypto.randomUUID(),
        title: body.title,
        artist: body.artist,
        genre: body.genre,
        durationSec: body.durationSec,
        createdAt: now,
        updatedAt: now
    };

    songs.push(newSong);

    await writeAll(songs);

    res.setHeader("Location", "/api/songs/" + newSong.id);

    sendJson(res, 201, {
        data: newSong
    });
}


async function updateSong(req, res, id) {
    const songs = await readAll();

    const index = songs.findIndex(function(song) {
        return song.id === id;
    });

    if (index === -1) {
        sendError(res, 404, "Song not found");
        return;
    }

    const body = await parseBody(req);

    const errors = validateSong(body);

    if (errors.length > 0) {
        sendError(res, 400, "Validation failed", errors);
        return;
    }

    const oldSong = songs[index];

    const updatedSong = {
        id: oldSong.id,
        title: body.title,
        artist: body.artist,
        genre: body.genre,
        durationSec: body.durationSec,
        createdAt: oldSong.createdAt,
        updatedAt: new Date().toISOString()
    };

    songs[index] = updatedSong;

    await writeAll(songs);

    sendJson(res, 200, {
        data: updatedSong
    });
}


async function patchSong(req, res, id) {
    const songs = await readAll();

    const index = songs.findIndex(function(song) {
        return song.id === id;
    });

    if (index === -1) {
        sendError(res, 404, "Song not found");
        return;
    }

    const body = await parseBody(req);

    const errors = validateSong(body, true);

    if (errors.length > 0) {
        sendError(res, 400, "Validation failed", errors);
        return;
    }

    const oldSong = songs[index];

    const updatedSong = {
        ...oldSong,
        ...body,
        updatedAt: new Date().toISOString()
    };

    updatedSong.id = oldSong.id;
    updatedSong.createdAt = oldSong.createdAt;

    songs[index] = updatedSong;

    await writeAll(songs);

    sendJson(res, 200, {
        data: updatedSong
    });
}


async function deleteSong(req, res, id) {
    const songs = await readAll();

    const index = songs.findIndex(function(song) {
        return song.id === id;
    });

    if (index === -1) {
        sendError(res, 404, "Song not found");
        return;
    }

    songs.splice(index, 1);

    await writeAll(songs);

    sendJson(res, 204, null);
}


module.exports = {
    getInfo,
    getAllSongs,
    getSongById,
    createSong,
    updateSong,
    patchSong,
    deleteSong
};