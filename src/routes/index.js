import express from 'express';
import passport from 'passport';

import authRoutes from './auth';
import userRoutes from './users';
import { isLoggedIn } from '../middleware/passport';
import config from '../config';

const router = express.Router();

router.get('/', isLoggedIn, (req, res) => {
    res.render('home', { title: 'Home', user : req.user, mapKey: config.mapKey })
});

router.use('/auth', authRoutes);

router.use('/users', userRoutes);

router.use((req, res, next) => {
    res.status(404).render('errors/404', { title : 'Not found' });
});

export default router;