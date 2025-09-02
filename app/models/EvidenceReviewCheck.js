import mongoose from 'mongoose';
import RevisionModel from '../classes/RevisionModel.js';
import { projectPlugin } from '../middlewares/projectMiddleware.js';
import addSoftDeleteMiddleware from '../middlewares/softDeleteMiddleware.js';

const evidenceReviewCheckSchema = new mongoose.Schema({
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
    recommendationStatus: {
        type:  Number, // 0 Pending, 1 Open, 2 Approved, 3 Approved with comments, 4 Revise and resubmit, 5 Rejected, 6 For information
        required: true
    },
    revision: {
        type: Number,
        default: 1
    },
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        default: null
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
evidenceReviewCheckSchema.pre('save', function (next) {
    if (this.isModified() && !this.isNew) {
        this.updatedAt = Date.now();
    }
    next();
});

addSoftDeleteMiddleware(evidenceReviewCheckSchema);

//Project id plugin
evidenceReviewCheckSchema.plugin(projectPlugin);

RevisionModel.addRevisionHooks(evidenceReviewCheckSchema, 'EvidenceReviewCheck');

export default mongoose.model('EvidenceReviewCheck', evidenceReviewCheckSchema);