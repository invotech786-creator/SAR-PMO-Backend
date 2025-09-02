import mongoose from 'mongoose';
import RevisionModel from '../classes/RevisionModel.js';
import addSoftDeleteMiddleware from '../middlewares/softDeleteMiddleware.js';

const evidenceReviewAttachmentTypeSchema = new mongoose.Schema({
  nameAr: {
    type: String,
    trim: true,
  },
  nameEn: {
    type: String,
    trim: true,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  modifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  isDeleted: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Update updatedAt before saving
evidenceReviewAttachmentTypeSchema.pre('save', function (next) {
  if (this.isModified() && !this.isNew) {
    this.updatedAt = Date.now();
  }
  next();
});

addSoftDeleteMiddleware(evidenceReviewAttachmentTypeSchema);

RevisionModel.addRevisionHooks(evidenceReviewAttachmentTypeSchema, 'EvidenceReviewAttachmentType');

export default mongoose.model('EvidenceReviewAttachmentType', evidenceReviewAttachmentTypeSchema);