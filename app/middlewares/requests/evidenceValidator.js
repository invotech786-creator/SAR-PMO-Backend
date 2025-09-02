import { body, param } from 'express-validator';
import Evidence from '../../models/Evidence.js';
import EvidenceCategory from '../../models/EvidenceCategory.js';
import { uniqueValidation } from '../../utils/customValidation.js';

// Add Evidence validation
export const validateAddEvidence = [
    body('titleAr')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.title') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.title') }))
        .trim()
        .isLength({ max: 1000 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.title'), min: 0, max: 200 })
        ),

    body('titleEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.title') }))
        .trim()
        .isLength({ max: 1000 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.title'), min: 0, max: 200 })
        ),

    body('parentId')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.parent') }))
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.parent') }))
        .custom(async (value, { req }) => {
            const parent = await EvidenceCategory.findById(value);
            if (!parent) {
                throw new Error(req.__('validation.not_found', { field: req.__('fields.parent') }));
            }
            return true;
        }),

    body('refNo')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.reference_number') }))
        .trim()
        .isLength({ min: 1, max: 50 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.reference_number'), min: 1, max: 50 })
        )
        .custom(uniqueValidation(Evidence, 'refNo')),

    body('descriptionAr')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.description') }))
        .trim()
        .isLength({ max: 1000 })
        .withMessage((value, { req }) =>
            req.__('validation.max_length', { field: req.__('fields.description'), max: 1000 })
        ),

    body('descriptionEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.description') }))
        .trim()
        .isLength({ max: 1000 })
        .withMessage((value, { req }) =>
            req.__('validation.max_length', { field: req.__('fields.description'), max: 1000 })
        ),

    body('percentage')
        .optional()
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.percentage') }))
        .isFloat({ min: 0, max: 100 })
        .withMessage((value, { req }) => req.__('validation.range', { field: req.__('fields.percentage'), min: 0, max: 100 })),
];

// Update Evidence validation
export const validateUpdateEvidence = [
    param('id')
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.evidence') })),

    body('titleAr')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.title') }))
        .trim()
        .isLength({ max: 1000 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.title'), min: 0, max: 200 })
        ),

    body('titleEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.title') }))
        .trim()
        .isLength({ max: 1000 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.title'), min: 0, max: 200 })
        ),

    body('descriptionAr')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.description') }))
        .trim()
        .isLength({ max: 1000 })
        .withMessage((value, { req }) =>
            req.__('validation.max_length', { field: req.__('fields.description'), max: 1000 })
        ),

    body('descriptionEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.description') }))
        .trim()
        .isLength({ max: 1000 })
        .withMessage((value, { req }) =>
            req.__('validation.max_length', { field: req.__('fields.description'), max: 1000 })
        ),

    body('percentage')
        .optional()
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.percentage') }))
        .isFloat({ min: 0, max: 100 })
        .withMessage((value, { req }) => req.__('validation.range', { field: req.__('fields.percentage'), min: 0, max: 100 })),

    body('status')
        .optional()
        .isInt({ min: 0, max: 6 })
        .withMessage((value, { req }) => req.__('validation.invalid_status')),
];

// Update Evidence Status validation
export const validateUpdateEvidenceStatus = [
    param('id')
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.evidence') })),

    body('status')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.status') }))
        .isInt({ min: 0, max: 6 })
        .withMessage((value, { req }) => req.__('validation.invalid_status')),
];

// Get Evidence by ID validation
export const validateGetEvidenceById = [
    param('id')
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.evidence') }))
];

// Delete Evidence validation
export const validateDeleteEvidence = [
    param('id')
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.evidence') }))
];