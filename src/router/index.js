/**
 * Main Router
 * Combines all route modules and exports a single router
 */

import express from 'express';
import designRoutes from './design.routes.js';
import healthRoutes from './health.routes.js';

const router = express.Router();

/**
 * Mount route modules
 */
router.use('/design', designRoutes);
router.use('/', healthRoutes);

export default router;
