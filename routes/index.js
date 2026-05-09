var express = require('express');
var router = express.Router();
const { readDb } = require('../middlewares/readDB');

/* GET home page. */
router.get('/', readDb, function(req, res) {
  const { db } = res.locals;
  
  const user = db.find(u => u.isLogin === true);

  if (!user) {
    return res.redirect('/reg');
  }
  res.render('index', { user }); 
});


module.exports = router;
