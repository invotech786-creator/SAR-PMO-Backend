
import express from 'express';
import { authenticate } from '../../middlewares/auth.js';
import { captureProjectId } from '../../middlewares/projectMiddleware.js';
import { dashboardReports } from '../../controllers/dashboardController.js';

const router = express.Router();

router.use(authenticate, captureProjectId);

/**
 * @swagger
 * /dashboard:
 *   get:
 *     summary: Get dashboard statistics
 *     tags:
 *       - Dashboard
 */
router.get('/', dashboardReports);

export default router;


