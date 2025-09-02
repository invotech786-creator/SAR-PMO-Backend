import mongoose from 'mongoose';
import RevisionModel from '../classes/RevisionModel.js';
import { projectPlugin } from '../middlewares/projectMiddleware.js';
import addSoftDeleteMiddleware from '../middlewares/softDeleteMiddleware.js';

const meetingProcessSchema = new mongoose.Schema({
  nameAr: {
    type: String,
    trim: true
  },
  nameEn: {
    type: String,
    trim: true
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
meetingProcessSchema.pre('save', function (next) {
  if (this.isModified() && !this.isNew) {
    this.updatedAt = Date.now();
  }
  next();
});

//Project id plugin
meetingProcessSchema.plugin(projectPlugin);

addSoftDeleteMiddleware(meetingProcessSchema);

RevisionModel.addRevisionHooks(meetingProcessSchema, 'MeetingProcess');

export default mongoose.model('MeetingProcess', meetingProcessSchema);