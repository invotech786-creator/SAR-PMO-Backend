import mongoose from 'mongoose';
import RevisionModel from '../classes/RevisionModel.js';
import { projectPlugin } from '../middlewares/projectMiddleware.js';
import addSoftDeleteMiddleware from '../middlewares/softDeleteMiddleware.js';

const evidenceSchema = new mongoose.Schema({
  titleAr: {
    type: String,
    trim: true
  },
  titleEn: {
    type: String,
    trim: true
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'EvidenceCategory',
    required: true
  }, // Parent category
  refNo: {
    type: String,
    required: true,
  }, // "1.2.1", "1.2.2"
  descriptionAr: {
    type: String,
    trim: true
  },
  descriptionEn: {
    type: String,
    trim: true
  },
  percentage: {
    type: Number,
    default: 0
  },
  status: {
    type: Number, // 0 Pending, 1 Open, 2 Approved, 3 Approved with comments, 4 Revise and resubmit, 5 Rejected, 6 For information
    default: 0
  },
  statusUpdatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  statusUpdatedAt: {
    type: Date,
    default: null
  },
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true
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

evidenceSchema.virtual('reviews', {
  ref: 'EvidenceReview',
  localField: '_id',
  foreignField: 'evidenceId',
  justOne: false
});

// Update updatedAt before saving
evidenceSchema.pre('save', function (next) {
  if (this.isModified() && !this.isNew) {
    this.updatedAt = Date.now();
  }
  next();
});


evidenceSchema.virtual('statusDescription').get(function () {
  const statusMap = {
    0: 'Pending',
    1: 'Open',
    2: 'Approved',
    3: 'Approved with comments',
    4: 'Revise and resubmit',
    5: 'Rejected',
    6: 'For information'
  };
  return statusMap[this.status] || 'Unknown';
});

addSoftDeleteMiddleware(evidenceSchema);

//Project id plugin
evidenceSchema.plugin(projectPlugin);


RevisionModel.addRevisionHooks(evidenceSchema, 'Evidence');

export default mongoose.model('Evidence', evidenceSchema);