const fs = require('fs').promises;
const path = require('path');
const readDB = require('../helpers/readDB');

class AuthController {
    async register(req, res, next){
        try {
        const { auth, user: userService } = req.app.locals.services;
        const { validBody } = res.locals;
        
        const db = await userService.getUser();

        await auth.register(validBody, db);
        
        return res.redirect('/login');
      } catch(err) {
        console.error(err);
        res.status(400).set({
          'content-type' : 'application/json',
          'Cache-Control' : 'no-store'
        }).json({ message : "error : user is not created." })
      }
    }

  login(req, res, next) {
    try {
      res.render('login');
    } catch (error) {
      res.status(400).set({
        'content-type' : 'application/json'
      }).json({message : `login page render error: error code for stat: ${error}`})
    }
  }

  async loginMoment(req, res) {
    try {
      const { validBody } = res.locals;
      const { auth, user: userService } = req.app.locals.services;

      const db = await userService.getUser();

      const user = await auth.loginMoment(validBody, db);

      if (!user) {
        return res.status(401).set({
          'content-type' : 'application/json',
          'Cache-Control' : 'no-store'
        }).send('invalid email or password.')
      }

      return res.redirect(`/?email=${user.email}`);
    } catch (error) {
      console.error(error);
      res.status(400).set({
        'content-type' : 'application/json',
        'Cache-Control' : 'no-store'
      }).json({ message : "internal sserver error." })
    }
  }

  async logout(req, res, next) {
    try {
        const { auth, user: userService } = req.app.locals.services;
      
        const db = await userService.getUser();

        await auth.logout(db);

          return res.redirect('/reg');
        } catch(err) {
          console.error(err);
          res.status(400).set({
            'content-type' : 'application/json',
            'Cache-Control' : 'no-store'
          }).json({ message : "error : exit error." })
        }
  }
}

module.exports = AuthController;