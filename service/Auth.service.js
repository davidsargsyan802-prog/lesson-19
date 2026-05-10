const { createPath } = require("../helpers");
const readDB = require("../helpers/readDB");
const fs = require('fs').promises;
const bcrypt = require('bcryptjs');

class AuthService {
    async register(userData, db){
        userData.id = Date.now();
        userData.isLogin = false;
        delete userData.repeat_password;

        userData.password = await bcrypt.hash(userData.password, 12);

        db.push(userData);

        await fs.writeFile(createPath('db', 'db.json'), JSON.stringify(db, null, 2))
        return true;
    }

    async loginMoment(userData, db){
        const userIndex = db.findIndex(u => u.email === userData.email);
        const user = db[userIndex];

        if (!user) return null;

        const passConf = await bcrypt.compare(
          userData.password,
          user.password
        );

        if (!passConf) return null;

        db[userIndex].isLogin = true;
        await fs.writeFile(createPath('db', 'db.json'), JSON.stringify(db, null, 2));
        return user;
    }

    async logout(db){
        const user = db.find(u => u.isLogin === true);

        if (user) {
            user.isLogin = false;
        }

        await fs.writeFile(createPath('db', 'db.json'), JSON.stringify(db, null, 2));
        return true;
    }
}

module.exports = AuthService;