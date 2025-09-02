import express from "express";
import { exportFinancialAbstracts, exportRisks, exportUsers } from "../../controllers/exportController.js";
import { captureProjectId } from "../../middlewares/projectMiddleware.js";
import { authenticate } from "../../middlewares/auth.js";

const router = express.Router();

router.use(authenticate, captureProjectId);

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Export users as an Excel file
 *     description: >
 *       Generates and returns an XLSX file containing users based on provided filters.
 *       The file is sent as a download with `Content-Type` set to 
 *       `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`.
 *     tags:
 *       - Exports
 *     parameters:
 *       - in: query
 *         name: roleId
 *         schema:
 *           type: string
 *         description: Filter by role ID (MongoDB ObjectId)
 *       - in: query
 *         name: companyId
 *         schema:
 *           type: string
 *         description: Filter by company ID (MongoDB ObjectId)
 *       - in: query
 *         name: jobTitleId
 *         schema:
 *           type: string
 *         description: Filter by job title ID (MongoDB ObjectId)
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [active, inactive, all]
 *           default: all
 *         description: Filter by user status (active, inactive, or all)
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search in Arabic name, English name, email, username, or phone number (case-insensitive)
 *     responses:
 *       200:
 *         description: XLSX file containing filtered users.
 *         content:
 *           application/vnd.openxmlformats-officedocument.spreadsheetml.sheet:
 *             schema:
 *               type: string
 *               format: binary
 *       400:
 *         description: Invalid filter or request parameters
 *       500:
 *         description: Server error
 */
router.get('/users', exportUsers);

/**
 * @swagger
 * /risks:
 *   get:
 *     summary: Export risks as an Excel file
 *     description: >
 *       Generates and returns an XLSX file containing risks based on provided filters.
 *       The file is sent as a download with `Content-Type` set to 
 *       `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`.
 *     tags:
 *       - Exports
 *     parameters:
 *       - in: query
 *         name: nameAr
 *         schema:
 *           type: string
 *         description: Filter by Arabic name (partial match, case-insensitive)
 *       - in: query
 *         name: nameEn
 *         schema:
 *           type: string
 *         description: Filter by English name (partial match, case-insensitive)
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category (partial match, case-insensitive)
 *       - in: query
 *         name: source
 *         schema:
 *           type: string
 *         description: Filter by source (partial match, case-insensitive)
 *       - in: query
 *         name: effectField
 *         schema:
 *           type: string
 *         description: Filter by effect field (partial match, case-insensitive)
 *       - in: query
 *         name: effect
 *         schema:
 *           type: string
 *         description: Filter by exact effect value
 *       - in: query
 *         name: probability
 *         schema:
 *           type: string
 *         description: Filter by exact probability value
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *         description: Filter by exact status value
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           default: createdAt
 *         description: Field to sort by
 *       - in: query
 *         name: sortOrder
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *         description: Sort direction
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search in multiple fields (partial match, case-insensitive)
 *     responses:
 *       200:
 *         description: XLSX file containing filtered risks.
 *         content:
 *           application/vnd.openxmlformats-officedocument.spreadsheetml.sheet:
 *             schema:
 *               type: string
 *               format: binary
 *       400:
 *         description: Invalid filter or request parameters
 *       500:
 *         description: Server error
 */
router.get('/risks', exportRisks);


/**
 * @swagger
 * /financial-abstracts:
 *   get:
 *     summary: Export financial-abstracts as an Excel file
 *     description: >
 *       Generates and returns an XLSX file containing financial-abstracts based on provided filters.
 *       The file is sent as a download with `Content-Type` set to 
 *       `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`.
 *     tags:
 *       - Exports
 *     responses:
 *       200:
 *         description: XLSX file containing filtered financial-abstracts.
 *         content:
 *           application/vnd.openxmlformats-officedocument.spreadsheetml.sheet:
 *             schema:
 *               type: string
 *               format: binary
 *       400:
 *         description: Invalid filter or request parameters
 *       500:
 *         description: Server error
 */
router.get('/financial-abstracts', exportFinancialAbstracts);

export default router;
