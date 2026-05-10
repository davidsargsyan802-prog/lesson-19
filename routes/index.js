var express = require('express');
var router = express.Router();
const IndexController = require('../controller/indexConroller');

const indexController = new IndexController();

/* GET home page. */
router.get('/', indexController.getUser);


module.exports = router;
