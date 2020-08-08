import express from 'express';
import passport from 'passport';

import User from '../models/user';
import MapData from '../models/map';
import dashboardRoutes from './dashboard';
import authRoutes from './auth';
import userRoutes from './users';
import mapRoutes from './maps';
import { isLoggedIn } from '../middleware/passport';

const router = express.Router();

router.get('/', async (req, res, next) => {
    res.render('index', { title: 'Home', home: true, user: req.user });
});

router.use('/dashboard', isLoggedIn, dashboardRoutes)
router.use('/auth', authRoutes);
router.use('/users', isLoggedIn, userRoutes);
router.use('/maps', isLoggedIn, mapRoutes);

router.use((req, res, next) => {
    res.status(404).render('errors/404', { title : 'Not found' });
});

export default router;