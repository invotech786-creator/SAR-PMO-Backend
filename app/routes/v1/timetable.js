import express from 'express';
import { handleMulterError, validateSingleFile } from '../../utils/singleFileValidation.js';
import { exportTo, exportToExcel, getTimetable, mppHistory, uploadAndImport } from '../../controllers/timetableController.js';
import { captureProjectId } from '../../middlewares/projectMiddleware.js';
import { authenticate } from '../../middlewares/auth.js';
import { requireTimetableView, requireTimetableImport, requireTimetableExport, requireTimetableHistory } from '../../middlewares/permissionMiddleware.js';


const router = express.Router();

router.use(authenticate, captureProjectId);

/**
 * @swagger
 * /timetables:
 *   get:
 *     summary: Get timetable
 *     tags: [Timetables]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: timetable details
*/
router.get('/', requireTimetableView, getTimetable);

/**
 * @swagger
 * /timetables/upload:
 *   post:
 *     summary: Upload and import a timetable MPP file
 *     tags: [Timetables]
 *     consumes:
 *       - application/vnd.ms-project
 *       - application/x-msproject
 *       - application/mpp
 *       - application/octet-stream
 *       - application/dash-patch+xml
 *       - application/xml
 *       - text/xml
 *       - text/plain
 *       - text/csv
 *       - application/csv
 *       - application/vnd.ms-excel
 *       - application/vnd.openxmlformats-officedocument.spreadsheetml.sheet
 *     parameters:
 *       - in: formData
 *         name: timetable
 *         type: file
 *         description: The MPP timetable file to upload (max 50 MB) ['mpx', 'xer', 'xml', 'csv', 'xlsx', 'xls']
 *         required: true
 *     security:
 *       - bearerAuth: []
 */
router.post('/upload', requireTimetableImport, validateSingleFile('timetable', 50, true, [
    // MS Project formats
    'application/vnd.ms-project',
    'application/x-msproject',
    'application/mpp',
    'application/octet-stream',
    'application/dash-patch+xml',
    'application/patch-ops-error+xml',

    // XML / MPX / XER - including specific extensions
    'application/xml',
    'text/xml',
    'text/plain', // .xer and .mpx files
    'application/x-xer', // if your system recognizes this MIME type
    'application/x-mpx', // if your system recognizes this MIME type

    // CSV
    'text/csv',
    'application/csv',

    // Excel
    'application/vnd.ms-excel', // .xls
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' // .xlsx
], 'MPP XER MPX XLS XLSX CSV XML'), handleMulterError, uploadAndImport);

/**
 * @swagger
 * /export/excel:
 *   get:
 *     summary: Export the latest timetable as an Excel file
 *     tags: [Timetables]
 *     produces:
 *       - application/vnd.openxmlformats-officedocument.spreadsheetml.sheet
 *     security:
 *       - bearerAuth: []
 */
router.get('/export/excel', requireTimetableExport, exportToExcel);


/**
 * @swagger
 * /export:
 *   get:
 *     summary: Export the latest timetable
 *     tags: [Timetables]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: exportFormat
 *        enum: ['mpx', 'xer', 'xml', 'csv', 'xlsx', 'xls']
 */
router.get('/export', requireTimetableExport, exportTo);

/**
 * @swagger
 * /mpp-history:
 *   get:
 *     summary: Get history of imported MPP timetables
 *     tags: [Timetables]
 *     security:
 *       - bearerAuth: []
 */
router.get('/mpp-history', requireTimetableHistory, mppHistory);

export default router;