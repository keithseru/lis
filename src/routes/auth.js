import { Router } from 'express';
import passport from 'passport';

import User from '../models/user';
import { isNotLoggedIn } from '../middleware/passport';

const router = new Router();

router.get('/register', (req, res, next) => {
  res.render('register', { title : 'Register', error : req.flash('error') });
});

router.post('/register', (req, res, next) => {

  User.register(new User({
    name : req.body.name,
    phone : req.body.phone,
    email : req.body.email }), req.body.password, function(err, account) {
    if (err) {
      req.flash('error', err.message);
      return res.redirect('/auth/register')
    }

    passport.authenticate('local')(req, res, function () {
      return res.redirect('/');
    });
  });
});

router.get('/login', (req, res, next) => {
  res.render('login', { title : 'Login', user : req.user, error : req.flash('error')});
});

router.post('/login', passport.authenticate('local', { failureRedirect: '/auth/login', failureFlash: true }), (req, res, next) => {
  req.session.save((err) => {
    if (err) {
        return next(err);
    }
    res.redirect('/');
  });
});

router.get('/logout', (req, res) => {
  req.logout();
  req.session.save((err) => {
      if (err) {
          return next(err);
      }
      res.redirect('/');
  });
});

module.exports = router;
