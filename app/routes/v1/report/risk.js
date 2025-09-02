import express from 'express';
import { authenticate } from '../../../middlewares/auth.js';
import { captureProjectId } from '../../../middlewares/projectMiddleware.js';
import { validateRequest } from '../../../middlewares/requests/validateRequest.js';
import { validateAddRisk } from '../../../middlewares/requests/riskValidator.js';
import { requireReportViewRisk, requireReportManageRisks } from '../../../middlewares/permissionMiddleware.js';
import { addRisk, bulkDeleteRisks, deleteRisk, getAllRisks, getRiskById, updateRisk } from '../../../controllers/riskController.js';



const router = express.Router();

router.use(authenticate, captureProjectId);



/**
 * @swagger
 * /reports/risks/all:
 *   get:
 *     tags:
 *       - Risk Management
 *     summary: Get all risks with filtering and pagination
 *     description: Retrieve all risks with optional filters, search, sorting, and pagination
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number for pagination
 *         example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Number of items per page
 *         example: 10
 *       - in: query
 *         name: nameAr
 *         schema:
 *           type: string
 *           maxLength: 255
 *         description: Filter by Arabic name (partial match, case insensitive)
 *         example: "مخاطر"
 *       - in: query
 *         name: nameEn
 *         schema:
 *           type: string
 *           maxLength: 255
 *         description: Filter by English name (partial match, case insensitive)
 *         example: "Operational"
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *           maxLength: 100
 *         description: Filter by category (partial match, case insensitive)
 *         example: "Financial"
 *       - in: query
 *         name: source
 *         schema:
 *           type: string
 *           maxLength: 100
 *         description: Filter by source (partial match, case insensitive)
 *         example: "Internal"
 *       - in: query
 *         name: effectField
 *         schema:
 *           type: string
 *           maxLength: 100
 *         description: Filter by effect field (partial match, case insensitive)
 *         example: "Revenue"
 *       - in: query
 *         name: effect
 *         schema:
 *           type: string
 *         description: Filter by effect level (exact match)
 *         example: "High"
 *       - in: query
 *         name: probability
 *         schema:
 *           type: string
 *         description: Filter by probability (exact match)
 *         example: "Medium"
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [Active, Inactive, Resolved, Monitoring]
 *         description: Filter by status (exact match)
 *         example: "Active"
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [nameAr, nameEn, category, effect, probability, status, expectedDate, createdAt, updatedAt]
 *           default: "createdAt"
 *         description: Field to sort by
 *         example: "createdAt"
 *       - in: query
 *         name: sortOrder
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: "desc"
 *         description: Sort order
 *         example: "desc"
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           maxLength: 255
 *         description: Search term to search across multiple text fields
 *         example: "operational risk"
 *     responses:
 *       '200':
 *         description: Risks retrieved successfully
 *       '400':
 *         description: Validation error
 *       '500':
 *         description: Internal server error
 */
router.get('/all', requireReportViewRisk, getAllRisks);

/**
 * @swagger
 * /reports/risks/{id}:
 *   get:
 *     tags:
 *       - Risk Management
 *     summary: Get risk by ID
 *     description: Retrieve a specific risk by its ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Risk ID
 *         schema:
 *           type: string
 *           format: objectId
 *           example: "64f2a1b5c8e4d5f6a7b8c9d0"
 *     responses:
 *       '200':
 *         description: Risk retrieved successfully
 *       '400':
 *         description: Invalid risk ID format
 *       '404':
 *         description: Risk not found
 *       '500':
 *         description: Internal server error
 */
router.get('/:id', requireReportViewRisk, getRiskById);

/**
 * @swagger
 * /reports/risks/add:
 *   post:
 *     tags:
 *       - Risk Management
 *     summary: Add a new risk
 *     description: Create a new risk entry in the system
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nameAr:
 *                 type: string
 *                 description: Risk name in Arabic
 *                 maxLength: 255
 *                 example: "مخاطر التشغيل"
 *               nameEn:
 *                 type: string
 *                 description: Risk name in English
 *                 maxLength: 255
 *                 example: "Operational Risk"
 *               descriptionAr:
 *                 type: string
 *                 description: Risk description in Arabic
 *                 maxLength: 1000
 *                 example: "وصف المخاطر التشغيلية"
 *               descriptionEn:
 *                 type: string
 *                 description: Risk description in English
 *                 maxLength: 1000
 *                 example: "Description of operational risks"
 *               category:
 *                 type: string
 *                 description: Risk category
 *                 maxLength: 100
 *                 example: "Financial"
 *               source:
 *                 type: string
 *                 description: Risk source
 *                 maxLength: 100
 *                 example: "Internal Operations"
 *               effectField:
 *                 type: string
 *                 description: Field affected by the risk
 *                 maxLength: 100
 *                 example: "Revenue"
 *               effect:
 *                 type: string
 *                 description: Risk effect level
 *                 enum: [Low, Medium, High, Critical]
 *                 example: "High"
 *               probability:
 *                 type: string
 *                 description: Risk probability
 *               expectedDate:
 *                 type: string
 *                 format: date
 *                 description: Expected date of risk occurrence
 *                 example: "2024-12-31"
 *               riskManagementStrategy:
 *                 type: string
 *                 description: Strategy to manage the risk
 *                 maxLength: 1000
 *                 example: "Implement monitoring systems and backup procedures"
 *               procedures:
 *                 type: string
 *                 description: Procedures to handle the risk
 *                 maxLength: 1000
 *                 example: "Regular audits and compliance checks"
 *               status:
 *                 type: string
 *                 description: Risk status
 *               comments:
 *                 type: string
 *                 description: Additional comments
 *                 maxLength: 500
 *                 example: "Risk requires immediate attention"
 *     responses:
 *       '201':
 *         description: Risk created successfully
 *       '400':
 *         description: Validation error
 *       '500':
 *         description: Internal server error
 */
