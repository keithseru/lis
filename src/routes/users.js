import { Router } from 'express';

import { isLoggedIn, isAdmin } from '../middleware/passport';
import { getUsers, addUser, updateUser  } from '../controllers/users';
import { getUserMaps } from '../controllers/maps';

const router = new Router();

router.get('/', isLoggedIn, isAdmin, getUsers);

router.post('/', isLoggedIn, addUser);

router.post('/:user/edit', isLoggedIn, updateUser);

router.get('/:user/maps', isLoggedIn, isAdmin, getUserMaps);

module.exports = router;