import { body } from 'express-validator';
import AttachmentType from '../../models/EvidenceReviewAttachmentType.js';
import { uniqueValidation } from '../../utils/customValidation.js';

// Add AttachmentType validation
export const validateAddAttachmentType = [
    body('nameEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.name_field') }))
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.name_field'), min: 2, max: 100 })
        )
        .custom(uniqueValidation(AttachmentType, 'nameEn')),
    body('nameAr')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.name_field') }))
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.name_field'), min: 2, max: 100 })
        )
        .custom(uniqueValidation(AttachmentType, 'nameAr')),
];

// Update AttachmentType validation
export const validateUpdateAttachmentType = [
    body('nameEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.name_field') }))
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.name_field'), min: 2, max: 100 })
        )
        .custom(uniqueValidation(AttachmentType, 'nameEn')),
    body('nameAr')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.name_field') }))
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.name_field'), min: 2, max: 100 })
        )
        .custom(uniqueValidation(AttachmentType, 'nameAr')),
];
