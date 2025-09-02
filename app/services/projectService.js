import Project from '../models/Project.js';
import mongoose from 'mongoose';
import BaseService from './baseService.js';


export default class ProjectService extends BaseService {
    constructor() {
        super(Project);
    }

    async getAllProjectsService(query) {
        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 20;
        const skip = (page - 1) * limit;
        const filter = {};
        const status = query.status || 'all';
        const validStatus = ['active', 'inactive', 'all'];
        if (!validStatus.includes(status)) {
            throw new Error('Invalid status');
        }
        if (status !== 'all') {
            filter.isActive = status === 'active';
        }
        const projects = await Project.find(filter)
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
        const total = await Project.countDocuments(filter);

        return {
            projects,
            current: page,
            pages: Math.ceil(total / limit),
            total
        };
    };

    async getProjectByIdService(req) {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new Error('messages.invalid_id');
        }
        const project = await Project.findById(id);
        return project;
    };

    async addProjectService(req) {
        const data = req.body;
        const createdBy = req.user.userId;

        const project = new Project({
            nameEn: data.nameEn?.trim(),
            nameAr: data.nameAr?.trim(),
            projectNo: data.projectNo,
            owningEntity: data.owningEntity?.trim(),
            consultantNameEn: data.consultantNameEn?.trim(),
            consultantNameAr: data.consultantNameAr?.trim(),
            projectManager: data.projectManager && mongoose.Types.ObjectId.isValid(data.projectManager) ? data.projectManager : null,
            startDate: data.startDate,
            endDate: data.endDate,
            plannedCompletionRate: data.plannedCompletionRate ?? null,
            actualCompletionRate: data.actualCompletionRate ?? null,
            projectStatus: data.projectStatus ?? 0,
            expenseRate: data.expenseRate ?? 0,
            isActive: data.isActive ?? true,
            contractValue: data.contractValue ?? 0,
            createdBy: createdBy
        });

        await project.save();
        return project;
    }


    async updateProjectService(req) {
        const data = req.body;
        const id = req.params.id;
        const modifiedBy = req.user.userId;

        if (!mongoose.Types.ObjectId.isValid(id)) throw new Error(req.__('validation.invalid_id'));

        const project = await Project.findById(id);
        if (!project) return null;


        // Update fields conditionally
        if (data.nameEn) project.nameEn = data.nameEn.trim();
        if (data.nameAr) project.nameAr = data.nameAr.trim();
        if (data.projectNo !== undefined) project.projectNo = data.projectNo;
        if (data.owningEntity !== undefined) project.owningEntity = data.owningEntity?.trim() || null;
        if (data.consultantNameEn) project.consultantNameEn = data.consultantNameEn.trim();
        if (data.consultantNameAr) project.consultantNameAr = data.consultantNameAr.trim();
        if (data.projectManager !== undefined) {
            project.projectManager = (data.projectManager && mongoose.Types.ObjectId.isValid(data.projectManager)) ? data.projectManager : null;
        }
        if (data.startDate) project.startDate = data.startDate;
        if (data.endDate) project.endDate = data.endDate;
        if (data.plannedCompletionRate !== undefined) project.plannedCompletionRate = data.plannedCompletionRate;
        if (data.actualCompletionRate !== undefined) project.actualCompletionRate = data.actualCompletionRate;
        if (data.projectStatus !== undefined) project.projectStatus = data.projectStatus;
        if (data.expenseRate !== undefined) project.expenseRate = data.expenseRate;
        if (data.isActive !== undefined) project.isActive = data.isActive;
        if (data.contractValue !== undefined) project.contractValue = data.contractValue;

        project.modifiedBy = modifiedBy;
        project.updatedAt = new Date();

        await project.save();

        await project.populate([
            { path: 'createdBy', select: 'nameEn nameAr username' },
            { path: 'modifiedBy', select: 'nameEn nameAr username' },
            { path: 'projectManager', select: 'nameEn nameAr username email' }
        ]);

        return project;
    }
}
