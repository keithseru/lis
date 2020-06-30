import { Router } from 'express';
import passport from 'passport';

import { isNotLoggedIn } from '../middleware/passport';
import { registerUser, createPasswordResetToken, checkPasswordResetToken, resetPassword  } from '../controllers/auth'

const router = new Router();

router.get('/register', isNotLoggedIn, (req, res, next) => {
  res.render('register', { title : 'Register', error : req.flash('error') });
});

router.post('/register', registerUser);

router.get('/login', isNotLoggedIn, (req, res, next) => {
  res.render('login', { title : 'Login', user : req.user, error : req.flash('error')});
});

router.post('/login', 
passport.authenticate('local',{ failureRedirect: '/auth/login',failureFlash: true }), 
(req, res, next) => {
  req.session.save((err) => {
    if (err) {
        return next(err);
    }
    
    if(req.query.r) return res.redirect(req.query.r);
    
    return res.redirect('/dashboard');
  });
});

router.get('/logout', (req, res) => {
  req.logout();
  req.session.save((err) => {
      if (err) {
          return next(err);
      }
      res.redirect('/dashboard');
  });
});

router.get('/success', isNotLoggedIn, (req, res, next) => {
  const name = req.flash('name');
  if(name.length === 0) return res.render('errors/404', { title : 'Not found' });
  res.render('success', { title : 'Success', name });
});


router.get('/recover', isNotLoggedIn, (req, res, next) => {
  res.render('recover', {
    title : 'Forgot password',
    success : req.flash('success'),
    error : req.flash('error')
  });
});

router.post('/recover', createPasswordResetToken);

router.get('/reset/:token', isNotLoggedIn, checkPasswordResetToken);

router.post('/reset/:token', isNotLoggedIn, resetPassword);

module.exports = router;
