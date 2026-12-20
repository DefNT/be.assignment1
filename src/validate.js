
const allowedFields = [
    "title",
    "artist",
    "genre",
    "durationSec"
];

function validateSong(song, partial = false) {
    const errors = [];
    const data = {};

    for (const field of allowedFields) {
        if (song[field] !== undefined) {
            data[field] = song[field];
        }
    }

    if (partial && Object.keys(data).length === 0) {
        errors.push("at least one valid field is required");
    }

    if (!partial || song.title !== undefined) {
        if (song.title === undefined) {
            errors.push("title is required");
        } else if (typeof song.title !== "string") {
            errors.push("title must be a string");
        }
    }

    if (!partial || song.artist !== undefined) {
        if (song.artist === undefined) {
            errors.push("artist is required");
        } else if (typeof song.artist !== "string") {
            errors.push("artist must be a string");
        }
    }

    if (!partial || song.genre !== undefined) {
        if (song.genre === undefined) {
            errors.push("genre is required");
        } else if (typeof song.genre !== "string") {
            errors.push("genre must be a string");
        }
    }

    if (!partial || song.durationSec !== undefined) {
        if (song.durationSec === undefined) {
            errors.push("durationSec is required");
        } else if (
            !Number.isInteger(song.durationSec) ||
            song.durationSec <= 0
        ) {
            errors.push("durationSec must be a positive integer");
        }
    }

    return {
        errors,
        data
    };
}

module.exports = {
    validateSong
};
