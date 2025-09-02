import FileSystemItem from '../models/FileSystemItem.js';
import { uploadFileToS3, deleteFileFromS3 } from '../utils/fileUploadService.js';
import mongoose from 'mongoose';
import path from 'path';

// Get complete folder tree (all folders with their children)
export const getCompleteFolderTreeService = async (userId, projectId) => {
  try {
    // Get all items (folders and files) for this project
    const allItems = await FileSystemItem.find({
      projectId: projectId
    })
    .populate('createdBy', 'nameEn username')
    .sort({ createdAt: -1 });

    // Build the folder tree structure
    const buildFolderTree = (items, parentId = null) => {
      return items
        .filter(item => item.parentId?.toString() === parentId?.toString())
        .map(item => ({
          ...item.toObject(),
          children: item.type === 'folder' ? buildFolderTree(items, item._id) : []
        }));
    };

    const folderTree = buildFolderTree(allItems);
    return folderTree;
  } catch (error) {
    throw new Error(`Error fetching complete folder tree: ${error.message}`);
  }
};

// Get children of a folder (files and folders)
export const getChildrenService = async (parentId, userId, projectId) => {
  try {
    // Verify parent exists and is a folder
    const parent = await FileSystemItem.findById(parentId);
    if (!parent) {
      throw new Error('Parent folder not found');
    }
    if (parent.type !== 'folder') {
      throw new Error('Parent is not a folder');
    }

    const children = await FileSystemItem.find({
      parentId: parentId,
      projectId: projectId
    })
    .populate('createdBy', 'nameEn username')
    .sort({ type: 1, createdAt: -1 }); // Folders first, then files, both by creation date (newest first)

    return children;
  } catch (error) {
    throw new Error(`Error fetching children: ${error.message}`);
  }
};

