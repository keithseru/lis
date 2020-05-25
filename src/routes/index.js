import express from 'express';
import passport from 'passport';

import authRoutes from './auth';
import config from '../config';

const router = express.Router();

router.get('/', passport.authenticate('local', { failureRedirect: '/auth/login' }), (req, res) => {
    res.render('home', { title: 'Home', user : req.user, mapKey: config.mapKey })
});

router.use('/auth', authRoutes);

router.use((req, res, next) => {
    res.status(404).render('errors/404', {title: 'Not found'});
});

export default router;