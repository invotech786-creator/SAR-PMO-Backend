/**
 * @swagger
 * tags:
 *   name: Projects
 *   description: Project management endpoints
 */
import express from 'express';
import { getAllProjects, addProject, updateProject, deleteProject, deleteProjects, toggleProjectsActivity } from '../../controllers/projectController.js';
import { authenticate } from '../../middlewares/auth.js';
import { validateAddProject, validateUpdateProject } from '../../middlewares/requests/projectValidator.js';
import { validateRequest } from '../../middlewares/requests/validateRequest.js';
import { requireProjectView, requireProjectCreate, requireProjectUpdate, requireProjectDelete, requireProjectBulkDelete } from '../../middlewares/permissionMiddleware.js';


const router = express.Router();

router.use(authenticate);

/**
 * @swagger
 * /projects:
 *   get:
 *     summary: Get all projects with pagination and optional status filter
 *     tags:
 *       - Projects
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         required: false
 *         description: Page number (default is 1)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         required: false
 *         description: Number of items per page (default is 20)
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [active, inactive, all]
 *         required: false
 *         description: Filter projects by status
 */
router.get('/', requireProjectView, getAllProjects);

/**
 * @swagger
 * /projects:
 *   post:
 *     summary: Create a new project
 *     tags:
 *       - Projects
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nameEn:
 *                 type: string
 *                 example: "New Project"
 *               nameAr:
 *                 type: string
 *                 example: "مشروع جديد"
 *               projectNo:
 *                 type: number
 *                 example: 123
 *               consultantNameEn:
 *                 type: string
 *                 example: "Consultant Name"
 *               consultantNameAr:
 *                 type: string
 *                 example: "اسم المستشار"
 *               owningEntity:
 *                 type: string
 *                 example: "Ministry of Health"
 *               projectManager:
 *                 type: string
 *                 format: objectId
 *                 example: "507f1f77bcf86cd799439011"
 *                 description: "User ID (ObjectId) of the project manager"
 *               startDate:
 *                 type: string
 *                 format: date
 *                 example: "2025-08-01"
 *               endDate:
 *                 type: string
 *                 format: date
 *                 example: "2025-12-31"
 *               plannedCompletionRate:
 *                 type: number
 *                 example: 75
 *               actualCompletionRate:
 *                 type: number
 *                 example: 60
 *               projectStatus:
 *                 type: integer
 *                 enum: [0, 1, 2]
 *                 description: 0 - On Time, 1 - Late, 2 - Ahead
 *                 example: 0
 *               expenseRate:
 *                 type: number
 *                 example: 40
 *               isActive:
 *                 type: boolean
 *                 example: true
 *               description:
 *                 type: string
 *                 example: "Project description here"
 */
router.post('/', requireProjectCreate, validateAddProject, validateRequest, addProject);

/**
 * @swagger
 * /projects/{id}:
 *   put:
 *     summary: Update an existing project
 *     tags:
 *       - Projects
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Project ID (MongoDB ObjectId)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nameEn:
 *                 type: string
 *                 example: "Updated Project"
 *               nameAr:
 *                 type: string
 *                 example: "مشروع محدث"
 *               projectNo:
 *                 type: number
 *                 example: 456
 *               consultantNameEn:
 *                 type: string
 *                 example: "Updated Consultant"
 *               consultantNameAr:
 *                 type: string
 *                 example: "المستشار المحدث"
 *               owningEntity:
 *                 type: string
 *                 example: "Ministry of Health"
 *               projectManager:
 *                 type: string
 *                 format: objectId
 *                 example: "507f1f77bcf86cd799439011"
 *                 description: "User ID (ObjectId) of the project manager"
 *               startDate:
 *                 type: string
 *                 format: date
 *                 example: "2025-08-01"
 *               endDate:
 *                 type: string
 *                 format: date
 *                 example: "2025-12-31"
 *               plannedCompletionRate:
 *                 type: number
 *                 example: 85
 *               actualCompletionRate:
 *                 type: number
 *                 example: 70
 *               projectStatus:
 *                 type: integer
 *                 enum: [0, 1, 2]
 *                 description: 0 - On Time, 1 - Late, 2 - Ahead
 *                 example: 1
 *               expenseRate:
 *                 type: number
 *                 example: 55
 *               isActive:
 *                 type: boolean
 *                 example: false
 *               description:
 *                 type: string
 *                 example: "Updated project description"
 */
router.put('/:id', requireProjectUpdate, validateUpdateProject, validateRequest, updateProject);

/**
 * @swagger
 * /projects/{id}:
 *   delete:
 *     summary: Soft delete a Project by ID
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the Project to delete
 *         schema:
 *           type: string
 *           format: objectId
 *     responses:
 *       200:
 *         description: Project deleted successfully
 *       400:
 *         description: Invalid Project ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Project not found
 */
router.delete('/:id', requireProjectDelete, deleteProject);


/**
 * @swagger
 * /projects/bulk-delete:
 *   delete:
 *     summary: Bulk delete projects
 *     tags: [Projects]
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
 *                 description: Array of project IDs to delete
 *     responses:
 *       200:
 *         description: Projects deleted successfully
 *       400:
 *         description: Invalid input
 */
router.delete('/bulk/delete', requireProjectBulkDelete, deleteProjects);

/**
 * @swagger
 * /projects/bulk/toggle-activity:
 *   put:
 *     summary: Toggle activity status for multiple projects
 *     tags: [Projects]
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
 *                 description: Array of project IDs to update
 *                 items:
 *                   type: string
 *                   format: objectId
 *               status:
 *                 type: boolean
 *                 description: New activity status (true = active, false = inactive)
 *     responses:
 *       200:
 *         description: Projects' activity status updated successfully
 *       400:
 *         description: Invalid project IDs or status
 *       401:
 *         description: Unauthorized
 */
router.put('/bulk/toggle-activity', toggleProjectsActivity);


export default router;