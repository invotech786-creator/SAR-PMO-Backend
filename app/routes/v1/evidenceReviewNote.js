import express from 'express';
import { addNote, addUpdateBulkNotes, deleteNote, getNotesByEvidenceId, updateNote } from '../../controllers/evidenceReviewNoteController.js';
import { validateAddReviewNote, validateAddUpdateBulkNotes, validateUpdateReviewNote } from '../../middlewares/requests/evidenceReviewNoteValidator.js';
import { validateRequest } from '../../middlewares/requests/validateRequest.js';
import { authenticate } from '../../middlewares/auth.js';
import { captureProjectId } from '../../middlewares/projectMiddleware.js';



const router = express.Router();

router.use(authenticate, captureProjectId);

/**
 * @swagger
 * /evidence-review-notes/{evidenceId}:
 *   get:
 *     summary: Get notes by evidence ID with pagination
 *     tags: [Evidence Review Notes]
 *     parameters:
 *       - in: path
 *         name: evidenceId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the evidence
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number for pagination (default 1)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Number of notes per page (default 10)
 *     responses:
 *       200:
 *         description: Successful operation returning paginated notes
 *       400:
 *         description: Invalid evidence ID or query parameters
 *       500:
 *         description: Internal server error
 */
router.get('/:evidenceId', getNotesByEvidenceId);

/**
 * @swagger
 * /evidence-review-notes:
 *   post:
 *     summary: Add a new note with optional attachment
 *     tags: [Evidence Review Notes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - evidenceId
 *               - evidenceReviewId
 *               - refNo
 *               - pageNo
 *               - contentAr
 *               - status
 *               - revision
 *             properties:
 *               evidenceId:
 *                 type: string
 *                 description: MongoDB ObjectId of the evidence (must exist)
 *               evidenceReviewId:
 *                 type: string
 *                 description: MongoDB ObjectId of the evidence review (must exist)
 *               refNo:
 *                 type: string
 *                 description: Reference number
 *               pageNo:
 *                 type: string
 *                 description: Page number
 *               contentAr:
 *                 type: string
 *                 description: Note content
 *               contentEn:
 *                 type: string
 *                 description: Note content in English (optional)
 *               status:
 *                 type: string
 *                 enum: [close, open]
 *                 description: Status of the note
 *               revision:
 *                 type: integer
 *                 description: Revision number
 *     responses:
 *       201:
 *         description: Note created successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */

router.post('/', validateAddReviewNote, validateRequest, addNote);



router.post('/bulk', validateAddUpdateBulkNotes, validateRequest, addUpdateBulkNotes);

/**
 * @swagger
 * /evidence-review-notes/{id}:
 *   put:
 *     summary: Update a note by ID with optional attachment
 *     tags: [Evidence Review Notes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the note to update
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - evidenceId
 *               - evidenceReviewId
 *               - refNo
 *               - pageNo
 *               - contentAr
 *               - status
 *               - revision
 *             properties:
 *               evidenceId:
 *                 type: string
 *                 description: MongoDB ObjectId of the evidence (must exist)
 *               evidenceReviewId:
 *                 type: string
 *                 description: MongoDB ObjectId of the evidence review (must exist)
 *               refNo:
 *                 type: string
 *                 description: Reference number
 *               pageNo:
 *                 type: string
 *                 description: Page number
 *               contentAr:
 *                 type: string
 *                 description: Note content
 *               contentEn:
 *                 type: string
 *                 description: Note content in English (optional)
 *               status:
 *                 type: string
 *                 enum: [close, open]
 *                 description: Status of the note
 *               revision:
 *                 type: integer
 *                 description: Revision number
 *               response:
 *                 type: string
 *                 description: Optional response string
 *     responses:
 *       200:
 *         description: Note updated successfully
 *       400:
 *         description: Validation error or invalid note ID
 *       404:
 *         description: Note not found
 *       500:
 *         description: Internal server error
 */
router.put('/:id', validateUpdateReviewNote, validateRequest, updateNote);

/**
 * @swagger
 * /evidence-review-notes/{id}:
 *   delete:
 *     summary: Delete a note by ID (soft delete)
 *     tags: [Evidence Review Notes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the note to delete
 *     responses:
 *       200:
 *         description: Note deleted successfully (soft delete)
 *       400:
 *         description: Invalid note ID
 *       404:
 *         description: Note not found
 *       500:
 *         description: Internal server error
 */
router.delete('/:id', deleteNote);

export default router;


