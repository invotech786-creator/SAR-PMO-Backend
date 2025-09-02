/**
 * @swagger
 * tags:
 *   name: Meetings
 *   description: Meeting management endpoints
 */

import express from 'express';
import {
    createMeeting,
    getMeetings,
    getMeetingById,
    updateMeeting,
    deleteMeeting,
    updateParticipantStatus,
    deleteMeetings,
} from '../../controllers/meetingController.js';
import { authenticate } from '../../middlewares/auth.js';
import { validateRequest } from '../../middlewares/requests/validateRequest.js';
import { validateAddMeeting, validateUpdateMeeting } from '../../middlewares/requests/meetingValidator.js';
import { captureProjectId } from '../../middlewares/projectMiddleware.js';
import { requireMeetingView, requireMeetingCreate, requireMeetingUpdate, requireMeetingDelete, requireMeetingBulkDelete } from '../../middlewares/permissionMiddleware.js';


const router = express.Router();

router.use(authenticate, captureProjectId);

/**
 * @swagger
 * /meetings:
 *   post:
 *     summary: Create a new meeting
 *     tags: [Meetings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - titleAr
 *               - purposeAr
 *               - date
 *               - startTime
 *               - endTime
 *               - organizerId
 *               - locationId
 *               - meetingAgendaAr
 *               - meetingAgendaEn
 *               - discussion_subjectsAr
 *               - discussion_subjectsEn
 *               - participants
 *             properties:
 *               titleAr:
 *                 type: string
 *                 minLength: 3
 *                 maxLength: 200
 *               titleEn:
 *                 type: string
 *                 minLength: 3
 *                 maxLength: 200
 *               purposeAr:
 *                 type: string
 *                 minLength: 3
 *                 maxLength: 500
 *               purposeEn:
 *                 type: string
 *                 minLength: 3
 *                 maxLength: 500
 *               date:
 *                 type: string
 *                 format: date
 *               startTime:
 *                 type: string
 *                 example: "09:00"
 *               endTime:
 *                 type: string
 *                 example: "10:00"
 *               organizerId:
 *                 type: string
 *                 description: MongoDB ObjectId
 *               locationId:
 *                 type: string
 *                 description: MongoDB ObjectId
 *               meetingAgendaAr:
 *                 type: array
 *                 items:
 *                   type: string
 *               meetingAgendaEn:
 *                 type: array
 *                 items:
 *                   type: string
 *               previousProcesses:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - previousProcesses
 *                     - deliver_date
 *                     - status
 *                     - company
 *                   properties:
 *                     previousProcesses:
 *                       type: string
 *                     deliver_date:
 *                       type: string
 *                       format: date
 *                     status:
 *                       type: string
 *                       enum: [pending, in_progress, late, done]
 *                     company:
 *                       type: string
 *               processes:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - process
 *                     - deliver_date
 *                     - status
 *                     - company
 *                   properties:
 *                     process:
 *                       type: string
 *                     deliver_date:
 *                       type: string
 *                       format: date
 *                     status:
 *                       type: string
 *                       enum: [pending, in_progress, late, done]
 *                     company:
 *                       type: string
 *               discussion_subjectsAr:
 *                 type: array
 *                 items:
 *                   type: string
 *               discussion_subjectsEn:
 *                 type: array
 *                 items:
 *                   type: string
 *               participants:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - user
 *                     - jobTitle
 *                   properties:
 *                     user:
 *                       type: string
 *                     jobTitle:
 *                       type: string
 *                     status:
 *                       type: string
 *                       enum: [confirmed, not_confirmed, declined]
 *               status:
 *                 type: string
 *                 enum: [scheduled, in_progress, completed, cancelled, postponed]
 *                 default: scheduled
 *               createdBy:
 *                 type: string
 *               modifiedBy:
 *                 type: string
 */
router.post('/', requireMeetingCreate, validateAddMeeting, validateRequest, createMeeting);

/**
 * @swagger
 * /meetings:
 *   get:
 *     summary: Get list of meetings
 *     tags: [Meetings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: organizerId
 *         schema:
 *           type: string
 *         description: Filter by organizer ID (MongoDB ObjectId)
 *       - in: query
 *         name: participantStatus
 *         schema:
 *           type: string
 *           enum: [confirmed, not_confirmed, declined]
 *         description: Filter by participant status
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [scheduled, in_progress, completed, cancelled, postponed]
 *         description: Filter by meeting status
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter meetings starting from this date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter meetings up to this date
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search across titles, purposes, and discussion subjects
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of records per page
 *     responses:
 *       200:
 *         description: List of meetings
 */
