import { body } from 'express-validator';
import { existsInDb } from '../../utils/customValidation.js';
import EvidenceReview from '../../models/EvidenceReview.js';
import Evidence from '../../models/Evidence.js';

export const validateAddReviewNote = [
    body('evidenceId')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.evidence_id_field') }))
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.evidence_id_field') }))
        .custom(existsInDb(Evidence)),
    body('evidenceReviewId')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.evidence_id_field') }))
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.evidence_id_field') }))
        .custom(existsInDb(EvidenceReview)),
    body('refNo')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.ref_no_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.ref_no_field') })),
    body('pageNo')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.page_no_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.page_no_field') })),
    body('contentAr')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.content_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.content_field') })),
    body('contentEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.content_field') })),
    body('status')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.status_field') }))
        .isIn(['closed', 'open'])
        .withMessage((value, { req }) => req.__('validation.invalid_enum', { field: req.__('fields.status_field') })),
    body('revision')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.revision_field') }))
        .isInt()
        .withMessage((value, { req }) => req.__('validation.invalid_int', { field: req.__('fields.revision_field') }))
]

export const validateUpdateReviewNote = [
    body('refNo')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.ref_no_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.ref_no_field') })),
    body('pageNo')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.page_no_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.page_no_field') })),
    body('contentAr')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.content_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.content_field') })),
    body('contentEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.content_field') })),
    body('status')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.status_field') }))
        .isIn(['closed', 'open'])
        .withMessage((value, { req }) => req.__('validation.invalid_enum', { field: req.__('fields.status_field') })),
    body('revision')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.revision_field') }))
        .isInt()
        .withMessage((value, { req }) => req.__('validation.invalid_int', { field: req.__('fields.revision_field') })),
    body('responseAr')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.response_field') })),
    body('responseEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.response_field') }))
]

export const validateAddUpdateBulkNotes = [
    body('notes')
        .isArray({ min: 1 })
        .withMessage((value, { req }) => req.__('validation.array_required', { field: req.__('fields.notes_field') }))
        .custom((notes, { req }) => {
            if (notes.length > 100) {
                throw new Error(req.__('validation.array_too_large', { field: req.__('fields.notes_field'), max: 100 }));
            }
            return true;
        }),
    body('notes.*.id')
        .optional()
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.note_id_field') })),
    body('notes.*.evidenceId')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.evidence_id_field') }))
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.evidence_id_field') }))
        .custom(existsInDb(Evidence)),
    body('notes.*.evidenceReviewId')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.evidence_review_id_field') }))
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.evidence_review_id_field') }))
        .custom(existsInDb(EvidenceReview)),
    body('notes.*.refNo')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.ref_no_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.ref_no_field') })),
    body('notes.*.pageNo')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.page_no_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.page_no_field') })),
    body('notes.*.contentAr')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.content_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.content_field') })),
    body('notes.*.contentEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.content_field') })),
    body('notes.*.responseAr')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.response_field') })),
    body('notes.*.responseEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.response_field') })),
    body('notes.*.status')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.status_field') }))
        .isIn(['closed', 'open'])
        .withMessage((value, { req }) => req.__('validation.invalid_enum', { field: req.__('fields.status_field') })),
    body('notes.*.revision')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.revision_field') }))
        .isInt()
        .withMessage((value, { req }) => req.__('validation.invalid_int', { field: req.__('fields.revision_field') })),
    body('commentAr')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.comment') })),
    body('commentEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.comment') })),
];

