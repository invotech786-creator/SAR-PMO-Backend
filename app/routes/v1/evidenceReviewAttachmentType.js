import express from 'express';
import { getAllAttachmentTypes, addAttachmentType } from '../../controllers/evidenceReviewAttachmentTypeController.js';
import { authenticate } from '../../middlewares/auth.js';
import { validateAddAttachmentType } from '../../middlewares/requests/attachmentTypeValidator.js';
import { validateRequest } from '../../middlewares/requests/validateRequest.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Evidence Review Attachment Types
 *   description: Evidence review attachment type management endpoints
 */

router.use(authenticate);

/**
 * @swagger
 * /evidence-review-attachment-types:
 *   get:
 *     summary: Get all attachment types
 *     tags: [Evidence Review Attachment Types]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of attachment types
 */
router.get('/', getAllAttachmentTypes);

/**
 * @swagger
 * /evidence-review-attachment-types:
 *   post:
 *     summary: Create a new attachment type
 *     tags: [Evidence Review Attachment Types]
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
 *                 minLength: 2
 *                 maxLength: 100
 *               nameAr:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 100
 *     responses:
 *       201:
 *         description: Attachment type created
 *       400:
 *         description: Validation error
 */
router.post('/', validateAddAttachmentType, validateRequest, addAttachmentType);

export default router;
