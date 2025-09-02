import mongoose from 'mongoose';
import Meeting from '../models/Meeting.js';
import MeetingValidateService from './meetingValidateService.js';
import BaseService from './baseService.js';

export default class MeetingService extends BaseService {
    constructor() {
        super(Meeting);
    }
    // Create a new meeting
    async createMeeting(req) {
        const meetingData = req.body;
        const createdBy = req.user.userId;

        meetingData.participants = meetingData.participants.map(({ status, ...participant }) => participant);
        // Run validation
        const {
            cleanedParticipants,
            cleanedPreviousProcesses,
            cleanedProcesses
        } = await MeetingValidateService.validateMeetingData(req, meetingData);

        const newMeetingData = {
            title: {
                ar: meetingData.title.ar.trim(),
                en: meetingData.title.en.trim()
            },
            purpose: {
                ar: meetingData.purpose.ar.trim(),
                en: meetingData.purpose.en.trim()
            },
            date: meetingData.date,
            startTime: meetingData.startTime,
            endTime: meetingData.endTime,
            organizerId: meetingData.organizerId || createdBy,
            locationId: meetingData.locationId,
            meetingAgenda: meetingData.meetingAgenda,
            previousProcesses: cleanedPreviousProcesses,
            processes: cleanedProcesses,
            discussion_subjects: meetingData.discussion_subjects,
            participants: cleanedParticipants,
            status: meetingData.status || 'scheduled',
            createdBy: createdBy,
        };

        const meeting = new Meeting(newMeetingData);
        await meeting.save();
        req.params.id = meeting._id;
        return await this.getMeetingById(req);
    }

    // Get meetings with filtering and pagination
    async getMeetings(req, filters = {}, pagination = {}) {

        const { organizerId, startDate, endDate, search, status, participantStatus } = filters;

        const { page = 1, limit = 10 } = pagination;

        // Build filter object
        const filter = {};

        if (organizerId) {
            filter.organizerId = organizerId;
        }

        if (status) {
            filter.status = status;
        }

        if (participantStatus) {
            filter['participants.user'] = req.user.userId;
            filter['participants.status'] = participantStatus;
        }

        if (startDate || endDate) {
            filter.date = {};
            if (startDate) filter.date.$gte = new Date(startDate);
            if (endDate) filter.date.$lte = new Date(endDate);
        }

        if (search) {
            filter.$or = [
                { 'title.ar': { $regex: search, $options: 'i' } },
                { 'title.en': { $regex: search, $options: 'i' } },
                { 'purpose.ar': { $regex: search, $options: 'i' } },
                { 'purpose.en': { $regex: search, $options: 'i' } },
                { 'meetingAgenda.ar': { $regex: search, $options: 'i' } },
                { 'meetingAgenda.en': { $regex: search, $options: 'i' } },
                { 'discussion_subjects.ar': { $regex: search, $options: 'i' } },
                { 'discussion_subjects.en': { $regex: search, $options: 'i' } }
            ];
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);

        const meetings = await Meeting.find(filter)
            .populate([
                { path: 'organizerId', select: 'nameEn nameAr email' },
                { path: 'locationId', select: 'nameEn nameAr address' },
                { path: 'participants.user', select: 'nameEn nameAr email' },
                { path: 'previousProcesses.company', select: 'nameAr nameEn' },
                { path: 'processes.company', select: 'nameAr nameEn' },
                { path: 'createdBy', select: 'nameEn nameAr email' }
            ])
            .sort({ date: 1 })
            .skip(skip)
            .limit(parseInt(limit));

        const total = await Meeting.countDocuments(filter);

        return {
            meetings,
            pages: Math.ceil(total / limit),
            current: parseInt(page),
            total: total
        };
    }

    // Get single meeting by ID
    async getMeetingById(req) {
        const meetingId = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(meetingId)) {
            throw new Error('messages.invalid_meeting_id');
        }

        const meeting = await Meeting.findById(meetingId)
            .populate([
                { path: 'organizerId', select: 'nameEn nameAr email' },
                { path: 'locationId', select: 'nameEn nameAr' },
                { path: 'participants.user', select: 'nameEn nameAr email' },
                { path: 'createdBy', select: 'nameEn nameAr email' },
                { path: 'modifiedBy', select: 'nameEn nameAr email' },
                { path: 'previousProcesses.company', select: 'nameEn nameAr' },
                { path: 'processes.company', select: 'nameEn nameAr' }
            ]);

