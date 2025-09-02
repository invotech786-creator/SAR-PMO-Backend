import mongoose from 'mongoose';
import RevisionModel from '../classes/RevisionModel.js';
import { projectPlugin } from '../middlewares/projectMiddleware.js';

const fileSystemItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  nameAr: {
    type: String,
    trim: true
  },
  nameEn: {
    type: String,
    trim: true
  },
  documentNumber: {
    type: String,
    trim: true
  },
  notes: {
    type: String,
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: ['file', 'folder'],
    default: 'folder'
  },
  parentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'FileSystemItem',
    default: null
  },
  path: {
    type: String,
    required: true,
    trim: true
  },
  
  // File-specific fields (only for files)
  mimeType: {
    type: String,
    required: function() { return this.type === 'file'; }
  },
  size: {
    type: Number,
    required: function() { return this.type === 'file'; }
  },
  originalName: {
    type: String,
    required: function() { return this.type === 'file'; }
  },
  fileUrl: {
    type: String,
    required: function() { return this.type === 'file'; }
  },
  
  // Common fields
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  modifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  },
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true
  },
  isPublic: {
    type: Boolean,
    default: false
  },
  
  // Metadata
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
fileSystemItemSchema.pre('save', function(next) {
  if (this.isModified() && !this.isNew) {
    this.updatedAt = Date.now();
  }
  next();
});

// Add project plugin
fileSystemItemSchema.plugin(projectPlugin);

// Add revision hooks
RevisionModel.addRevisionHooks(fileSystemItemSchema, 'FileSystemItem');

// Indexes for better performance
fileSystemItemSchema.index({ parentId: 1, type: 1 });
fileSystemItemSchema.index({ path: 1 });
fileSystemItemSchema.index({ createdBy: 1 });
fileSystemItemSchema.index({ projectId: 1 });
fileSystemItemSchema.index({ documentNumber: 1 }); // For ordering

// Virtual for full path
fileSystemItemSchema.virtual('fullPath').get(function() {
  return this.path;
});

// Method to get children
fileSystemItemSchema.methods.getChildren = function() {
  return this.model('FileSystemItem').find({ parentId: this._id });
};

// Method to check if it's a root item
fileSystemItemSchema.methods.isRoot = function() {
  return !this.parentId;
};

// Method to check if it's a folder
fileSystemItemSchema.methods.isFolder = function() {
  return this.type === 'folder';
};

// Method to check if it's a file
fileSystemItemSchema.methods.isFile = function() {
  return this.type === 'file';
};

export default mongoose.model('FileSystemItem', fileSystemItemSchema); 