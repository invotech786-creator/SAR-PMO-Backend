
/**
 * @swagger
 * /job-titles:
 *   get:
 *     summary: Get all job titles
 *     tags: [JobTitles]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of job titles
 *   post:
 *     summary: Create a new job title
 *     tags: [JobTitles]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nameEn:
 *                 type: string
 *               nameAr:
 *                 type: string
 *     responses:
 *       201:
 *         description: Job title created
 *       400:
 *         description: Validation error
 */
import express from 'express';
import { getAllJobTitles, addJobTitle, updateJobTitle, deleteJobTitle, deleteJobTitles, toggleJobTitlesActivity } from '../../controllers/jobTitleController.js';
import { authenticate } from '../../middlewares/auth.js';
import { validateAddJobTitle, validateUpdateJobTitle } from '../../middlewares/requests/jobTitleValidator.js';
import { validateRequest } from '../../middlewares/requests/validateRequest.js';
import { requireJobTitleView, requireJobTitleCreate, requireJobTitleUpdate, requireJobTitleDelete, requireJobTitleBulkDelete, requireJobTitleToggleActivity } from '../../middlewares/permissionMiddleware.js';


const router = express.Router();

router.use(authenticate);

router.get('/', requireJobTitleView, getAllJobTitles);

router.post('/', requireJobTitleCreate, validateAddJobTitle, validateRequest, addJobTitle);

/**
 * @swagger
 * /jobTitles/{id}:
 *   put:
 *     summary: Update a jobTitle by ID
 *     tags: [JobTitles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: JobTitle ID to update
 *         schema:
 *           type: string
 *           format: objectId
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nameEn:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 100
 *               nameAr:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 100
 *               description:
 *                 type: string
 *               isActive:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: JobTitle updated successfully
 *       400:
 *         description: Invalid input or ID format
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: JobTitle not found
 */
router.put('/:id', requireJobTitleUpdate, validateUpdateJobTitle, validateRequest, updateJobTitle);

/**
 * @swagger
 * /jobTitles/{id}:
 *   delete:
 *     summary: Soft delete a JobTitle by ID
 *     tags: [JobTitles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the JobTitle to delete
 *         schema:
 *           type: string
 *           format: objectId
 *     responses:
 *       200:
 *         description: JobTitle deleted successfully
 *       400:
 *         description: Invalid JobTitle ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: JobTitle not found
 */
router.delete('/:id', requireJobTitleDelete, deleteJobTitle);

/**
 * @swagger
 * /job-titles/bulk-delete:
 *   delete:
 *     summary: Bulk delete job titles
 *     tags: [JobTitles]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - ids
 *             properties:
 *               ids:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: Array of jobTitle IDs to delete
 *     responses:
 *       200:
 *         description: JobTitles deleted successfully
 *       400:
 *         description: Invalid input
 */
router.delete('/bulk/delete', requireJobTitleBulkDelete, deleteJobTitles);

/**
 * @swagger
 * /jobTitles/bulk/toggle-activity:
 *   put:
 *     summary: Toggle activity status for multiple jobTitles
 *     tags: [JobTitles]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - ids
 *               - status
 *             properties:
 *               ids:
 *                 type: array
 *                 description: Array of jobTitle IDs to update
 *                 items:
 *                   type: string
 *                   format: objectId
 *               status:
 *                 type: boolean
 *                 description: New activity status (true = active, false = inactive)
 *     responses:
 *       200:
 *         description: JobTitles' activity status updated successfully
 *       400:
 *         description: Invalid jobTitle IDs or status
 *       401:
 *         description: Unauthorized
 */
router.put('/bulk/toggle-activity', requireJobTitleToggleActivity, toggleJobTitlesActivity);

export default router;