router.post('/add', requireReportManageRisks, validateAddRisk, validateRequest, addRisk);

/**
 * @swagger
 * /reports/risks/update/{id}:
 *   put:
 *     tags:
 *       - Risk Management
 *     summary: Update an existing risk
 *     description: Update risk information by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Risk ID
 *         schema:
 *           type: string
 *           format: objectId
 *           example: "64f2a1b5c8e4d5f6a7b8c9d0"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nameAr:
 *                 type: string
 *                 description: Risk name in Arabic
 *                 maxLength: 255
 *                 example: "مخاطر التشغيل المحدثة"
 *               nameEn:
 *                 type: string
 *                 description: Risk name in English
 *                 maxLength: 255
 *                 example: "Updated Operational Risk"
 *               descriptionAr:
 *                 type: string
 *                 description: Risk description in Arabic
 *                 maxLength: 1000
 *                 example: "وصف محدث للمخاطر التشغيلية"
 *               descriptionEn:
 *                 type: string
 *                 description: Risk description in English
 *                 maxLength: 1000
 *                 example: "Updated description of operational risks"
 *               category:
 *                 type: string
 *                 description: Risk category
 *                 maxLength: 100
 *                 example: "Strategic"
 *               source:
 *                 type: string
 *                 description: Risk source
 *                 maxLength: 100
 *                 example: "External Market"
 *               effectField:
 *                 type: string
 *                 description: Field affected by the risk
 *                 maxLength: 100
 *                 example: "Market Share"
 *               effect:
 *                 type: string
 *                 description: Risk effect level
 *                 enum: [Low, Medium, High, Critical]
 *                 example: "Critical"
 *               probability:
 *                 type: string
 *                 description: Risk probability
 *               expectedDate:
 *                 type: string
 *                 format: date
 *                 description: Expected date of risk occurrence
 *                 example: "2024-06-30"
 *               riskManagementStrategy:
 *                 type: string
 *                 description: Strategy to manage the risk
 *                 maxLength: 1000
 *                 example: "Enhanced monitoring and mitigation protocols"
 *               procedures:
 *                 type: string
 *                 description: Procedures to handle the risk
 *                 maxLength: 1000
 *                 example: "Updated compliance and audit procedures"
 *               status:
 *                 type: string
 *                 description: Risk status
 *               comments:
 *                 type: string
 *                 description: Additional comments
 *                 maxLength: 500
 *                 example: "Risk status updated based on recent assessment"
 *             description: All fields are optional for update
 *     responses:
 *       '200':
 *         description: Risk updated successfully
 *       '400':
 *         description: Validation error
 *       '404':
 *         description: Risk not found
 *       '500':
 *         description: Internal server error
 */
router.put('/update/:id', requireReportManageRisks, validateAddRisk, validateRequest, updateRisk);

/**
 * @swagger
 * /reports/risks/{id}:
 *   delete:
 *     summary: Soft delete a risk by ID
 *     tags: [Risks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the risk to delete
 *         schema:
 *           type: string
 *           format: objectId
 *     responses:
 *       200:
 *         description: User deleted successfully
 *       400:
 *         description: Invalid risk ID
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Cannot delete your own risk
 *       404:
 *         description: User not found
 */
router.delete('/delete/:id', requireReportManageRisks, deleteRisk);

/**
 * @swagger
 * /reports/risks/bulk-delete:
 *   delete:
 *     summary: Bulk delete Risks
 *     tags: [Risks]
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
 *                 description: Array of user IDs to delete
 *     responses:
 *       200:
 *         description: Risks deleted successfully
 *       400:
 *         description: Invalid input
 */
router.delete('bulk-delete', requireReportManageRisks, bulkDeleteRisks);


export default router;
