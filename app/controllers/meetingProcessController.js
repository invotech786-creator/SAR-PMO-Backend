import mongoose from 'mongoose';
import MeetingProcessService from '../services/meetingProcessService.js';
import asyncHandler from '../utils/asyncHandler.js';


export const getAllMeetingProcesses = asyncHandler(async (req, res) => {
  const result = await MeetingProcessService.getAllMeetingProcessesService(req);
  res.status(200).json({ success: true, data: result });
});

export const getMeetingProcessById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: req.__('messages.invalid_id') });
  }
  const meetingProcess = await MeetingProcessService.getMeetingProcessByIdService(req);
  if (!meetingProcess) {
    return res.status(404).json({ success: false, message: req.__('messages.record_not_found', { record: req.__('model.process') }) });
  }
  res.status(200).json({ success: true, data: meetingProcess });
});

export const addMeetingProcess = asyncHandler(async (req, res) => {
  const newMeetingProcess = await MeetingProcessService.addMeetingProcessService(req);
  res.status(201).json({ success: true, message: req.__('messages.record_created_successfully', { record: req.__('model.process') }), data: newMeetingProcess });
});
