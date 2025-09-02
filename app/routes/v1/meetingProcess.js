/**
 * @swagger
 * tags:
 *   name: MeetingProcesses
 *   description: Meeting process management endpoints
 */

/**
 * @swagger
 * /meeting-processes:
 *   get:
 *     summary: Get all meeting processes
 *     tags: [MeetingProcesses]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of meeting processes
 *   post:
 *     summary: Create a new meeting process
 *     tags: [MeetingProcesses]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Meeting process created
 *       400:
 *         description: Validation error
 */

/**
 * @swagger
 * /meeting-processes/{id}:
 *   get:
 *     summary: Get meeting process by ID
 *     tags: [MeetingProcesses]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Meeting process ID
 *     responses:
 *       200:
 *         description: Meeting process data
 *       404:
 *         description: Meeting process not found
 */
import express from 'express';
import { getAllMeetingProcesses, getMeetingProcessById, addMeetingProcess } from '../../controllers/meetingProcessController.js';
import { authenticate } from '../../middlewares/auth.js';
import { validateRequest } from '../../middlewares/requests/validateRequest.js';
import { validateAddMeetingProcess } from '../../middlewares/requests/meetingProcessValidator.js';
import { captureProjectId } from '../../middlewares/projectMiddleware.js';

const router = express.Router();

router.use(authenticate, captureProjectId);

router.get('/', getAllMeetingProcesses);
router.get('/:id', getMeetingProcessById);
router.post('/', validateAddMeetingProcess, validateRequest, addMeetingProcess);

export default router;
