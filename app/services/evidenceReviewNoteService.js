import mongoose from 'mongoose';
import Note from '../models/EvidenceReviewNote.js';
import BaseService from './baseService.js';
import EvidenceReview from '../models/EvidenceReview.js';

export default class EvidenceReviewNoteService extends BaseService {

    constructor() {
        super(Note);
    }

    async getNotesByEvidenceIdService(req) {
        const page = parseInt(req.query.page || 1);
        const limit = parseInt(req.query.limit || 10);
        const skip = (page - 1) * limit;

        const notes = await Note.find({ evidenceId: req.params.evidenceId })
            .populate('createdBy', 'nameEn username')
            .populate('modifiedBy', 'nameEn username')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await Note.countDocuments({ evidenceId: req.params.evidenceId });

        return {
            notes,
            current: page,
            pages: Math.ceil(total / limit),
            total
        };
    }

    async addNoteService(req) {
        const {
            evidenceId,
            evidenceReviewId,
            refNo,
            pageNo,
            contentAr,
            contentEn,
            status,
            revision
        } = req.body;

        const note = new Note({
            evidenceId,
            evidenceReviewId,
            refNo,
            pageNo,
            contentAr,
            contentEn,
            status,
            revision,
            createdBy: req.user.userId
        });
        await note.save();
        return note;
    }

    async addUpdateBulkNoteService(req) {
        const { notes, commentAr, commentEn } = req.body;
        const userId = req.user.userId;

        const results = {
            created: [],
            updated: [],
            errors: []
        };

        if (commentAr || commentEn) {
            const evidenceReviewId = notes[0].evidenceReviewId;
            const evidenceReview = await EvidenceReview.findById(evidenceReviewId);
            if (evidenceReview) {
                evidenceReview.commentAr = commentAr;
                evidenceReview.commentEn = commentEn;
                await evidenceReview.save();
            }
        }

        for (let i = 0; i < notes.length; i++) {
            const noteData = notes[i];
            try {
                if (noteData.id) {
                    const note = await Note.findById(noteData.id);
                    if (!note) {
                        throw new Error('Note not found');
                    }

                    note.evidenceId = noteData.evidenceId;
                    note.evidenceReviewId = noteData.evidenceReviewId;
                    note.refNo = noteData.refNo;
                    note.pageNo = noteData.pageNo;
                    note.contentAr = noteData.contentAr;
                    note.contentEn = noteData.contentEn;
                    note.responseAr = noteData.responseAr;
                    note.responseEn = noteData.responseEn;
                    note.responseAt = new Date();
                    note.status = noteData.status;
                    note.revision = noteData.revision;
                    note.updatedBy = userId;
                    note.updatedAt = new Date();

                    const updatedNote = await note.save();

                    if (updatedNote) {
                        results.updated.push(updatedNote);
                    } else {
                        results.errors.push({
                            index: i,
                            id: noteData.id,
                            error: 'Note not found'
                        });
                    }
                } else {
                    // Create new note
                    const newNote = new Note({
                        evidenceId: noteData.evidenceId,
                        evidenceReviewId: noteData.evidenceReviewId,
                        refNo: noteData.refNo,
                        pageNo: noteData.pageNo,
                        contentAr: noteData.contentAr,
                        contentEn: noteData.contentEn,
                        status: noteData.status,
                        revision: noteData.revision,
                        responseBy: userId,
                        createdBy: userId
                    });

                    await newNote.save();
                    results.created.push(newNote);
                }
            } catch (error) {
                results.errors.push({
                    index: i,
                    id: noteData.id || null,
                    error: error.message
                });
            }
        }

        return {
            summary: {
                total: notes.length,
                created: results.created.length,
                updated: results.updated.length,
                errors: results.errors.length
            },
            ...results
        };
    }

    async updateNoteService(req) {
        const noteId = req.params.id;
        const updates = req.body;
        const modifiedBy = req.user.userId;
        const __ = req.__ || ((key) => key);

        if (!mongoose.Types.ObjectId.isValid(noteId)) {
            throw new Error(__('messages.invalid_id'));
        }

        const note = await Note.findById(noteId);
        if (!note) {
            throw new Error(__('messages.note_not_found'));
        }
        if (updates.responseAr) {
            updates.responseAt = new Date();
            updates.responseBy = modifiedBy;
        }
        // Only allow safe/allowed fields
        const allowedFields = [
            'refNo',
            'pageNo',
            'contentAr',
            'contentEn',
            'status',
            'revision',
            'responseAr',
            'responseEn',
            'responseAt',
            'responseBy'
        ];

        for (const field of allowedFields) {
            if (updates[field] !== undefined) {
                note[field] = updates[field];
            }
        }

        // Set system fields
        note.modifiedBy = modifiedBy;

        await note.save();
        return note;
    }
}