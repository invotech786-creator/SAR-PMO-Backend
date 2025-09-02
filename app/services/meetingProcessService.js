import MeetingProcess from '../models/MeetingProcess.js'; // Adjust path
import mongoose from 'mongoose';


export default class MeetingProcessService {

  static async getAllMeetingProcessesService(req) {
    const query = req.query;
    // You can extend filtering (by status, companyId, meetingId, etc.) if needed
    const filter = {};

    // Example filtering by meetingId
    if (query.meetingId && mongoose.Types.ObjectId.isValid(query.meetingId)) {
      filter.meetingId = query.meetingId;
    }

    if (query.companyId && mongoose.Types.ObjectId.isValid(query.companyId)) {
      filter.companyId = query.companyId;
    }

    // Pagination
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 20;
    const skip = (page - 1) * limit;

    const meetingProcesses = await MeetingProcess.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })
      .populate('createdBy')
      .populate('modifiedBy');

    return meetingProcesses;
  };

  static async getMeetingProcessByIdService(req) {
    const id = req.params.id;

    const meetingProcess = await MeetingProcess.findById(id)
      .populate('meetingId')
      .populate('companyId')
      .populate('createdBy')
      .populate('modifiedBy');
    return meetingProcess;
  };

  static async addMeetingProcessService(req) {
    const data = req.body;
    const createdBy = req.user.userId;

    const existing = await MeetingProcess.findOne({ name: data.name.trim() });
    const existingEn = await MeetingProcess.findOne({ name: data.nameEn.trim() });
    if (existing || existingEn) {
      throw new Error('Meeting process name must be unique');
    }

    const meetingProcess = new MeetingProcess({
      nameAr: data.nameAr.trim(),
      nameEn: data.nameEn.trim(),
      deliverDate: data.deliverDate,
      status: data.status,
      meetingId: data.meetingId,
      companyId: data.companyId,
      createdBy: createdBy
    });

    await meetingProcess.save();
    return meetingProcess;
  };
}
