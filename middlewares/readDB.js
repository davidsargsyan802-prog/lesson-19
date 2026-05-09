const { createPath } = require('../helpers');
const fs = require('fs').promises;

const readDb = async (req, res, next) => {
    try {
        const db = JSON.parse(await fs.readFile(createPath('db', 'db.json'), 'utf-8'));
        res.locals.db = db;
        next();
    } catch (error) {
        res.json(error);
    }
}

module.exports.readDb = readDb;