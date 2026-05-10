var express = require('express');
const { checkLoginBody } = require('../middlewares/checkLoginBody');
const { createPath } = require('../helpers');
const fs = require('fs').promises
const bcrypt = require("bcryptjs");
var router = express.Router();
const { checkBody } = require('../middlewares/checkBody');
const AuthController = require('../controller/AuthController');

const authController = new AuthController();

/* post register listing. */
router.get('/reg', function(req, res) {
  res.render('reg');
});

router.post('/register', checkBody, authController.register);

/* GET login listing. */
router.get('/login', authController.login);

router.post('/login', checkLoginBody, authController.loginMoment);

/* post logout listing. */
router.post('/logout', authController.logout);


module.exports = router;
