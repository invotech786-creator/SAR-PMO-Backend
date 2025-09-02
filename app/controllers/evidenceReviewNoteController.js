import EvidenceReviewNoteService from '../services/evidenceReviewNoteService.js';
import asyncHandler from '../utils/asyncHandler.js';

const evidenceReviewNoteService = new EvidenceReviewNoteService();


export const getNotesByEvidenceId = asyncHandler(async (req, res) => {
    const note = await evidenceReviewNoteService.getNotesByEvidenceIdService(req);
    if (!note) {
        return res.status(404).json({ success: false, message: req.__('messages.review_note_not_found') });
    }
    res.status(200).json({ success: true, data:  note });
});

export const addNote = asyncHandler(async (req, res) => {
    const result = await evidenceReviewNoteService.addNoteService(req);
    res.status(201).json({
        success: true,
        message: req.__('messages.record_created_successfully', { record: req.__('model.review_note') }),
        data: result
    });
});

export const addUpdateBulkNotes = asyncHandler(async (req, res) => {
    const result = await evidenceReviewNoteService.addUpdateBulkNoteService(req);
    res.status(200).json({
        success: true,
        message: req.__('messages.process_completed'),
        data: result
    });
});


export const updateNote = asyncHandler(async (req, res) => {
    const result = await evidenceReviewNoteService.updateNoteService(req);
    
    res.status(200).json({
        success: true,
        message: req.__('messages.record_updated_successfully', { record: req.__('model.review_note') }),
        data: result
    });
});


export const deleteNote = asyncHandler(async (req, res) => {
    const result = await evidenceReviewNoteService.deleteOne(req);
    res.json(result);
});
