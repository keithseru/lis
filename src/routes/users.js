import { Router } from 'express';

import { isLoggedIn, isAdmin } from '../middleware/passport';
import { getUsers, getUser, addUser, updateUser, deleteUser  } from '../controllers/users';
import { getUserMaps } from '../controllers/maps';

const router = new Router();

router.get('/', isAdmin, getUsers);

router.post('/', addUser);

router.get('/:user', getUser);

router.post('/:user/edit', updateUser);

router.post('/:user/delete', deleteUser);

router.get('/:user/maps', isAdmin, getUserMaps);

module.exports = router;