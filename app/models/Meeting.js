import mongoose from 'mongoose';
import RevisionModel from '../classes/RevisionModel.js';
import { projectPlugin } from '../middlewares/projectMiddleware.js';
import addSoftDeleteMiddleware from '../middlewares/softDeleteMiddleware.js';

const meetingSchema = new mongoose.Schema({
    title: {
        ar: {
            type: String,
            required: true,
            trim: true
        },
        en: {
            type: String,
            required: true,
            trim: true
        }
    },
    purpose: {
        ar: {
            type: String,
            required: true,
            trim: true
        },
        en: {
            type: String,
            required: true,
            trim: true
        }
    },
    date: {
        type: Date,
        required: true
    },
    startTime: {
        type: String,
        required: true
    },
    endTime: {
        type: String,
        required: true
    },
    organizerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company',
        default: null
    },
    locationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Location',
        default: null
    },
    meetingAgenda: [{
        ar: {
            type: String,
            default: ''
        },
        en: {
            type: String,
            default: ''
        }
    }],
    previousProcesses: [{
        previousProcesses: {
            type: String,
            required: true
        },
        deliver_date: {
            type: Date,
            required: true
        },
        status: {
            type: String,
            required: true
        },
        company: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Company',
            required: true
        }
    }],
    processes: [{
        process: {
            type: String,
            required: true
        },
        deliver_date: {
            type: Date,
            required: true
        },
        status: {
            type: String,
            required: true
        },
        company: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Company',
            required: true
        }
    }],
    discussion_subjects: [{
        ar: {
            type: String,
            default: ''
        },
        en: {
            type: String,
            default: ''
        }
    }],
    participants: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        status: {
            type: String,
            enum: ['confirmed', 'not_confirmed', 'declined', 'tentative'],
            default: 'not_confirmed'
        },
        joinedAt: {
            type: Date,
            default: Date.now
        }
    }],
    status: {
        type: String,
        enum: ['confirmed', 'not_confirmed'],
        default: 'not_confirmed',
        required: true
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


meetingSchema.methods.addParticipant = function (userId, role = 'participant', status = 'invited') {
    const existingParticipant = this.participants.find(p =>
        p.user.toString() === userId.toString()
    );

    if (existingParticipant) {
        throw new Error(req.__('messages.user_already_joined_this_meeting'));
    }

    this.participants.push({
        user: userId,
        role,
        status
    });

    return this.save();
};

// Method to remove participant
meetingSchema.methods.removeParticipant = function (userId) {
    this.participants = this.participants.filter(p =>
        p.user.toString() !== userId.toString()
    );
    return this.save();
};

// Method to update participant status
meetingSchema.methods.updateParticipantStatus = function (userId, status, req) {
    const participant = this.participants.find(p =>
        p.user.toString() === userId.toString()
    );

    if (!participant) {
        throw new Error(req.__('messages.user_not_found_in_this_meeting'));
    }

    participant.status = status;

    return this.save();
};

// Update updatedAt before saving
meetingSchema.pre('save', function (next) {
    if (this.isModified() && !this.isNew) {
        this.updatedAt = Date.now();
    }
    next();
});

addSoftDeleteMiddleware(meetingSchema);

//Project id plugin
meetingSchema.plugin(projectPlugin);

RevisionModel.addRevisionHooks(meetingSchema, 'Meeting');

export default mongoose.model('Meeting', meetingSchema);