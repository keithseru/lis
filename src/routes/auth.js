import { Router } from 'express';
import passport from 'passport';

import User from '../models/user';
import { isNotLoggedIn } from '../middleware/passport';

const router = new Router();

router.get('/register', isNotLoggedIn, (req, res, next) => {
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

    req.flash('name', req.body.name);
    return res.redirect('/auth/success');
  });
});

router.get('/login', isNotLoggedIn, (req, res, next) => {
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

router.get('/success', (req, res, next) => {
  const name = req.flash('name');
  if(name.length === 0) return res.render('errors/404', { title : 'Not found' });
  res.render('success', { title : 'Success', name });
});

module.exports = router;
