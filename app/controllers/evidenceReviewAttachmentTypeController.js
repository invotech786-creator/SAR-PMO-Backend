import AttachmentTypeService from '../services/evidenceReviewAttachmentTypeService.js';
import { requiredUnless } from '../utils/customValidation.js';
import asyncHandler from '../utils/asyncHandler.js';


export const getAllAttachmentTypes = asyncHandler(async (req, res) => {
    const result = await AttachmentTypeService.getAllAttachmentTypesService(req.query);
    res.status(200).json({ success: true, data: result });
});


export const addAttachmentType = asyncHandler(async (req, res) => {
    requiredUnless(req.body.nameAr, req.body.nameEn, req.__('validation.required', { field: req.__('fields.nameEn_field') }));
    const result = await AttachmentTypeService.addAttachmentTypeService(req);
    res.status(201).json({
        success: true,
        message: req.__('messages.record_created_successfully', { record: req.__('model.location') }),
        data: result
    });
});
