import express from 'express';
import {
    validateAddEvidence,
    validateUpdateEvidence,
    validateUpdateEvidenceStatus,
    validateGetEvidenceById,
    validateDeleteEvidence
} from '../../middlewares/requests/evidenceValidator.js';
import {
    getAllEvidences,
    getEvidenceById,
    createEvidence,
    updateEvidence,
    updateEvidenceStatus,
    deleteEvidence
} from '../../controllers/evidenceController.js';
import { authenticate } from '../../middlewares/auth.js';
import { validateRequest } from '../../middlewares/requests/validateRequest.js';
import { captureProjectId } from '../../middlewares/projectMiddleware.js';
import { requireEvidenceView, requireEvidenceCreate, requireEvidenceUpdate, requireEvidenceDelete, requireEvidenceUpdateStatus } from '../../middlewares/permissionMiddleware.js';


/**
 * @swagger
 * tags:
 *   name: Evidences
 *   description: Evidence management endpoints
 */
const router = express.Router();

router.use(authenticate, captureProjectId);


/**
 * @swagger
 * /evidences:
 *   get:
 *     summary: Get all evidences
 *     tags: [Evidences]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number for pagination (default 1)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Number of items per page (default 10)
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search term to filter by title, titleEn, refNo, description, or descriptionEn
 *       - in: query
 *         name: categoryId
 *         schema:
 *           type: string
 *         description: Filter by category ID
 *       - in: query
 *         name: status
 *         schema:
 *           type: integer
 *         description: Filter by status
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *         description: Field to sort by (default createdAt)
 *       - in: query
 *         name: sortOrder
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *         description: Sort order, ascending or descending (default desc)
 *     responses:
 *       200:
 *         description: List of evidences
 */
router.get('/', requireEvidenceView, getAllEvidences);


/**
 * @swagger
 * /evidences/{id}:
 *   get:
 *     summary: Get an evidence by ID
 *     tags: [Evidences]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the evidence
 *     responses:
 *       200:
 *         description: Evidence details retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   description: Evidence object with populated relations
 *                   # You can optionally define the schema of the evidence here
 *       404:
 *         description: Evidence not found
 *       400:
 *         description: Invalid evidence ID
 */
router.get('/:id', requireEvidenceView, validateGetEvidenceById, validateRequest, getEvidenceById);

/**
 * @swagger
 * /evidences:
 *   post:
 *     summary: Create a new evidence
 *     tags: [Evidences]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titleAr:
 *                 type: string
 *                 description: Title of the evidence
 *               titleEn:
 *                 type: string
 *                 description: English title of the evidence (optional)
 *               parentId:
 *                 type: string
 *                 description: ID of the category this evidence belongs to
 *               refNo:
 *                 type: string
 *                 description: Reference number (unique) (optional) if not provided will be auto generated
 *               percentage:
 *                 type: number
 *                 format: float
 *                 description: Percentage value between 0 and 100 (optional)
 *               status:
 *                 type: integer
 *                 description: Status code (0-6) 0 Pending, 1 Open, 2 Approved, 3 Approved with comments, 4 Revise and resubmit, 5 Rejected, 6 For information
 *             required:
 *               - title
 *               - categoryId
 *     responses:
 *       201:
 *         description: Evidence created successfully
 *       400:
 *         description: Validation error
 */

router.post('/', requireEvidenceCreate, validateAddEvidence, validateRequest, createEvidence);

/**
 * @swagger
 * /evidences/{id}:
 *   put:
 *     summary: Update an evidence
 *     tags: [Evidences]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the evidence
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
 *               percentage:
 *                 type: number
 *               status:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Evidence updated successfully
 *       400:
 *         description: Validation error
 */
router.put('/:id', requireEvidenceUpdate, validateUpdateEvidence, validateRequest, updateEvidence);

/**
 * @swagger
 * /evidences/{id}/status:
 *   patch:
 *     summary: Update the status of an evidence (This is done by admin who responsible for that)
 *     tags: [Evidences]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the evidence
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: integer
 *                 description: Status code (0-6)
 *                 example: 2
 *     responses:
 *       200:
 *         description: Evidence status updated successfully
 *       400:
 *         description: Validation error
 */
router.patch('/:id/status', requireEvidenceUpdateStatus, validateUpdateEvidenceStatus, validateRequest, updateEvidenceStatus);

/**
 * @swagger
 * /evidences/{id}:
 *   delete:
 *     summary: Soft delete an evidence by ID
 *     tags: [Evidences]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the evidence to delete
 *     responses:
 *       200:
 *         description: Evidence deleted successfully
 *       404:
 *         description: Evidence not found
 *       500:
 *         description: Internal server error
 */
router.delete('/:id', requireEvidenceDelete, validateDeleteEvidence, validateRequest, deleteEvidence);


export default router;

