import mongoose from 'mongoose';
import RevisionModel from '../classes/RevisionModel.js';
import { projectPlugin } from '../middlewares/projectMiddleware.js';
import addSoftDeleteMiddleware from '../middlewares/softDeleteMiddleware.js';

const evidenceReviewAttachmentSchema = new mongoose.Schema({
    evidenceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Evidence',
        required: true
    },
    evidenceReviewId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'EvidenceReview',
        required: true
    },
    evidenceReviewAttachmentTypeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'EvidenceReviewAttachmentType',
        required: true
    },
    attachment: {
        type: String,
        required: true
    },
    originalName: {
        type: String,
        default: null
    },
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: true
    },
    revision: {
        type: Number,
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
    isDeleted: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

// Update updatedAt before saving
evidenceReviewAttachmentSchema.pre('save', function (next) {
    if (this.isModified() && !this.isNew) {
        this.updatedAt = Date.now();
    }
    next();
});

addSoftDeleteMiddleware(evidenceReviewAttachmentSchema);

//Project id plugin
evidenceReviewAttachmentSchema.plugin(projectPlugin);

RevisionModel.addRevisionHooks(evidenceReviewAttachmentSchema, 'EvidenceReviewAttachment');

export default mongoose.model('EvidenceReviewAttachment', evidenceReviewAttachmentSchema);