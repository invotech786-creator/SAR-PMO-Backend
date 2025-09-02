import mongoose from 'mongoose';
import RevisionModel from '../classes/RevisionModel.js';
import { projectPlugin } from '../middlewares/projectMiddleware.js';
import addSoftDeleteMiddleware from '../middlewares/softDeleteMiddleware.js';

const evidenceCategorySchema = new mongoose.Schema({
    titleAr: {
        type: String,
        trim: true
    },
    titleEn: {
        type: String,
        trim: true
    },
    refNo: {
        type: String,
        required: true,
    },
    percentage: {
        type: Number,
        default: 0
    },
    parentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'EvidenceCategory',
        required: false,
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
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

evidenceCategorySchema.virtual('children', {
  ref: 'EvidenceCategory',
  localField: '_id',
  foreignField: 'parentId',
  justOne: false
});

evidenceCategorySchema.virtual('evidences', {
    ref: 'Evidence', // Model to populate
    localField: '_id', // Category ID
    foreignField: 'categoryId', // Field in Evidence schema
    justOne: false // Because one category can have multiple evidences
});

// Update updatedAt before saving
evidenceCategorySchema.pre('save', function (next) {
    if (this.isModified() && !this.isNew) {
        this.updatedAt = Date.now();
    }
    next();
});

addSoftDeleteMiddleware(evidenceCategorySchema);

//Project id plugin
evidenceCategorySchema.plugin(projectPlugin);

RevisionModel.addRevisionHooks(evidenceCategorySchema, 'EvidenceCategory');

export default mongoose.model('EvidenceCategory', evidenceCategorySchema);