import express from 'express';
const router = express.Router();
import unitRoutes from './units.js';
import parameterRoutes from './parameters.js';
import categoryRoutes from './categories.js';

router.use('/unit', unitRoutes);
router.use('/parameter', parameterRoutes);
router.use('/category', categoryRoutes);


export default router;