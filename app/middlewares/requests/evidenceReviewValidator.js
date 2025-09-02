import { body } from 'express-validator';
import { existsInDb } from '../../utils/customValidation.js';
import Evidence from '../../models/Evidence.js';
import EvidenceReviewAttachmentType from '../../models/EvidenceReviewAttachmentType.js';

export const validateAddReview = [
    body('evidenceId')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.evidence_id_field') }))
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.evidence_id_field') }))
        .custom(existsInDb(Evidence)),
    body('responseAr')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.response_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.content_field') })),
    body('responseEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.content_field') })),
    body('evidenceReviewAttachmentTypeId')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.evidence_attachment_type_id_field') }))
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.evidence_attachment_type_id_field') }))
        .custom(existsInDb(EvidenceReviewAttachmentType)),

]



export const validateUpdateReviewBeforeStatusChange = [
    body('responseAr')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.response_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.content_field') })),
    body('responseEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.content_field') })),
    body('evidenceReviewAttachmentTypeId')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.evidence_attachment_type_id_field') }))
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.evidence_attachment_type_id_field') }))
        .custom(existsInDb(EvidenceReviewAttachmentType)),
] 

export const validateUpdateReviewVersion = [
    body('responseAr')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.response_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.content_field') })),
    body('responseEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.content_field') })),
    body('evidenceReviewAttachmentTypeId')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.evidence_attachment_type_id_field') }))
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.evidence_attachment_type_id_field') }))
        .custom(existsInDb(EvidenceReviewAttachmentType)),
] 
