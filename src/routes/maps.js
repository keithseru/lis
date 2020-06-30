import { Router } from 'express';

import { isLoggedIn, isAdmin } from '../middleware/passport';
import { canAcessMap } from '../middleware/maps';
import { getUserMaps, getMaps, getMap, addMap, editMap, deleteMap } from '../controllers/maps';

import User from '../models/user';

const router = new Router();

router.get('/', isLoggedIn, isAdmin, getMaps);

router.get('/add', isLoggedIn, async (req, res, next) => {
    const users = await User.find({role: 'user', createdBy: req.user.id});
    res.render('maps/add', { title: 'Add Map', user: req.user, users });
});

router.post('/add', isLoggedIn, addMap);

router.get('/:map', isLoggedIn, canAcessMap, getMap);

router.get('/:user/maps', isLoggedIn, isAdmin, getUserMaps);

router.get('/:map/edit', isLoggedIn, canAcessMap, editMap);

router.post('/:map/edit', isLoggedIn, canAcessMap, editMap);

router.post('/:map/delete', isLoggedIn, canAcessMap, deleteMap);

module.exports = router;