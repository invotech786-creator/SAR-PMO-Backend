import Evidence from '../models/Evidence.js';
import EvidenceCategory from '../models/EvidenceCategory.js';
import EvidenceCategoryService from '../services/evidenceCategoryService.js';
import EvidenceService from '../services/evidenceService.js';
import asyncHandler from '../utils/asyncHandler.js';

const evidenceCategoryService = new EvidenceCategoryService();

export const getAllCategories = asyncHandler(async (req, res) => {
    const categories = await evidenceCategoryService.getAllCategoriesService(req.query);
    res.status(200).json({
        success: true,
        data: categories
    });
});


export const addCategory = asyncHandler(async (req, res) => {
    const { isCategory, refNo, parentId } = req.body; // Fixed typo
    let result;
    let existing;

    if (isCategory) {
        if (refNo) {
            existing = await EvidenceCategory.findOne({ refNo }); // Added await
            if (existing) throw new Error(req.__('validation.unique', { field: req.__(`fields.refNo_field`) }))
        }
        result = await evidenceCategoryService.addEvidenceCategoryService(req);
    } else {
        if (refNo) {
            existing = await Evidence.findOne({ refNo }); // Added await
            if (existing) throw new Error(req.__('validation.unique', { field: req.__(`fields.refNo_field`) }))
        }
        if (!parentId) throw new Error(req.__('validation.required', { field: req.__('fields.parent_id') }))
        const evidenceService = new EvidenceService();
        result = await evidenceService.createEvidenceService(req);
    }
    res.status(201).json({
        success: true,
        message: req.__('messages.record_created_successfully', { record: req.__('model.evidence') }),
        data: result
    });
});

export const updateCategory = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { refNo } = req.body;
    let result;
    let existing;

    // Check if refNo is unique (excluding current record)
    if (refNo) {
        existing = await EvidenceCategory.findOne({ refNo, _id: { $ne: id } });
        if (existing) {
            throw new Error(req.__('validation.unique', { field: req.__('fields.refNo_field') }));
        }
    }
    result = await evidenceCategoryService.updateEvidenceCategoryService(req);

    res.status(200).json({
        success: true,
        message: req.__('messages.record_updated_successfully', { record: req.__('model.evidence') }),
        data: result
    });
});

export const getCategoriesAndSubCategories = asyncHandler(async (req, res) => {
    const query = { ...req.query, projectId: req.projectId };
    const result = await evidenceCategoryService.getCategoriesAndSubCategoriesByProjectId(query);
    res.status(200).json({
        success: true,
        data: result
    });
});

export const deleteEvidenceCategory = asyncHandler(async (req, res) => {
    const result = await evidenceCategoryService.deleteOne(req);
    res.json(result);
});
