const { createPath } = require("./createPath");
const fs = require('fs').promises;

const readDB = async () => {
    const db = await fs.readFile(createPath('db', 'db.json'));
    return db;
}

module.exports = readDB;