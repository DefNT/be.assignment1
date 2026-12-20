function validateSong(song, partial = false) {
    const errors = [];

    if (song.title === undefined) {
        if (!partial) {
            errors.push("Title is required");
        }
    } else if (typeof song.title !== "string") {
        errors.push("Title must be a string");
    }

    if (song.artist === undefined) {
        if (!partial) {
            errors.push("Artist is required");
        }
    } else if (typeof song.artist !== "string") {
        errors.push("Artist must be a string");
    }

    if (song.genre === undefined) {
        if (!partial) {
            errors.push("Genre is required");
        }
    } else if (typeof song.genre !== "string") {
        errors.push("Genre must be a string");
    }

    if (song.durationSec === undefined) {
        if (!partial) {
            errors.push("Duration is required");
        }
    } else if (
        !Number.isInteger(song.durationSec) ||
        song.durationSec <= 0
    ) {
        errors.push("Duration must be a positive integer");
    }

    return errors;
}


module.exports = {
    validateSong
};