class IndexController {
    async getUser(req, res, next){

        const MP = await req.app.locals.services.user.getUser()

        const user = MP.find(u => u.isLogin === true);
        
        if (!user) {
          return res.redirect('/reg');
        }
        res.render('index', { user });
    }
}

module.exports = IndexController;