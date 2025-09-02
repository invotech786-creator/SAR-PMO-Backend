import EvidenceService from '../services/evidenceService.js';
import asyncHandler from '../utils/asyncHandler.js';

const evidenceService = new EvidenceService();
// Get all evidences
export const getAllEvidences = asyncHandler(async (req, res) => {
    const result = await evidenceService.getAllEvidencesService(req.query);
    res.status(200).json({
        success: true,
        data: result
    });
});
// Get evidence by ID
export const getEvidenceById = asyncHandler(async (req, res) => {
    const evidence = await evidenceService.getEvidenceByIdService(req);
    res.status(200).json({
        success: true,
        data: evidence
    });
});


// Create new evidence
export const createEvidence = asyncHandler(async (req, res) => {
    const result = await evidenceService.createEvidenceService(req);
    res.status(201).json({
        success: true,
        message: req.__('messages.record_created_successfully', { record: req.__('model.evidence') }),
        data: result
    });
});


// Update evidence
export const updateEvidence = asyncHandler(async (req, res) => {
    const result = await evidenceService.updateEvidenceService(req);
    res.status(200).json({
        success: true,
        message: req.__('messages.evidence_updated_successfully'),
        data: result
    });
});


// Update evidence status
export const updateEvidenceStatus = asyncHandler(async (req, res) => {
    await evidenceService.updateEvidenceStatusService(req);
    res.status(200).json({
        success: true,
        message: req.__('messages.evidence_status_updated_successfully')
    });
});

// Delete evidence (soft delete)
export const deleteEvidence = asyncHandler(async (req, res) => {
    const result = await evidenceService.deleteOne(req);
    res.json(result);
});
