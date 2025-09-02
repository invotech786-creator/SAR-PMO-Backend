
// Validation middleware
import { body } from 'express-validator';

export const validateAddRisk = [
    body('nameAr')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.nameAr') }))
        .trim()
        .isLength({ min: 1, max: 255 })
        .withMessage('Arabic name must be between 1 and 255 characters'),

    body('nameEn')
        .optional()
        .trim()
        .isLength({ min: 1, max: 255 })
        .withMessage('English name must be between 1 and 255 characters'),

    body('descriptionAr')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.description') }))
        .trim()
        .isLength({ max: 1000 })
        .withMessage('Arabic description must not exceed 1000 characters'),

    body('descriptionEn')
        .optional()
        .trim()
        .isLength({ max: 1000 })
        .withMessage('English description must not exceed 1000 characters'),

    body('category')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.category') }))
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Category must be between 1 and 100 characters'),

    body('source')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.source') }))
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Source must be between 1 and 100 characters'),

    body('effectField')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.effect_field') }))
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Effect field must be between 1 and 100 characters'),

    body('effect')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.effect') }))
        .trim()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.effect') })),
    body('probability')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.probability') }))
        .trim()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.probability') })),

    body('expectedDate')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.expected_date') }))
        .isISO8601()
        .withMessage('Expected date must be a valid date'),

    body('riskManagementStrategy')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.risk_management_strategy') }))
        .trim()
        .isLength({ max: 1000 })
        .withMessage('Risk management strategy must not exceed 1000 characters'),

    body('procedures')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.procedures') }))
        .trim()
        .isLength({ max: 1000 })
        .withMessage('Procedures must not exceed 1000 characters'),

    body('status')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.status') }))
        .trim()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.status') })),

    body('comments')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.comments') }))
        .trim()
        .isLength({ max: 500 })
        .withMessage('Comments must not exceed 500 characters')
];