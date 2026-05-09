var express = require('express');
var router = express.Router();
const { readDb } = require('../middlewares/readDB');
const { createPath } = require('../helpers');
const fs = require('fs').promises;

/* post logout listing. */
router.post('/logout', readDb, async (req, res) => {
  try {
        const { db } = res.locals;
        
        const user = db.find(u => u.isLogin === true);

        if (user) {
          user.isLogin = false;
        }
        
        await fs.writeFile(createPath('db', 'db.json'), JSON.stringify(db, null, 2))
        
        return res.redirect('/reg');
      } catch(err) {
        console.error(err);
        res.status(400).set({
          'content-type' : 'application/json',
          'Cache-Control' : 'no-store'
        }).json({ message : "error : exit error." })
      }
})

module.exports = router;