// Get files directly from a folder (for "View Files" functionality)
export const getFilesFromFolderService = async (folderId, userId, projectId) => {
  try {
    // Verify folder exists and is a folder
    const folder = await FileSystemItem.findById(folderId);
    if (!folder) {
      throw new Error('Folder not found');
    }
    if (folder.type !== 'folder') {
      throw new Error('Item is not a folder');
    }

    // Get only files directly in this folder (not from subfolders)
    const files = await FileSystemItem.find({
      parentId: folderId,
      projectId: projectId,
      type: 'file'
    }).populate('createdBy', 'nameEn username');

    return files.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch (error) {
    throw new Error(`Error fetching files from folder: ${error.message}`);
  }
};

// Create folder
export const createFolderService = async (data) => {
  try {
    const { name, nameAr, nameEn, parentId, createdBy, projectId } = data;

    // Validate required fields
    if (!name && !nameAr && !nameEn) {
      throw new Error('At least one name (English, Arabic, or combined) is required');
    }

    // Use the primary name for path generation
    const primaryName = name || nameEn || nameAr;
    if (!primaryName) {
      throw new Error('A primary name is required');
    }

    // Check if folder name already exists in the same parent
    const existingFolder = await FileSystemItem.findOne({
      name: primaryName.trim(),
      parentId: parentId,
      projectId: projectId,
      type: 'folder'
    });

    if (existingFolder) {
      throw new Error('A folder with this name already exists');
    }

    // If parentId is provided, verify it exists and is a folder
    if (parentId) {
      const parent = await FileSystemItem.findById(parentId);
      if (!parent) {
        throw new Error('Parent folder not found');
      }
      if (parent.type !== 'folder') {
        throw new Error('Parent must be a folder');
      }
    }

    // Generate path using primary name
    let folderPath = `/${primaryName.trim()}`;
    if (parentId) {
      const parent = await FileSystemItem.findById(parentId);
      folderPath = `${parent.path}/${primaryName.trim()}`;
    }

    const newFolder = new FileSystemItem({
      name: primaryName.trim(),
      nameAr: nameAr?.trim() || null,
      nameEn: nameEn?.trim() || null,
      type: 'folder',
      parentId: parentId || null,
      path: folderPath,
      createdBy,
      projectId
    });

    await newFolder.save();
    await newFolder.populate('createdBy', 'nameEn username');

    return newFolder;
  } catch (error) {
    throw new Error(`Error creating folder: ${error.message}`);
  }
};

// Upload file
export const uploadFileService = async (data) => {
  try {
    const { file, parentId, createdBy, projectId, nameEn, nameAr, documentNumber, notes } = data;

    console.log('🔍 UploadService - Received data:', {
      hasFile: !!file,
      fileKeys: file ? Object.keys(file) : null,
      parentId,
      projectId,
      nameEn,
      nameAr,
      documentNumber,
      notes
    });

    // Validate file
    if (!file) {
      throw new Error('No file provided');
    }

    // Validate file properties
    if (!file.buffer) {
      throw new Error('File buffer is missing');
    }
    if (!file.originalname) {
      throw new Error('File original name is missing');
    }
    if (!file.mimetype) {
      throw new Error('File mimetype is missing');
    }

    // Validate parentId (files must have a parent folder)
    if (!parentId) {
      throw new Error('Files must be uploaded to a folder');
    }

    // Verify parent exists and is a folder
    const parent = await FileSystemItem.findById(parentId);
    if (!parent) {
      throw new Error('Parent folder not found');
    }
    if (parent.type !== 'folder') {
      throw new Error('Parent must be a folder');
    }

    // Use document name if provided, otherwise use original filename
    const documentName = nameEn || nameAr || file.originalname;

    // Check if file name already exists in the same parent
    const existingFile = await FileSystemItem.findOne({
      name: documentName,
      parentId: parentId,
      projectId: projectId,
      type: 'file'
    });

    if (existingFile) {
      throw new Error('A file with this name already exists');
    }

    // Upload file to OCI bucket
    console.log('🔍 UploadService - About to upload to S3:', {
      hasBuffer: !!file.buffer,
      originalName: file.originalname,
      projectId: projectId,
      projectIdString: projectId ? projectId.toString() : ''
    });
    
    const fileUrl = await uploadFileToS3(
      file.buffer,
      file.originalname,
      'file-system',
      projectId ? projectId.toString() : ''
    );

    // Generate path
    const filePath = `${parent.path}/${documentName}`;

    const newFile = new FileSystemItem({
      name: documentName,
      nameEn: nameEn || null,
      nameAr: nameAr || null,
      documentNumber: documentNumber || null,
      notes: notes || null,
      type: 'file',
      parentId: parentId,
      path: filePath,
      mimeType: file.mimetype,
      size: file.size,
      originalName: file.originalname,
      fileUrl: fileUrl,
      createdBy,
      projectId
    });

    await newFile.save();
    await newFile.populate('createdBy', 'nameEn username');

    return newFile;
  } catch (error) {
    throw new Error(`Error uploading file: ${error.message}`);
  }
};

// Update item (rename)
export const updateItemService = async (id, data, userId) => {
  try {
    const { name, nameAr, nameEn, notes, documentNumber } = data;

    // Validate that at least one name is provided
    if (!name && !nameAr && !nameEn) {
      throw new Error('At least one name (English, Arabic, or combined) is required');
    }

    const item = await FileSystemItem.findById(id);
    if (!item) {
      throw new Error('Item not found');
    }

    // Check if user owns the item or has permission
    if (item.createdBy.toString() !== userId) {
      throw new Error('You are not authorized to update this item');
    }

    // Use the primary name for path generation and uniqueness check
    const primaryName = name || nameEn || nameAr;
    if (!primaryName) {
      throw new Error('A primary name is required');
    }

    // Check if name already exists in the same parent
    const existingItem = await FileSystemItem.findOne({
      name: primaryName.trim(),
      parentId: item.parentId,
      projectId: item.projectId,
      _id: { $ne: id }
    });

    if (existingItem) {
      throw new Error('An item with this name already exists');
    }

    // Update names
    const oldName = item.name;
    item.name = primaryName.trim();
    item.nameAr = nameAr?.trim() || null;
    item.nameEn = nameEn?.trim() || null;
    item.notes = notes || null;
    item.documentNumber = documentNumber || null;
    item.modifiedBy = userId;

    // Update path if it's a folder (files keep their original name)
    if (item.type === 'folder') {
      const parentPath = item.parentId ? 
        (await FileSystemItem.findById(item.parentId)).path : '';
      item.path = parentPath ? `${parentPath}/${primaryName.trim()}` : `/${primaryName.trim()}`;
      
      // Update all children paths recursively
      await updateChildrenPaths(item._id, item.path);
    }

    await item.save();
    await item.populate('createdBy', 'nameEn username');

    return item;
  } catch (error) {
    throw new Error(`Error updating item: ${error.message}`);
  }
};

// Delete item
export const deleteItemService = async (id, userId) => {
  try {
    const item = await FileSystemItem.findById(id);
    if (!item) {
      throw new Error('Item not found');
    }

    // Check if user owns the item or has permission
    if (item.createdBy.toString() !== userId) {
      throw new Error('You are not authorized to delete this item');
    }

    // If it's a folder, delete all children recursively
    if (item.type === 'folder') {
      await deleteFolderRecursively(item._id);
    } else {
      // If it's a file, delete from OCI bucket
      if (item.fileUrl) {
        try {
          await deleteFileFromS3(item.fileUrl);
        } catch (error) {
          console.error('Error deleting file from OCI:', error);
        }
      }
      await FileSystemItem.findByIdAndDelete(id);
    }

    return { success: true };
  } catch (error) {
    throw new Error(`Error deleting item: ${error.message}`);
  }
};

// Download file
export const downloadFileService = async (id, userId) => {
  try {
    const item = await FileSystemItem.findById(id);
    if (!item) {
      throw new Error('File not found');
    }

    if (item.type !== 'file') {
      throw new Error('Item is not a file');
    }

    // Check access permissions
    if (!item.isPublic && item.createdBy.toString() !== userId) {
      throw new Error('You are not authorized to download this file');
    }

    return {
      fileUrl: item.fileUrl,
      originalName: item.originalName,
      mimeType: item.mimeType,
      size: item.size
    };
  } catch (error) {
    throw new Error(`Error downloading file: ${error.message}`);
  }
};

// Helper function to update children paths recursively
const updateChildrenPaths = async (parentId, newParentPath) => {
  const children = await FileSystemItem.find({ parentId });
  
  for (const child of children) {
    child.path = `${newParentPath}/${child.name}`;
    await child.save();
    
    // Recursively update children of this child
    await updateChildrenPaths(child._id, child.path);
  }
};

// Helper function to delete folder recursively
const deleteFolderRecursively = async (folderId) => {
  const children = await FileSystemItem.find({ parentId: folderId });
  
  for (const child of children) {
    if (child.type === 'file') {
      // Delete file from OCI bucket
      if (child.fileUrl) {
        try {
          await deleteFileFromS3(child.fileUrl);
        } catch (error) {
          console.error('Error deleting file from OCI:', error);
        }
      }
    } else {
      // Recursively delete subfolder
      await deleteFolderRecursively(child._id);
    }
    
    await FileSystemItem.findByIdAndDelete(child._id);
  }
  
  // Delete the folder itself
  await FileSystemItem.findByIdAndDelete(folderId);
};

// Get item by ID
export const getItemByIdService = async (id, userId) => {
  try {
    const item = await FileSystemItem.findById(id)
      .populate('createdBy', 'nameEn username');
    
    if (!item) {
      return null;
    }

    // Check access permissions
    if (!item.isPublic && item.createdBy._id.toString() !== userId) {
      return null;
    }

    return item;
  } catch (error) {
    throw new Error(`Error fetching item: ${error.message}`);
  }
};

// Replace file content
export const replaceFileService = async (id, data, userId) => {
  try {
    // Find the existing file
    const existingFile = await FileSystemItem.findById(id);
    if (!existingFile) {
      throw new Error('File not found');
    }

    // Check if it's actually a file
    if (existingFile.type !== 'file') {
      throw new Error('Item is not a file');
    }

    // Check permissions
    if (!existingFile.isPublic && existingFile.createdBy.toString() !== userId) {
      throw new Error('Unauthorized access');
    }

    // Keep old file in storage for revision history - don't delete it
    console.log(`📁 Keeping old file for revision history: ${existingFile.fileUrl}`);

    // Upload new file
    const newFileUrl = await uploadFileToS3(
      data.file,
      data.originalName,
      'file-system',
      existingFile.projectId ? existingFile.projectId.toString() : ''
    );

    // Update the file record
    existingFile.name = data.name;
    existingFile.nameEn = data.nameEn;
    existingFile.nameAr = data.nameAr;
    existingFile.documentNumber = data.documentNumber;
    existingFile.notes = data.notes;
    existingFile.originalName = data.originalName;
    existingFile.mimeType = data.mimeType;
    existingFile.size = data.size;
    existingFile.fileUrl = newFileUrl;
    existingFile.updatedAt = new Date();
    existingFile.modifiedBy = userId; // Set the user who made the changes for revision tracking

    // Save the file - revision tracking is handled automatically by the schema hooks
    await existingFile.save();

    // Populate and return
    await existingFile.populate('createdBy', 'nameEn username');
    return existingFile;
  } catch (error) {
    throw new Error(`Error replacing file: ${error.message}`);
  }
}; 