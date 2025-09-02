/**
 * @swagger
 * tags:
 *   name: FileSystem
 *   description: File system management endpoints
 */

/**
 * @swagger
 * /file-system:
 *   get:
 *     summary: Get root folders
 *     tags: [FileSystem]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of root folders
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/FileSystemItem'
 */

/**
 * @swagger
 * /file-system/{parentId}/children:
 *   get:
 *     summary: Get children of a folder
 *     tags: [FileSystem]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: parentId
 *         schema:
 *           type: string
 *         required: true
 *         description: Parent folder ID
 *     responses:
 *       200:
 *         description: List of children (files and folders)
 *       400:
 *         description: Parent folder not found or not a folder
 */

/**
 * @swagger
 * /file-system/{id}:
 *   get:
 *     summary: Get item by ID
 *     tags: [FileSystem]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Item ID
 *     responses:
 *       200:
 *         description: Item details
 *       404:
 *         description: Item not found
 */

/**
 * @swagger
 * /file-system/folders:
 *   post:
 *     summary: Create a new folder
 *     tags: [FileSystem]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Folder name
 *               nameEn:
 *                 type: string
 *                 description: Folder name in English
 *               nameAr:
 *                 type: string
 *                 description: Folder name in Arabic
 *               parentId:
 *                 type: string
 *                 description: Parent folder ID (optional for root folders)
 *     responses:
 *       201:
 *         description: Folder created successfully
 *       400:
 *         description: Validation error
 */

/**
 * @swagger
 * /file-system/files:
 *   post:
 *     summary: Upload a file
 *     tags: [FileSystem]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: File to upload
 *               parentId:
 *                 type: string
 *                 description: Parent folder ID
 *               nameEn:
 *                 type: string
 *                 description: Document name in English
 *               nameAr:
 *                 type: string
 *                 description: Document name in Arabic
 *               documentNumber:
 *                 type: string
 *                 description: Document number for ordering
 *               notes:
 *                 type: string
 *                 description: Additional notes
 *     responses:
 *       201:
 *         description: File uploaded successfully
 *       400:
 *         description: Validation error
 */

/**
 * @swagger
 * /file-system/{id}:
 *   put:
 *     summary: Update item (rename)
 *     tags: [FileSystem]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Item ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Item name
 *               nameEn:
 *                 type: string
 *                 description: Item name in English
 *               nameAr:
 *                 type: string
 *                 description: Item name in Arabic
 *               documentNumber:
 *                 type: string
 *                 description: Document number
 *               notes:
 *                 type: string
 *                 description: Additional notes
 *     responses:
 *       200:
 *         description: Item updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Item not found
 */

/**
 * @swagger
 * /file-system/{id}/replace:
 *   put:
 *     summary: Replace file content
 *     tags: [FileSystem]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: File ID
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: New file to replace the existing one
 *               nameEn:
 *                 type: string
 *                 description: Document name in English
 *               nameAr:
 *                 type: string
 *                 description: Document name in Arabic
 *               documentNumber:
 *                 type: string
 *                 description: Document number for ordering
 *               notes:
 *                 type: string
 *                 description: Additional notes
 *     responses:
 *       200:
 *         description: File replaced successfully
 *       400:
 *         description: Validation error or no file provided
 *       404:
 *         description: File not found
 *       401:
 *         description: Unauthorized access
 */

/**
 * @swagger
 * /file-system/{id}:
 *   delete:
 *     summary: Delete item
 *     tags: [FileSystem]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Item ID
 *     responses:
 *       200:
 *         description: Item deleted successfully
 *       404:
 *         description: Item not found
 */

/**
 * @swagger
 * /file-system/{id}/download:
 *   get:
 *     summary: Download file
 *     tags: [FileSystem]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: File ID
 *     responses:
 *       200:
 *         description: File download information
 *       404:
 *         description: File not found
 */

import express from 'express';
import multer from 'multer';
import {
  getCompleteFolderTree,
  getChildren,
  getFilesFromFolder,
  getItemById,
  createFolder,
  uploadFile,
  updateItem,
  deleteItem,
  downloadFile,
  previewFile,
  replaceFile
} from '../../controllers/fileSystemController.js';
import { authenticate } from '../../middlewares/auth.js';
import { captureProjectId } from '../../middlewares/projectMiddleware.js';
import { requireFileSystemView, requireFileSystemCreateFolder, requireFileSystemUpload, requireFileSystemUpdate, requireFileSystemDelete, requireFileSystemDownload } from '../../middlewares/permissionMiddleware.js';


const router = express.Router();

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    console.log('🔍 Multer - Processing file:', {
      originalname: file.originalname,
      mimetype: file.mimetype,
      size: file.size
    });

    // Allow common document and image types
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'image/jpeg',
      'image/png',
      'image/gif',
      'text/plain'
    ];

    if (allowedTypes.includes(file.mimetype)) {
      console.log('✅ Multer - File type allowed');
      cb(null, true);
    } else {
      console.log('❌ Multer - File type not allowed:', file.mimetype);
      cb(new Error('Invalid file type. Only documents and images are allowed.'), false);
    }
  }
});

// Preview route without middleware (handles auth via query params)
router.get('/:id/preview', requireFileSystemView, previewFile);

// Apply middleware to all other routes
router.use(authenticate, captureProjectId);

// Routes
router.get('/', requireFileSystemView, getCompleteFolderTree);
router.get('/:parentId/children', requireFileSystemView, getChildren);
router.get('/:folderId/files', requireFileSystemView, getFilesFromFolder);
router.get('/:id/download', requireFileSystemDownload, downloadFile);
router.get('/:id', requireFileSystemView, getItemById);
router.post('/folders', requireFileSystemCreateFolder, createFolder);
router.post('/files', requireFileSystemUpload, upload.single('file'), uploadFile);
router.put('/:id', requireFileSystemUpdate, updateItem);
router.put('/:id/replace', requireFileSystemUpdate, upload.single('file'), replaceFile);
router.delete('/:id', requireFileSystemDelete, deleteItem);

export default router; 