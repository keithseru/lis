import { Router } from 'express';

import { isLoggedIn, isAdmin } from '../middleware/passport';
import { getUserMaps, getMaps, getMap, addMap } from '../controllers/maps';

import User from '../models/user';
import MapData from '../models/map';

const router = new Router();

router.get('/', isLoggedIn, isAdmin, getMaps);

router.post('/', isLoggedIn, addMap);

router.get('/add', isLoggedIn, async (req, res, next) => {
    const users = await User.find({role: 'user', createdBy: req.user.id});
    res.render('maps/add', { title: 'Add Map', user: req.user, users });
});

router.get('/:map/', isLoggedIn, getMap);

router.get('/:user/maps', isLoggedIn, isAdmin, getUserMaps);

module.exports = router;