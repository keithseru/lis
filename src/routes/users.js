import { Router } from 'express';

import { isLoggedIn, isAdmin } from '../middleware/passport';
import { getUsers, addUser  } from '../controllers/users';
import { getUserMaps } from '../controllers/maps';

const router = new Router();

router.get('/', isLoggedIn, isAdmin, getUsers);

router.post('/', isLoggedIn, addUser);

router.get('/:user/maps', isLoggedIn, isAdmin, getUserMaps);

module.exports = router;