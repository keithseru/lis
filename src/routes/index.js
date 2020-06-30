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

router.get('/', isLoggedIn, async (req, res) => {
    if (req.user.role == "admin") {
        const users = await User.find({role: 'client'});
        const maps = await MapData.find({}).populate('owner');
        res.render('dashboard', { title: 'Dashboard', user : req.user, users, 
        maps, error : req.flash('error')  });
    } else if (req.user.role == "client") {
        const users = await User.find({role: 'user', createdBy: req.user.id});
        const maps = await MapData.find({client: req.user.id}).populate('owner');
        res.render('dashboard', { title: 'Dashboard', user : req.user, users, 
        maps, error : req.flash('error')  });
    } else {
        const maps = await MapData.find({owner: req.user.id}).populate('owner');
        if(!maps) return res.render('maps/none', { title: 'No maps', user: req.user, 
        error : req.flash('error')  });
        res.redirect(`/maps/${maps[0]._id}`);
    }
});

router.use('/dashboard', isLoggedIn, dashboardRoutes)
router.use('/auth', authRoutes);
router.use('/users', isLoggedIn, userRoutes);
router.use('/maps', isLoggedIn, mapRoutes);

router.use((req, res, next) => {
    res.status(404).render('errors/404', { title : 'Not found' });
});

export default router;