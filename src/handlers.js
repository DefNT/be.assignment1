const crypto = require("crypto");

const { readAll, writeAll } = require("./storage");
const { validateSong } = require("./validate");
const { sendJson, sendError, parseBody } = require("./utils");

async function getAllSongs(req, res, url) {
    let songs = await readAll();

    const artist = url.searchParams.get("artist");

    if (artist) {
        songs = songs.filter(song =>
            song.artist.toLowerCase() === artist.toLowerCase()
        );
    }

    sendJson(res, 200, songs);
}

async function getSongById(req, res, id) {
    const songs = await readAll();
    const song = songs.find(item => item.id === id);

    if (!song) {
        sendError(res, 404, "Song not found");
        return;
    }

    sendJson(res, 200, song);
}

async function createSong(req, res) {
    const body = await parseBody(req);
    const validation = validateSong(body);

    if (validation.errors.length > 0) {
        sendError(res, 400, "Validation failed", validation.errors);
        return;
    }

    const songs = await readAll();
    const now = new Date().toISOString();

    const newSong = {
        id: crypto.randomUUID(),
        ...validation.data,
        createdAt: now,
        updatedAt: now
    };

    songs.push(newSong);
    await writeAll(songs);

    sendJson(res, 201, newSong, {
        Location: "/api/songs/" + newSong.id
    });
}

async function replaceSong(req, res, id) {
    const body = await parseBody(req);
    const validation = validateSong(body);

    if (validation.errors.length > 0) {
        sendError(res, 400, "Validation failed", validation.errors);
        return;
    }

    const songs = await readAll();
    const index = songs.findIndex(song => song.id === id);

    if (index === -1) {
        sendError(res, 404, "Song not found");
        return;
    }

    const oldSong = songs[index];

    const updatedSong = {
        id: oldSong.id,
        ...validation.data,
        createdAt: oldSong.createdAt,
        updatedAt: new Date().toISOString()
    };

    songs[index] = updatedSong;
    await writeAll(songs);

    sendJson(res, 200, updatedSong);
}

async function updateSong(req, res, id) {
    const body = await parseBody(req);
    const validation = validateSong(body, true);

    if (validation.errors.length > 0) {
        sendError(res, 400, "Validation failed", validation.errors);
        return;
    }

    const songs = await readAll();
    const index = songs.findIndex(song => song.id === id);

    if (index === -1) {
        sendError(res, 404, "Song not found");
        return;
    }

    const oldSong = songs[index];

    const updatedSong = {
        ...oldSong,
        ...validation.data,
        updatedAt: new Date().toISOString()
    };

    songs[index] = updatedSong;
    await writeAll(songs);

    sendJson(res, 200, updatedSong);
}

async function deleteSong(req, res, id) {
    const songs = await readAll();
    const index = songs.findIndex(song => song.id === id);

    if (index === -1) {
        sendError(res, 404, "Song not found");
        return;
    }

    songs.splice(index, 1);
    await writeAll(songs);

    sendJson(res, 204, null);
}

module.exports = {
    getAllSongs,
    getSongById,
    createSong,
    replaceSong,
    updateSong,
    deleteSong
};
