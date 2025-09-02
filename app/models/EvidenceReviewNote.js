import mongoose from 'mongoose';
import RevisionModel from '../classes/RevisionModel.js';
import { projectPlugin } from '../middlewares/projectMiddleware.js';
import addSoftDeleteMiddleware from '../middlewares/softDeleteMiddleware.js';

const evidenceReviewNoteSchema = new mongoose.Schema({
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
    refNo: {
        type: String,
        required: true
    },
    pageNo: {
        type: String,
        required: true
    },
    contentAr: {
        type: String,
        required: true
    },
    contentEn: {
        type: String
    },
    responseAr: {
        type: String,
        default: null
    },
    responseEn: {
        type: String,
        default: null
    },
    responseAt: {
        type: Date,
        default: null
    },
    responseBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    status: {
        type: String,
        enum: ['open', 'closed'],
        default: 'open'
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
});


// Update updatedAt before saving
evidenceReviewNoteSchema.pre('save', function (next) {
    if (this.isModified() && !this.isNew) {
        this.updatedAt = Date.now();
    }
    next();
});

addSoftDeleteMiddleware(evidenceReviewNoteSchema);

//Project id plugin
evidenceReviewNoteSchema.plugin(projectPlugin);

RevisionModel.addRevisionHooks(evidenceReviewNoteSchema, 'EvidenceReviewNote');

export default mongoose.model('EvidenceReviewNote', evidenceReviewNoteSchema);