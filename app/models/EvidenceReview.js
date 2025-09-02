import mongoose from 'mongoose';
import EvidenceReviewAttachment from './EvidenceReviewAttachment.js';
import RevisionModel from '../classes/RevisionModel.js';
import { projectPlugin } from '../middlewares/projectMiddleware.js';
import addSoftDeleteMiddleware from '../middlewares/softDeleteMiddleware.js';

const evidenceReviewSchema = new mongoose.Schema({
    evidenceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Evidence',
        required: true
    },
    responseAr: {
        type: String,
        default: null
    },
    responseEn: {
        type: String,
        default: null
    },
    commentAr:{
        type: String,
        default: null
    },
    commentEn:{
        type: String,
        default: null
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
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: true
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

evidenceReviewSchema.virtual('checks', {
    ref: 'EvidenceReviewCheck',
    localField: '_id',
    foreignField: 'evidenceReviewId',
    justOne: false
});

evidenceReviewSchema.virtual('status_logs', {
    ref: 'EvidenceStatusLog',
    localField: '_id',
    foreignField: 'evidenceReviewId',
    justOne: false
});

evidenceReviewSchema.virtual('notes', {
    ref: 'EvidenceReviewNote',
    localField: '_id',
    foreignField: 'evidenceReviewId',
    justOne: false
});

evidenceReviewSchema.virtual('attachments', {
    ref: 'EvidenceReviewAttachment',
    localField: '_id',
    foreignField: 'evidenceReviewId',
    justOne: false
});

evidenceReviewSchema.pre(['find', 'findOne', 'findOneAndUpdate', 'count', 'countDocuments'], function () {
    // Only apply filter if isDeleted condition is not already set
    if (!this.getQuery().hasOwnProperty('isDeleted')) {
        this.where({ isDeleted: false });
    }
});

evidenceReviewSchema.query.withDeleted = function () {
    // Remove any existing isDeleted filters
    delete this.getQuery().isDeleted;
    return this;
};

// Update updatedAt before saving
evidenceReviewSchema.pre('save', function (next) {
    if (this.isModified() && !this.isNew) {
        this.updatedAt = Date.now();
    }
    next();
});

addSoftDeleteMiddleware(evidenceReviewSchema);

//Project id plugin
evidenceReviewSchema.plugin(projectPlugin);

RevisionModel.addRevisionHooks(evidenceReviewSchema, 'EvidenceReview');

export default mongoose.model('EvidenceReview', evidenceReviewSchema);