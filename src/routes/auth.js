import { Router } from 'express';
import passport from 'passport';

import { validateSignInForm, validateSignUpForm } from '../middleware/validations'

const router = new Router();

router.get('/register', (req, res, next) => {
  res.render('register', { title: 'Register' });
});

router.post('/register', (req, res, next) => {
  const validationErrors = validateSignUpForm(req.body);

  if (Object.keys(validationErrors).length > 0) {
    return res.json({ errors: validationErrors });
  }

  return passport.authenticate('local-signup', (err) => {
    if (err) {
      const { field, code } = err.name === 'MongoError' && err.code === 11000
          ? { field: 'email', code: 'DUPLICATED_EMAIL' }
          : { field: '', code: 'FORM_SUBMISSION_FAILED' };

      return res.json({
        errors: { [field]: { code } }
      });
    }

    return res.json({});
  })(req, res, next);
});

router.get('/login', (req, res, next) => {
  res.render('login', { title: 'Login' });
});

router.post('/login', (req, res, next) => {
  const validationErrors = validateSignInForm(req.body);

  if (Object.keys(validationErrors).length > 0) {
    return res.json({ errors: validationErrors });
  }

  return passport.authenticate('local-login', (error, token, user) => {
    if (error !== null) {
      return res.json({
        errors: {
          [error.code === 'INCORRECT_CREDENTIALS' ? 'password' : '']: error
        }
      });
    }

    return res.json({
      payload: {
        token,
        user,
      },
    });
  })(req, res, next);
});

module.exports = router;
