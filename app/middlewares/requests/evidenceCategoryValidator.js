// validators/evidenceCategoryValidator.js
import { body, param } from 'express-validator';
import { existsInDb } from '../../utils/customValidation.js';
import EvidenceCategory from '../../models/EvidenceCategory.js';

export const validateAddEvidenceCategory = [
    body('titleAr')
        .notEmpty().withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.title_field') }))
        .isString().withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.title_field') })),
    body('titleEn')
        .optional()
        .isString().withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.title_field') })),
    body('refNo')
        .optional()
        .isString().withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.ref_no_field') })),
    body('parentId')
        .optional()
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.category') }))
        .custom(existsInDb(EvidenceCategory)),
    body('isCategory')
        .notEmpty().withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.is_category') }))
        .isBoolean().withMessage((value, { req }) => req.__('validation.must_be_boolean', { field: req.__('fields.is_category') })),
    body('percentage')
        .optional()
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.percentage') }))
        .isFloat({ min: 0, max: 100 })
        .withMessage((value, { req }) => req.__('validation.range', { field: req.__('fields.percentage'), min: 0, max: 100 })),

];
export const validateUpdateEvidenceCategory = [
    body('titleAr')
        .notEmpty().withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.title_field') }))
        .isString().withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.title_field') })),
    body('titleEn')
        .optional()
        .isString().withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.title_field') })),
    body('refNo')
        .optional()
        .isString().withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.ref_no_field') })),
    body('parentId')
        .optional()
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.category') })),
    body('percentage')
        .optional()
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.percentage') }))
        .isFloat({ min: 0, max: 100 })
        .withMessage((value, { req }) => req.__('validation.range', { field: req.__('fields.percentage'), min: 0, max: 100 })),
];

export const validateDeleteEvidenceCategory = [
    param('id')
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.category') }))
];