        if (!meeting) {
            throw new Error('messages.meeting_not_found');
        }

        return meeting;
    }


    async updateMeeting(req) {
        const meetingId = req.params.id;
        const updates = req.body;
        const modifiedBy = req.user.userId;

        const {
            cleanedParticipants,
            cleanedPreviousProcesses,
            cleanedProcesses
        } = await MeetingValidateService.validateMeetingData(req, updates, { isUpdate: true });

        const meeting = await Meeting.findById(meetingId);
        if (!meeting) {
            throw new Error(req.__('messages.meeting_not_found'));
        }

        // Update fields conditionally
        if (updates.title) {
            meeting.title = {
                ar: updates.title.ar ? updates.title.ar.trim() : meeting.title.ar,
                en: updates.title.en ? updates.title.en.trim() : meeting.title.en
            };
        }
        if (updates.purpose) {
            meeting.purpose = {
                ar: updates.purpose.ar ? updates.purpose.ar.trim() : meeting.purpose.ar,
                en: updates.purpose.en ? updates.purpose.en.trim() : meeting.purpose.en
            };
        }
        if (updates.date) meeting.date = updates.date;
        if (updates.startTime) meeting.startTime = updates.startTime;
        if (updates.endTime) meeting.endTime = updates.endTime;
        if (updates.meetingAgenda) {
            meeting.meetingAgenda = updates.meetingAgenda;
        } else {
            meeting.meetingAgenda = [];
        }
        if (updates.discussion_subjects) {
            meeting.discussion_subjects = updates.discussion_subjects;
        } else {
            meeting.discussion_subjects = [];
        }
        if (updates.organizerId) meeting.organizerId = updates.organizerId;
        if (updates.locationId) meeting.locationId = updates.locationId;
        if (updates.projectId) meeting.projectId = updates.projectId;
        if (updates.status) meeting.status = updates.status;

        meeting.modifiedBy = modifiedBy;

        if (cleanedParticipants.length > 0) {
            meeting.participants = cleanedParticipants;
        }

        if (cleanedPreviousProcesses.length > 0) {
            meeting.previousProcesses = cleanedPreviousProcesses;
        } else {
            meeting.previousProcesses = [];
        }

        if (cleanedProcesses.length > 0) {
            meeting.processes = cleanedProcesses;
        } else {
            meeting.processes = [];
        }


        // Save document
        await meeting.save();

        // Populate after save (because save doesn't re-populate automatically)
        await meeting.populate([
            { path: 'organizerId', select: 'nameEn nameAr email' },
            { path: 'locationId', select: 'nameEn nameAr' },
            { path: 'participants.user', select: 'nameEn nameAr email' },
            { path: 'previousProcesses.company', select: 'nameEn nameAr' },
            { path: 'processes.company', select: 'nameEn nameAr' },
            { path: 'createdBy', select: 'nameEn nameAr email' },
            { path: 'modifiedBy', select: 'nameEn nameAr email' }
        ]);

        return meeting;
    }

    // Delete meeting
    async deleteMeeting(req) {
        const meetingId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(meetingId)) {
            throw new Error('messages.invalid_meeting_id');
        }

        const meeting = await Meeting.findById(meetingId);

        if (!meeting) {
            throw new Error('messages.meeting_not_found');
        }

        meeting.isDeleted = true;
        await meeting.save();

        return true;
    }


    // Update participant status
    async updateParticipantStatus(req) {
        const meetingId = req.params.id;
        const { userId, status } = req.body;

        if (!mongoose.Types.ObjectId.isValid(meetingId)) {
            throw new Error('messages.invalid_meeting_id');
        }

        const validStatuses = ['confirmed', 'not_confirmed', 'declined'];
        if (!validStatuses.includes(status)) {
            throw new Error('invalid_status');
        }

        const meeting = await Meeting.findById(meetingId);
        if (!meeting) {
            throw new Error('messages.meeting_not_found');
        }

        await meeting.updateParticipantStatus(userId, status, req);

        await meeting.populate([
            { path: 'participants.user', select: 'nameEn nameAr email' }
        ]);

        return meeting;
    }
}