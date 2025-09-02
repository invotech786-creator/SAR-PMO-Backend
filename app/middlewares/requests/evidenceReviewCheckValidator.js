import { body } from 'express-validator';
import { existsInDb } from '../../utils/customValidation.js';
import EvidenceReview from '../../models/EvidenceReview.js';
import Evidence from '../../models/Evidence.js';

export const validateAddReviewCheck = [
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
    body('recommendationStatus')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.recommendation') }))
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.recommendation') })),
    body('revision')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.revision_field') }))
        .isInt()
        .withMessage((value, { req }) => req.__('validation.invalid_int', { field: req.__('fields.revision_field') }))
]

export const validateUpdateReviewCheck = [
    body('recommendationStatus')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.recommendation') }))
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.recommendation') })),
    body('revision')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.revision_field') }))
        .isInt()
        .withMessage((value, { req }) => req.__('validation.invalid_int', { field: req.__('fields.revision_field') }))
]