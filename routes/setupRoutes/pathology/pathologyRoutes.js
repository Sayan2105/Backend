import express from 'express';
const router = express.Router();
import unitRoutes from './units.js';
import parameterRoutes from './parameters.js';
import categoryRoutes from './categories.js';
import testNameRoutes from './testName.js';

router.use('/unit', unitRoutes);
router.use('/parameter', parameterRoutes);
router.use('/category', categoryRoutes);
router.use('/testName', testNameRoutes);


export default router;