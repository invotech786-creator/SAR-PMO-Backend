import express from 'express';
import { authenticate } from '../../../middlewares/auth.js';
import { captureProjectId } from '../../../middlewares/projectMiddleware.js';
import { requireReportView, requireReportViewBasicInfo, requireReportViewProjectStatus, requireReportViewFinancial } from '../../../middlewares/permissionMiddleware.js';
import { financialReport, getMainInformation, projectStatusReport } from '../../../controllers/reportController.js';

const router = express.Router();

router.use(authenticate, captureProjectId);

/**
 * @swagger
 * /reports:
 *   get:
 *     summary: Get main project information
 *     description: Retrieves the main project information based on the project ID from the request.
 *     tags:
 *       - Reports
 */
router.get('/', requireReportView, getMainInformation);

/**
 * @swagger
 * /reports/project-status-report:
 *   get:
 *     summary: Get the latest project status report
 *     description: Retrieves the most recent project status report's tasks for the current project.
 *     tags:
 *       - Reports
 */
router.get('/project-status-report', requireReportViewProjectStatus, projectStatusReport);


router.get('/financial-report', requireReportViewFinancial, financialReport);

export default router;