router.get('/', requireMeetingView, getMeetings);
/**
 * @swagger
 * /meetings/{id}:
 *   get:
 *     summary: Get meeting by ID
 *     tags: [Meetings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Meeting ID (MongoDB ObjectId)
 *     responses:
 *       200:
 *         description: Meeting details
 *       400:
 *         description: Invalid meeting ID
 *       404:
 *         description: Meeting not found
 */
router.get('/:id', requireMeetingView, getMeetingById);

/**
 * @swagger
 * /meetings/{id}:
 *   put:
 *     summary: Update a meeting by ID
 *     tags: [Meetings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Meeting ID (MongoDB ObjectId)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titleAr:
 *                 type: string
 *               titleEn:
 *                 type: string
 *               purposeAr:
 *                 type: string
 *               purposeEn:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *               startTime:
 *                 type: string
 *                 example: "13:30"
 *               endTime:
 *                 type: string
 *                 example: "15:00"
 *               organizerId:
 *                 type: string
 *               locationId:
 *                 type: string
 *               projectId:
 *                 type: string
 *               meetingAgendaAr:
 *                 type: array
 *                 items:
 *                   type: string
 *               meetingAgendaEn:
 *                 type: array
 *                 items:
 *                   type: string
 *               discussion_subjectsAr:
 *                 type: array
 *                 items:
 *                   type: string
 *               discussion_subjectsEn:
 *                 type: array
 *                 items:
 *                   type: string
 *               participants:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     user:
 *                       type: string
 *                     jobTitle:
 *                       type: string
 *                     status:
 *                       type: string
 *                       enum: [confirmed, not_confirmed, declined]
 *               status:
 *                 type: string
 *                 enum: [scheduled, in_progress, completed, cancelled, postponed]
 *               previousProcesses:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     previousProcesses:
 *                       type: string
 *                     deliver_date:
 *                       type: string
 *                       format: date
 *                     status:
 *                       type: string
 *                       enum: [pending, in_progress, late, done]
 *                     company:
 *                       type: string
 *               processes:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     process:
 *                       type: string
 *                     deliver_date:
 *                       type: string
 *                       format: date
 *                     status:
 *                       type: string
 *                       enum: [pending, in_progress, late, done]
 *                     company:
 *                       type: string
 *               createdBy:
 *                 type: string
 *               modifiedBy:
 *                 type: string
 *     responses:
 *       200:
 *         description: Meeting updated successfully
 *       400:
 *         description: Validation error or invalid input
 *       404:
 *         description: Meeting not found
 */
router.put('/:id', requireMeetingUpdate, validateUpdateMeeting, validateRequest, updateMeeting);

/**
 * @swagger
 * /meetings/{id}:
 *   delete:
 *     summary: Soft delete a meeting by ID
 *     description: Marks the meeting as deleted by setting `isDeleted` to true instead of removing it permanently.
 *     tags: [Meetings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Meeting ID (MongoDB ObjectId)
 *     responses:
 *       200:
 *         description: Meeting marked as deleted successfully
 *       400:
 *         description: Invalid meeting ID
 *       404:
 *         description: Meeting not found
 */
router.delete('/:id', requireMeetingDelete, deleteMeeting);

/**
 * @swagger
 * /meetings/{id}/participants/status:
 *   patch:
 *     summary: Update participant status in a meeting
 *     tags: [Meetings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Meeting ID (MongoDB ObjectId)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - status
 *             properties:
 *               userId:
 *                 type: string
 *                 description: Participant user ID to update status for
 *               status:
 *                 type: string
 *                 enum: [confirmed, not_confirmed, declined]
 *                 description: New status of the participant
 *     responses:
 *       200:
 *         description: Participant status updated successfully
 *       400:
 *         description: Invalid meeting ID, missing fields, or invalid status
 *       404:
 *         description: Meeting not found
 */
router.patch('/:id/participants/status', updateParticipantStatus);

/**
 * @swagger
 * /meetings/bulk/delete:
 *   delete:
 *     summary: Bulk delete Meetings
 *     tags: [Meetings]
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
 *                 description: Array of meeting IDs to delete
 *     responses:
 *       200:
 *         description: Meetings deleted successfully
 *       400:
 *         description: Invalid input
 */
router.delete('/bulk/delete', requireMeetingBulkDelete, deleteMeetings);

export default router;