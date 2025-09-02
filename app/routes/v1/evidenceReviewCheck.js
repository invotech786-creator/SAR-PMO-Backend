import express from 'express';
import { addCheck, deleteCheck, getChecksByEvidenceId, updateCheck } from '../../controllers/evidenceReviewCheckController.js';
import { validateAddReviewCheck, validateUpdateReviewCheck } from '../../middlewares/requests/evidenceReviewCheckValidator.js';
import { validateRequest } from '../../middlewares/requests/validateRequest.js';
import { authenticate } from '../../middlewares/auth.js';
import { captureProjectId } from '../../middlewares/projectMiddleware.js';



const router = express.Router();

router.use(authenticate, captureProjectId);

/**
 * @swagger
 * /evidence-review-checks/{evidenceId}:
 *   get:
 *     summary: Get review checks by evidence ID
 *     tags: [Evidence Review Check]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: evidenceId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the evidence
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *         description: Page number (default is 1)
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *         description: Number of items per page (default is 10)
 *     responses:
 *       200:
 *         description: Successful operation
 *       400:
 *         description: Invalid evidence ID
 *       500:
 *         description: Internal server error
 */

router.get('/:evidenceId', getChecksByEvidenceId);

/**
 * @swagger
 * /evidence-review-check:
 *   post:
 *     summary: Add a new review check
 *     tags: [Evidence Review Check]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - evidenceId
 *               - evidenceReviewId
 *               - recommendation
 *               - revision
 *             properties:
 *               evidenceId:
 *                 type: string
 *                 description: ID of the evidence
 *               evidenceReviewId:
 *                 type: string
 *                 description: ID of the related evidence review
 *               recommendationStatus:
 *                 type: number
 *                 description: Recommendation grade
 *               revision:
 *                 type: integer
 *                 description: Revision number
 *     responses:
 *       201:
 *         description: Review check added successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post('/', validateAddReviewCheck, validateRequest, addCheck);

/**
 * @swagger
 * /evidence-review-checks/{id}:
 *   put:
 *     summary: Update a review check
 *     tags: [Evidence Review Check]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the review check
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - evidenceId
 *               - evidenceReviewId
 *               - recommendation
 *               - revision
 *             properties:
 *               evidenceId:
 *                 type: string
 *                 description: ID of the evidence
 *               evidenceReviewId:
 *                 type: string
 *                 description: ID of the evidence review
 *               recommendationStatus:
 *                 type: number
 *                 description: Recommendation grade
 *               revision:
 *                 type: integer
 *                 description: Revision number
 *     responses:
 *       200:
 *         description: Review check updated successfully
 */
router.put('/:id', validateUpdateReviewCheck, validateRequest, updateCheck);

/**
 * @swagger
 * /evidence-review-checks/{id}:
 *   delete:
 *     summary: Delete a review check
 *     tags: [Evidence Review Check]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the review check
 *     responses:
 *       200:
 *         description: Review check deleted successfully
 */
router.delete('/:id', deleteCheck);

export default router;

