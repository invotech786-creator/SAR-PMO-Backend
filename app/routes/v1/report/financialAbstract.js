import express from 'express';
import { authenticate } from '../../../middlewares/auth.js';
import { captureProjectId } from '../../../middlewares/projectMiddleware.js';
import { validateRequest } from '../../../middlewares/requests/validateRequest.js';
import { validateAddFinancialAbstract } from '../../../middlewares/requests/financialAbstractValidator.js';
import { requireReportViewFinancial, requireReportCreate, requireReportUpdate, requireReportDelete } from '../../../middlewares/permissionMiddleware.js';
import { addFinancialAbstract, deleteFinancialAbstract, getAllFinancialAbstracts, getFinancialAbstractById, updateFinancialAbstract } from '../../../controllers/financialAbstractController.js';
import { handleMulterError, validateSingleFile } from '../../../utils/singleFileValidation.js';

const router = express.Router();

router.use(authenticate, captureProjectId);

/**
 * @swagger
 * /report/financial/abstract/add:
 *   post:
 *     summary: Add a new financial abstract
 *     description: Creates a new financial abstract record with optional file attachment.
 *     tags:
 *       - Financial Abstract
 *     consumes:
 *       - multipart/form-data
 *     parameters:
 *       - in: formData
 *         name: abstractNo
 *         type: number
 *         required: false
 *         description: Abstract number (optional)
 *       - in: formData
 *         name: startDate
 *         type: string
 *         format: date
 *         required: true
 *         description: Start date in ISO 8601 format (YYYY-MM-DD)
 *       - in: formData
 *         name: endDate
 *         type: string
 *         format: date
 *         required: true
 *         description: End date in ISO 8601 format (YYYY-MM-DD)
 *       - in: formData
 *         name: AbstractValueWithoutVat
 *         type: number
 *         required: true
 *         description: Abstract value without VAT
 *       - in: formData
 *         name: AbstractValueWithVat
 *         type: number
 *         required: true
 *         description: Abstract value with VAT
 *       - in: formData
 *         name: vatValue
 *         type: number
 *         required: true
 *         description: VAT value
 *       - in: formData
 *         name: status
 *         type: string
 *         required: true
 *         enum: [under_request, approval, approved_and_pending_disbursement, pending_approval, disbursed]
 *         description: Status of the financial abstract
 *       - in: formData
 *         name: attachment
 *         type: file
 *         required: false
 *         description: File attachment (JPG, PNG, PDF, ZIP, RAR, XLS, XLSX, CSV)
 *     security:
 *       - bearerAuth: []
 */
router.post('/add',
    requireReportCreate,
    validateSingleFile('attachment', 20, false, [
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
    ], 'JPG, PNG, PDF, ZIP, RAR, XLS, XLSX, CSV'),
    handleMulterError, validateAddFinancialAbstract, validateRequest, addFinancialAbstract);

/**
* @swagger
* /reports/financial/abstract/update/{id}:
*   put:
*     summary: Update a financial abstract
*     description: Updates a financial abstract record by ID. Only provided fields will be updated. Optional file attachment can be replaced.
*     tags:
*       - Financial Abstract
*     consumes:
*       - multipart/form-data
*     parameters:
*       - in: path
*         name: id
*         required: true
*         type: string
*         description: ID of the financial abstract to update
*       - in: formData
*         name: abstractNo
*         type: number
*         required: false
*         description: Abstract number (optional)
*       - in: formData
*         name: startDate
*         type: string
*         format: date
*         required: false
*         description: Start date in ISO 8601 format (YYYY-MM-DD)
*       - in: formData
*         name: endDate
*         type: string
*         format: date
*         required: false
*         description: End date in ISO 8601 format (YYYY-MM-DD)
*       - in: formData
*         name: AbstractValueWithoutVat
*         type: number
*         required: false
*         description: Abstract value without VAT
*       - in: formData
*         name: AbstractValueWithVat
*         type: number
*         required: false
*         description: Abstract value with VAT
*       - in: formData
*         name: vatValue
*         type: number
*         required: false
*         description: VAT value
*       - in: formData
*         name: status
*         type: string
*         required: false
*         description: Status of the financial abstract allowed 
*         enum: [under_request, approval, approved_and_pending_disbursement, pending_approval, disbursed]
*       - in: formData
*         name: attachment
*         type: file
*         required: false
*         description: File attachment (JPG, PNG, PDF, ZIP, RAR, XLS, XLSX, CSV)
*     security:
*       - bearerAuth: []
*/
router.put('/update/:id',
    requireReportUpdate,
    validateSingleFile('attachment', 20, false, [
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
    ], 'JPG, PNG, PDF, ZIP, RAR, XLS, XLSX, CSV'),
    handleMulterError, validateAddFinancialAbstract, validateRequest, updateFinancialAbstract);


/**
* @swagger
* /reports/financial/abstract:
*   get:
*     summary: Get all financial abstracts
*     description: Retrieve all financial abstracts with optional filters for each field.
*     tags:
*       - Financial Abstract
*     parameters:
*       - in: query
*         name: abstractNo
*         type: number
*         required: false
*         description: Filter by abstract number
*       - in: query
*         name: startDate
*         type: string
*         format: date
*         required: false
*         description: Filter by start date (YYYY-MM-DD)
*       - in: query
*         name: endDate
*         type: string
*         format: date
*         required: false
*         description: Filter by end date (YYYY-MM-DD)
*       - in: query
*         name: AbstractValueWithoutVat
*         type: number
*         required: false
*         description: Filter by abstract value without VAT
*       - in: query
*         name: AbstractValueWithVat
*         type: number
*         required: false
*         description: Filter by abstract value with VAT
*       - in: query
*         name: vatValue
*         type: number
*         required: false
*         description: Filter by VAT value
*       - in: query
*         name: status
*         type: string
*         required: false
*         enum: [under_request, approval, approved_and_pending_disbursement, pending_approval, disbursed]
*         description: Filter by status
*       - in: query
*     security:
*       - bearerAuth: []
*/
router.get('/', requireReportViewFinancial, getAllFinancialAbstracts);

/**
 * @swagger
 * /reports/financial/abstract/{id}:
 *   get:
 *     summary: Get a financial abstract by ID
 *     description: Retrieve a single financial abstract record by its ID.
 *     tags:
 *       - Financial Abstract
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: string
 *         description: ID of the financial abstract to retrieve
 *     security:
 *       - bearerAuth: []
 */
router.get('/:id', requireReportViewFinancial, getFinancialAbstractById);


/**
 * @swagger
 * /reports/financial/abstract/{id}:
 *   delete:
 *     summary: Soft delete a financial abstract by ID
 *     tags: [Risks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the financial abstract to delete
 *         schema:
 *           type: string
 *           format: objectId
 *     responses:
 *       200:
 *         description: User deleted successfully
 *       400:
 *         description: Invalid financial abstract ID
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Cannot delete your own financial abstract
 *       404:
 *         description: User not found
 */
router.delete('/delete/:id', requireReportDelete, deleteFinancialAbstract);

export default router;
