import express from 'express';
import { addCategory, deleteEvidenceCategory, getAllCategories, getCategoriesAndSubCategories, updateCategory } from '../../controllers/evidenceCategoryController.js';
import { validateAddEvidenceCategory, validateDeleteEvidenceCategory, validateUpdateEvidenceCategory } from '../../middlewares/requests/evidenceCategoryValidator.js';
import { validateRequest } from '../../middlewares/requests/validateRequest.js';
import { authenticate } from '../../middlewares/auth.js';
import { captureProjectId } from '../../middlewares/projectMiddleware.js';
import { 
  requireReviewView, 
  requireReviewCreate, 
  requireReviewUpdate, 
  requireReviewDelete,
  requireReviewCreateEvidence,
  requireReviewUpdateEvidence,
  requireReviewDeleteEvidence
} from '../../middlewares/permissionMiddleware.js';


const router = express.Router();

router.use(authenticate, captureProjectId);
/**
 * @swagger
 * /evidence-categories:
 *   get:
 *     summary: Get all evidence categories
 *     tags: [Evidence Category]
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
 *         description: Search term to filter by titleAr, titleEn, or refNo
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
 *         description: List of evidence categories
 */
router.get('/', requireReviewView, getAllCategories);


/**
 * @swagger
 * /evidence-categories/add-category:
 *   post:
 *     summary: Add a new evidence category
 *     tags: [Evidence Category]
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
 *                 description: The category title in the default language
 *               titleEn:
 *                 type: string
 *                 description: The category title in English (optional)
 *               refNo:
 *                 type: string
 *                 description: Reference number, must be unique
 *               parentId:
 *                 type: string
 *                 description: ID of the category (parent) this evidence category belongs to
 *               isCategory:
 *                 type: bool
 *                 description: define if we want to add a category or an evidence
 *             required:
 *               - titleAr
 *               - isCategory
 * 
 *     responses:
 *       201:
 *         description: Evidence category created
 *       400:
 *         description: Validation error
 */
router.post('/add-category', requireReviewCreate, validateAddEvidenceCategory, validateRequest, addCategory);


/**
 * @swagger
 * /evidence-categories/update-category/{id}:
 *   put:
 *     summary: Update an existing evidence category or evidence
 *     tags: [Evidence Category]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the category or evidence to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titleAr:
 *                 type: string
 *                 description: The category/evidence title in the default language
 *               titleEn:
 *                 type: string
 *                 description: The category/evidence title in English (optional)
 *               refNo:
 *                 type: string
 *                 description: Reference number, must be unique
 *               parentId:
 *                 type: string
 *                 description: ID of the parent category (for evidence or subcategories)
 *               isCategory:
 *                 type: boolean
 *                 description: define if we want to update a category or an evidence
 *               descriptionAr:
 *                 type: string
 *                 description: Evidence description in Arabic (for evidence only)
 *               descriptionEn:
 *                 type: string
 *                 description: Evidence description in English (for evidence only)
 *               percentage:
 *                 type: number
 *                 description: Evidence percentage (for evidence only)
 *             required:
 *               - titleAr
 *               - isCategory
 * 
 *     responses:
 *       200:
 *         description: Evidence category/evidence updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Category/evidence not found
 */
router.put('/update-category/:id', requireReviewUpdate, validateUpdateEvidenceCategory, validateRequest, updateCategory);

/**
 * @swagger
 * /evidence-categories/categories-subcategories:
 *   get:
 *     summary: Get all categories and their subcategories for a project
 *     tags: [Evidence Category]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Hierarchical list of categories and their subcategories
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 */
router.get('/categories-subcategories', requireReviewView, getCategoriesAndSubCategories);


/**
 * @swagger
 * /evidence-categories/{id}:
 *   delete:
 *     summary: Soft delete an evidence category by ID
 *     tags: [Evidence Category]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the evidence category to delete
 *     responses:
 *       200:
 *         description: Evidence category deleted successfully
 *       404:
 *         description: Evidence not found
 *       500:
 *         description: Internal server error
 */
router.delete('/:id', requireReviewDelete, validateDeleteEvidenceCategory, validateRequest, deleteEvidenceCategory);

export default router;
