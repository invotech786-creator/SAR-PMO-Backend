import mongoose from 'mongoose';
import addSoftDeleteMiddleware from '../middlewares/softDeleteMiddleware.js';
import RevisionModel from '../classes/RevisionModel.js';
import { projectPlugin } from '../middlewares/projectMiddleware.js';

const financialAbstractSchema = new mongoose.Schema({
    abstractNo: {
        type: Number
    },
    startDate: {
        type: Date
    },
    endDate: {
        type: Date
    },
    AbstractValueWithoutVat: {
        type: Number
    },
    AbstractValueWithVat: {
        type: Number
    },
    vatValue: {
        type: Number
    },
    status: {
        type: String
    },
    attachment: {
        type: String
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

financialAbstractSchema.pre('save', function (next) {
    if (this.isModified() && !this.isNew) {
        this.updatedAt = Date.now();
    }
    next();
});

addSoftDeleteMiddleware(financialAbstractSchema);

financialAbstractSchema.plugin(projectPlugin);

RevisionModel.addRevisionHooks(financialAbstractSchema, 'ProjectFinancialAbstract');

export default mongoose.model('ProjectFinancialAbstract', financialAbstractSchema);