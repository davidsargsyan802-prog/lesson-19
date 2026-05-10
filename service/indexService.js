const readDB = require("../helpers/readDB");

class IndexService {
    async getUser(){
        const db = await readDB();
        const userInfo = JSON.parse(db);
        return userInfo;
    }
}

module.exports = IndexService;