import express from 'express';

import authRoutes from './auth';
import authCheckMiddleware from '../middleware/authCheck';
import { mapKey } from '../config'

const router = express.Router();

router.get('/', (req, res) => {
    res.render('home', { title: 'Home', mapKey })
});

router.use('/api', authCheckMiddleware);
router.use('/auth', authRoutes);

router.use((req, res, next) => {
    res.status(404).render('errors/404', {title: 'Not found'});
});

export default router;