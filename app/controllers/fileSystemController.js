import {
  getCompleteFolderTreeService,
  getChildrenService,
  getFilesFromFolderService,
  createFolderService,
  uploadFileService,
  updateItemService,
  deleteItemService,
  downloadFileService,
  getItemByIdService,
  replaceFileService
} from '../services/fileSystemService.js';
import asyncHandler from '../utils/asyncHandler.js';
import { Readable } from 'stream';


// Get complete folder tree
export const getCompleteFolderTree = asyncHandler(async (req, res) => {
  const folderTree = await getCompleteFolderTreeService(req.user.userId, req.projectId);
  res.status(200).json({
    success: true,
    data: folderTree
  });
});

// Get children of a folder
export const getChildren = asyncHandler(async (req, res) => {
  const { parentId } = req.params;
  const children = await getChildrenService(parentId, req.user.userId, req.projectId);
  res.status(200).json({
    success: true,
    data: children
  });
});

// Get files directly from a folder
export const getFilesFromFolder = asyncHandler(async (req, res) => {
  const { folderId } = req.params;
  const files = await getFilesFromFolderService(folderId, req.user.userId, req.projectId);
  res.status(200).json({
    success: true,
    data: files
  });
});

// Get item by ID
export const getItemById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const item = await getItemByIdService(id, req.user.userId);

  if (!item) {
    return res.status(404).json({
      success: false,
      message: req.__('messages.item_not_found')
    });
  }

  res.status(200).json({
    success: true,
    data: item
  });
});

// Create folder
export const createFolder = asyncHandler(async (req, res) => {
  const { name, nameAr, nameEn, parentId } = req.body;

  // Validate that at least one name is provided
  if (!name && !nameAr && !nameEn) {
    return res.status(400).json({
      success: false,
      message: req.__('messages.at_least_one_name_required')
    });
  }

  const folderData = {
    name: name?.trim(),
    nameAr: nameAr?.trim(),
    nameEn: nameEn?.trim(),
    parentId: parentId || null,
    createdBy: req.user.userId,
    projectId: req.projectId
  };

  const newFolder = await createFolderService(folderData);

  res.status(201).json({
    success: true,
    message: req.__('messages.folder_created_successfully'),
    data: newFolder
  });
});


// Upload file
export const uploadFile = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: req.__('messages.no_file_uploaded')
    });
  }

  const { parentId, nameEn, nameAr, documentNumber, notes } = req.body;

  if (!parentId) {
    return res.status(400).json({
      success: false,
      message: req.__('messages.parent_folder_id_required')
    });
  }

  const fileData = {
    file: req.file,
    parentId: parentId,
    createdBy: req.user.userId,
    projectId: req.projectId,
    nameEn: nameEn || null,
    nameAr: nameAr || null,
    documentNumber: documentNumber || null,
    notes: notes || null
  };

  const newFile = await uploadFileService(fileData);

  res.status(201).json({
    success: true,
    message: req.__('messages.file_uploaded_successfully'),
    data: newFile
  });
});


// Update item (rename)
export const updateItem = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, nameAr, nameEn, notes, documentNumber } = req.body;

  // Validate that at least one name is provided
  if (!name && !nameAr && !nameEn) {
    return res.status(400).json({
      success: false,
      message: req.__('messages.at_least_one_name_required')
    });
  }

  const updateData = {
    name: name?.trim(),
    nameAr: nameAr?.trim(),
    nameEn: nameEn?.trim(),
    notes: notes,
    documentNumber: documentNumber
  };

  const updatedItem = await updateItemService(id, updateData, req.user.userId);

  res.status(200).json({
    success: true,
    message: req.__('messages.item_updated_successfully'),
    data: updatedItem
  });
});


// Delete item
export const deleteItem = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const result = await deleteItemService(id, req.user.userId);

  res.status(200).json({
    success: true,
    message: req.__('messages.item_deleted_successfully')
  });
});


// Download file
export const downloadFile = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const fileData = await downloadFileService(id, req.user.userId);

  res.status(200).json({
    success: true,
    message: req.__('messages.file_download_info_retrieved'),
    data: {
      downloadUrl: fileData.fileUrl,
      filename: fileData.originalName,
      mimeType: fileData.mimeType,
      size: fileData.size
    }
  });
});

// Preview file (serve file with inline content disposition)
export const previewFile = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { token, projectId } = req.query;

  // If token is provided via query parameter, validate it
  if (token && projectId) {
    try {
      const jwt = await import('jsonwebtoken');
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Set the authenticated user and project for the request
      req.user = { userId: decoded.userId };
      req.projectId = projectId;
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: req.__('messages.invalid_or_expired_token')
      });
    }
  }

  const fileData = await downloadFileService(id, req.user.userId);

  // Redirect to the direct URL - this should work for previews
  res.redirect(fileData.fileUrl);
});

// Replace file content
export const replaceFile = asyncHandler(async (req, res) => {
  const { id } = req.params;
  
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: req.__('messages.no_file_provided')
    });
  }

  // Prepare file data
  const fileData = {
    file: req.file.buffer,
    originalName: req.file.originalname,
    mimeType: req.file.mimetype,
    size: req.file.size,
    name: req.body.nameEn || req.body.nameAr || req.file.originalname,
    nameEn: req.body.nameEn || '',
    nameAr: req.body.nameAr || '',
    documentNumber: req.body.documentNumber || '',
    notes: req.body.notes || ''
  };

  const updatedFile = await replaceFileService(id, fileData, req.user.userId);
  
  res.status(200).json({
    success: true,
    data: updatedFile,
    message: req.__('messages.file_replaced_successfully')
  });
});