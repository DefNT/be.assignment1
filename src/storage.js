const fs = require("fs/promises");
const path = require("path");

const DATA_FILE = path.join(__dirname, "../data/songs.json");


async function readAll() {
    const content = await fs.readFile(DATA_FILE, "utf8");

    return JSON.parse(content);
}


async function writeAll(songs) {
    const content = JSON.stringify(songs, null, 2);

    await fs.writeFile(DATA_FILE, content, "utf8");
}


module.exports = {
    readAll,
    writeAll
};