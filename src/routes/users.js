import { Router } from 'express';

import { isLoggedIn, isAdmin } from '../middleware/passport';
import { getUsers  } from '../controllers/users';
import { getUserMaps } from '../controllers/maps';

const router = new Router();

router.get('/', isLoggedIn, isAdmin, getUsers);

router.get('/:user/maps', isLoggedIn, isAdmin, getUserMaps);

module.exports = router;