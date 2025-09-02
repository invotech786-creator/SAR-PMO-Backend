import ProjectService from '../services/projectService.js';
import { requiredUnless } from '../utils/customValidation.js';
import asyncHandler from '../utils/asyncHandler.js';

const projectService = new ProjectService();

export const getAllProjects = asyncHandler(async (req, res) => {
    const result = await projectService.getAllProjectsService(req.query);
    res.status(200).json({ success: true, data: result });
});


export const addProject = asyncHandler(async (req, res) => {
    requiredUnless(req.body.nameAr, req.body.nameEn, req.__('validation.required', { field: req.__('fields.nameEn_field') }));
    const newProject = await projectService.addProjectService(req);
    res.status(201).json({ success: true, message: req.__('messages.record_created_successfully', { record: req.__('model.project') }), data: newProject });
});

export const updateProject = asyncHandler(async (req, res) => {
    const updatedProject = await projectService.updateProjectService(req);

    res.status(200).json({
        success: true,
        message: req.__('messages.record_updated_successfully', { record: req.__('model.project') }),
        data: updatedProject
    });
});


export const deleteProject = asyncHandler(async (req, res) => {
    const result = await projectService.deleteOne(req);
    res.json(result);
});


export const deleteProjects = asyncHandler(async (req, res) => {
    const result = await projectService.deleteBulk(req);
    res.json(result);
});


export const toggleProjectsActivity = asyncHandler(async (req, res) => {
    const result = await projectService.toggleBulkStatus(req);
    res.json(result);
});

