import MeetingService from '../services/meetingService.js';
import mongoose from 'mongoose';
import Meeting from '../models/Meeting.js';
import asyncHandler from '../utils/asyncHandler.js';

const meetingService = new MeetingService();
export const createMeeting = asyncHandler(async (req, res) => {
    const meeting = await meetingService.createMeeting(req);

    res.status(201).json({
        success: true,
        message: req.__('messages.record_created_successfully', { record: req.__('model.meeting') }),
        data: meeting
    });
});


// Get all meetings with pagination and filtering
export const getMeetings = asyncHandler(async (req, res) => {
    const { page = 1, limit = 10, organizerId, participantId, startDate, endDate, search, status, participantStatus } = req.query;

    const filters = { organizerId, participantId, startDate, endDate, search, status, participantStatus };

    const pagination = { page, limit };

    const result = await meetingService.getMeetings(req, filters, pagination);

    res.status(200).json({
        success: true,
        data: result.meetings,
        pagination: {
            current: result.current,
            pages: result.pages,
            total: result.total
        }
    });
});


// Get single meeting by ID
export const getMeetingById = asyncHandler(async (req, res) => {
    const meeting = await meetingService.getMeetingById(req);

    res.status(200).json({
        success: true,
        data: meeting
    });
});


// Update/Edit meeting
export const updateMeeting = asyncHandler(async (req, res) => {
    const updatedMeeting = await meetingService.updateMeeting(req);

    res.status(200).json({
        success: true,
        message: req.__('messages.record_updated_successfully', { record: req.__('model.meeting') }),
        data: updatedMeeting
    });
});

// Delete meeting
export const deleteMeeting = asyncHandler(async (req, res) => {
    await meetingService.deleteMeeting(req);

    res.status(200).json({
        success: true,
        message: req.__('messages.record_deleted_successfully', { record: req.__('model.meeting') })
    });
});

// Update participant status (for organizers/admins)
export const updateParticipantStatus = asyncHandler(async (req, res) => {

    const { id } = req.params;
    const { userId, status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            success: false,
            message: req.__('messages.invalid_meeting_id')
        });
    }

    if (!userId || !status) {
        return res.status(400).json({
            success: false,
            message: req.__('messages.user_id_and_status_required')
        });
    }

    const validStatuses = ['confirmed', 'not_confirmed', 'declined'];
    if (!validStatuses.includes(status)) {
        return res.status(400).json({
            success: false,
            message: req.__('messages.invalid_status')
        });
    }

    const meeting = await Meeting.findById(id);
    if (!meeting) {
        return res.status(404).json({
            success: false,
            message: req.__('messages.meeting_not_found')
        });
    }

    try {
        await meetingService.updateParticipantStatus(req);

        await meeting.populate([
            { path: 'participants.user', select: 'nameEn nameAr email' }
        ]);

        res.status(200).json({
            success: true,
            message: req.__('messages.record_updated_successfully', { record: req.__('model.participant') }),
            data: meeting
        });
    } catch (error) {
        if (error.message.includes('user_not_found_in_this_meeting')) {
            return res.status(400).json({
                success: false,
                message: req.__('messages.user_not_found_in_this_meeting')
            });
        }
        throw error;
    }
});

export const deleteMeetings = asyncHandler(async (req, res) => {
  const result = await meetingService.deleteBulk(req);
  res.json(result);
});
