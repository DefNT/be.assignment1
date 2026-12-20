
const fs = require("fs/promises");
const path = require("path");

const DATA_DIR = path.join(__dirname, "..", "data");
const DATA_FILE = path.join(DATA_DIR, "songs.json");

async function readAll() {
    try {
        const content = await fs.readFile(DATA_FILE, "utf8");
        return JSON.parse(content);
    } catch (error) {
        if (error.code === "ENOENT") {
            await fs.mkdir(DATA_DIR, { recursive: true });
            await fs.writeFile(DATA_FILE, "[]", "utf8");
            return [];
        }

        throw error;
    }
}

async function writeAll(songs) {
    await fs.mkdir(DATA_DIR, { recursive: true });

    await fs.writeFile(
        DATA_FILE,
        JSON.stringify(songs, null, 2),
        "utf8"
    );
}

module.exports = {
    readAll,
    writeAll
};
