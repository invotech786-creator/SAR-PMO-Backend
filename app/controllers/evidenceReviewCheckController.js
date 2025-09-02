import EvidenceReviewCheckService from '../services/evidenceReviewCheckService.js';
import asyncHandler from '../utils/asyncHandler.js';

const evidenceReviewCheckService = new EvidenceReviewCheckService();

export const getChecksByEvidenceId = asyncHandler(async (req, res) => {
    const check = await evidenceReviewCheckService.getChecksByEvidenceIdService(req);
    if (!check) {
        return res.status(404).json({ success: false, message: req.__('messages.review_check_not_found') });
    }
    res.status(200).json({ success: true, data: check  });
});


export const addCheck = asyncHandler(async (req, res) => {
    const result = await evidenceReviewCheckService.addCheckService(req);
    res.status(201).json({
        success: true,
        message: req.__('messages.record_created_successfully', { record: req.__('model.review_check') }),
        data: result
    });
});

export const updateCheck = asyncHandler(async (req, res) => {
    const result = await evidenceReviewCheckService.updateCheckService(req);
    res.status(200).json({
        success: true,
        message: req.__('messages.record_updated_successfully', { record: req.__('model.review_check') }),
        data: result
    });
});


export const deleteCheck = asyncHandler(async (req, res) => {
    const result = await evidenceReviewCheckService.deleteOne(req);
    res.json(result);
});
