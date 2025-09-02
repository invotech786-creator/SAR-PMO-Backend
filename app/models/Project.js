import mongoose from 'mongoose';
import RevisionModel from '../classes/RevisionModel.js';
import addSoftDeleteMiddleware from '../middlewares/softDeleteMiddleware.js';

const projectSchema = new mongoose.Schema({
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
    projectNo: {
        type: Number,
        required: true,
        unique: true
    },
    consultantNameAr: {
        type: String,
        required: false,
        trim: true
    },
    consultantNameEn: {
        type: String,
        required: false,
        trim: true
    },
    owningEntity: {
        type: String,
        required: false,
        trim: true
    },
    projectManager: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    plannedCompletionRate: {
        type: Number,
        default: null
    },
    actualCompletionRate: {
        type: Number,
        default: null
    },
    projectStatus: {
        type: Number, // 0: On Schedule, 1: Behind Schedule, 2: Ahead of Schedule
        required: false,
        default: 0
    },
    expenseRate: {
        type: Number,
        default: 0
    },
    contractValue: {
        type: Number,
        default: 0
    },
    isActive: {
        type: Boolean,
        default: true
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

// Update updatedAt before saving
projectSchema.pre('save', function (next) {
    if (this.isModified() && !this.isNew) {
        this.updatedAt = Date.now();
    }
    next();
});

addSoftDeleteMiddleware(projectSchema);

RevisionModel.addRevisionHooks(projectSchema, 'Project');

const Project = mongoose.models.Project || mongoose.model('Project', projectSchema);
export default Project;