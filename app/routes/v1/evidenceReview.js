import express from 'express';
import { addReview, getReviewsByEvidenceId, updateReviewBeforeStatusChange, updateReviewVersion } from '../../controllers/evidenceReviewController.js';
import { validateAddReview, validateUpdateReviewBeforeStatusChange, validateUpdateReviewVersion } from '../../middlewares/requests/evidenceReviewValidator.js';
import { validateRequest } from '../../middlewares/requests/validateRequest.js';
import { authenticate } from '../../middlewares/auth.js';
import { validateSingleFile, handleMulterError } from '../../utils/singleFileValidation.js';
import { captureProjectId } from '../../middlewares/projectMiddleware.js';
import { requireEvidenceReviewView, requireEvidenceReviewCreate, requireEvidenceReviewUpdate } from '../../middlewares/permissionMiddleware.js';

const router = express.Router();

router.use(authenticate, captureProjectId);

/**
 * @swagger
 * /evidence-reviews/{evidenceId}:
 *   get:
 *     summary: Get reviews by evidence ID
 *     description: Retrieves a paginated list of reviews for a given evidence item.
 *     tags:
 *       - Evidence Reviews
 *     parameters:
 *       - in: path
 *         name: evidenceId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the evidence to retrieve reviews for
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
 *         description: Number of reviews per page
 *     responses:
 *       200:
 *         description: Successfully retrieved the list of reviews
 *       400:
 *         description: Invalid evidence ID or bad request
 *       404:
 *         description: Evidence not found
 *       500:
 *         description: Internal server error
 */
router.get('/:evidenceId', requireEvidenceReviewView, getReviewsByEvidenceId);

/**
 * @swagger
 * /evidence-reviews:
 *   post:
 *     summary: Add a new review for an evidence
 *     description: Adds a review with optional file attachment and metadata.
 *     tags:
 *       - Evidence Reviews
 *     consumes:
 *       - multipart/form-data
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - evidenceId
 *               - responseAr
 *               - responseAttachment
 *               - evidenceReviewAttachmentTypeId
 *             properties:
 *               evidenceId:
 *                 type: string
 *                 format: uuid
 *                 description: The ID of the related evidence
 *               responseAr:
 *                 type: string
 *                 description: Arabic response text
 *               responseEn:
 *                 type: string
 *                 description: English response text (optional)
 *               evidenceReviewAttachmentTypeId:
 *                 type: string
 *                 format: uuid
 *                 description: Attachment type ID (required)
 *               responseAttachment:
 *                 type: file
 *                 format: binary
 *                 description: The attachment file (JPG, PNG, PDF, ZIP, RAR, XLS, XLSX, CSV)
 *     responses:
 *       201:
 *         description: Review created successfully
 *       400:
 *         description: Validation error or missing file
 *       404:
 *         description: Related evidence not found
 *       500:
 *         description: Internal server error
 */
router.post('/', requireEvidenceReviewCreate,
    validateSingleFile('responseAttachment', 20, true, [
        'image/jpeg',
        'image/png',
        'application/pdf',
        'application/zip',
        'application/x-rar-compressed',
        'application/octet-stream',
        'application/x-zip-compressed',
        'multipart/x-zip',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'text/csv'
    ], 'JPG, PNG, PDF, ZIP, RAR, XLS, XLSX, CSV')
    , handleMulterError, validateAddReview, validateRequest, addReview
);

/**
 * @swagger
 * /evidence-reviews/update/{id}:
 *   patch:
 *     summary: Update an evidence review before status change
 *     description: Updates the review content and optionally replaces the attachment. This is only allowed if the evidence status is less than or equal to 1.
 *     tags:
 *       - Evidence Reviews
 *     consumes:
 *       - multipart/form-data
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the evidence review to update
 *         schema:
 *           type: string
 *       - in: formData
 *         name: responseAr
 *         required: true
 *         description: Arabic response
 *         type: string
 *       - in: formData
 *         name: responseEn
 *         required: false
 *         description: English response
 *         type: string
 *       - in: formData
 *         name: responseAttachment
 *         required: false
 *         description: Attachment file (JPG, PNG, PDF, ZIP, RAR, XLS, XLSX, CSV)
 *         type: file
 *         name: evidenceReviewAttachmentTypeId:
 *         type: string
 *         format: uuid
 *         description: Attachment type ID (required)
 *       - in: formData
 *     security:
 *       - bearerAuth: []
 */
router.patch('/update/:id',
    requireEvidenceReviewUpdate,
    validateSingleFile('responseAttachment', 20, false, [
        'image/jpeg',
        'image/png',
        'application/pdf',
        'application/zip',
        'application/x-rar-compressed',
        'application/octet-stream',
        'application/x-zip-compressed',
        'multipart/x-zip',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'text/csv'
    ], 'JPG, PNG, PDF, ZIP, RAR, XLS, XLSX, CSV')
    , handleMulterError, validateUpdateReviewBeforeStatusChange, validateRequest, updateReviewBeforeStatusChange);

/**
   * @swagger
   * /evidence-reviews/update-version/{id}:
   *   patch:
   *     summary: Update evidence review with new versioned attachment
   *     description: Updates the evidence review response and adds a new versioned attachment if provided. Only allowed if the evidence status is >= 1.
   *     tags:
   *       - Evidence Reviews
   *     consumes:
   *       - multipart/form-data
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: ID of the evidence review to update
   *         schema:
   *           type: string
   *       - in: formData
   *         name: responseAr
   *         required: true
   *         description: Arabic response
   *         type: string
   *       - in: formData
   *         name: responseEn
   *         required: false
   *         description: English response
   *         type: string
   *       - in: formData
   *         name: evidenceReviewAttachmentTypeId
   *         required: false
   *         description: Attachment type ID
   *         type: string
   *       - in: formData
   *         name: responseAttachment
   *         required: true
   *         description: Optional attachment file (JPG, PNG, PDF, ZIP, RAR, XLS, XLSX, CSV)
   *         type: file
   *       name: evidenceReviewAttachmentTypeId:
   *         type: string
   *         format: uuid
   *         description: Attachment type ID (required)
   *       - in: formData
   *     security:
   *       - bearerAuth: []
   */
router.patch('/update-version/:id',
    requireEvidenceReviewUpdate,
    validateSingleFile('responseAttachment', 20, true, [
        'image/jpeg',
        'image/png',
        'application/pdf',
        'application/zip',
        'application/x-rar-compressed',
        'application/octet-stream',
        'application/x-zip-compressed',
        'multipart/x-zip',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'text/csv'
    ], 'JPG, PNG, PDF, ZIP, RAR, XLS, XLSX, CSV')
    , handleMulterError, validateUpdateReviewVersion, validateRequest, updateReviewVersion);

export default router;
