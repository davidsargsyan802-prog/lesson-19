var express = require('express');
const { checkLoginBody } = require('../middlewares/checkLoginBody');
const { readDb } = require('../middlewares/readDB');
const { createPath } = require('../helpers');
const fs = require('fs').promises
const bcrypt = require("bcryptjs");
var router = express.Router();

/* GET login listing. */
router.get('/login', function(req, res) {
  res.render('login');
});

router.post('/login', checkLoginBody, readDb, async (req, res) => {
    try {
      const { validBody, db } = res.locals;
      const userIndex = db.findIndex(u => u.email === validBody.email);
      const user = db[userIndex];

      if (!user) {
        return res.status(401).set({
          'content-type' : 'application/json',
          'Cache-Control' : 'no-store'
        }).send('invalid email or password.')
      }

      const passConf = await bcrypt.compare(
        validBody.password,
        user.password
      );

      if (!passConf) {
        return res.status(401).json(({ error : "incorrect email or password." }))
      }

      db[userIndex].isLogin = true;
      await fs.writeFile(createPath('db', 'db.json'), JSON.stringify(db, null, 2));

      return res.redirect(`/?email=${user.email}`);
    } catch (error) {
      console.error(error);
      res.status(400).set({
        'content-type' : 'application/json',
        'Cache-Control' : 'no-store'
      })
    }
})

module.exports = router;
