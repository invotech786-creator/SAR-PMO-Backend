import mongoose from 'mongoose';
import addSoftDeleteMiddleware from '../middlewares/softDeleteMiddleware.js';
import RevisionModel from '../classes/RevisionModel.js';

const riskSchema = mongoose.Schema({
    nameAr: {
        type: String,
        required: false,
        trim: true
    },
    nameEn: {
        type: String,
        required: false,
        trim: true
    },
    descriptionAr: {
        type: String,
        trim: true
    },
    descriptionEn: {
        type: String,
        trim: true
    },
    category: {
        type: String,
        trim: true
    },
    source: {
        type: String,
        trim: true
    },
    effectField: {
        type: String,
        trim: true
    },
    effect: {
        type: String,
        trim: true
    },
    probability: {
        type: String,
        trim: true
    },
    expectedDate: {
        type: Date
    },
    riskManagementStrategy: {
        type: String,
        trim: true
    },
    procedures: {
        type: String,
        trim: true
    },
    status: {
        type: String,
        trim: true
    },
    comments: {
        type: String,
        trim: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    modifiedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

riskSchema.pre('save', function (next) {
    if (this.isModified() && !this.isNew) {
        this.updatedAt = Date.now();
    }
    next();
});

addSoftDeleteMiddleware(riskSchema);

RevisionModel.addRevisionHooks(riskSchema, 'Role');

export default mongoose.model('Risk', riskSchema);