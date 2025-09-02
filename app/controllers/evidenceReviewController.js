import EvidenceReviewService from '../services/evidenceReviewService.js';
import asyncHandler from '../utils/asyncHandler.js';


export const getReviewsByEvidenceId = asyncHandler(async (req, res) => {
    const review = await EvidenceReviewService.getReviewsByEvidenceIdService(req);
    if (!review) {
        return res.status(404).json({ success: false, message: req.__('messages.evidence_review_not_found') });
    }
    res.status(200).json({ success: true, data: review });
});


export const addReview = asyncHandler(async (req, res) => {
    const result = await EvidenceReviewService.addReviewService(req);
    res.status(201).json({
        success: true,
        message: req.__('messages.record_created_successfully', { record: req.__('model.evidence_review') }),
        data: result
    });
});

export const updateReviewBeforeStatusChange = asyncHandler(async (req, res) => {
    const result = await EvidenceReviewService.updateReviewBeforeStatusChangeService(req);
    res.status(201).json({
        success: true,
        message: req.__('messages.record_updated_successfully', { record: req.__('model.evidence_review') }),
        data: result
    });
});

export const updateReviewVersion = asyncHandler(async (req, res) => {
    const result = await EvidenceReviewService.updateReviewVersionService(req);
    res.status(201).json({
        success: true,
        message: req.__('messages.record_updated_successfully', { record: req.__('model.evidence_review') }),
        data: result
    });
});
