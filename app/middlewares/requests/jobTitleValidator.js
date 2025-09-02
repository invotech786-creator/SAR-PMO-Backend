import { body } from 'express-validator';
import JobTitle from '../../models/JobTitle.js';
import { uniqueValidation } from '../../utils/customValidation.js';

// Add JobTitle validation
export const validateAddJobTitle = [
    body('nameEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.name_field') }))
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.name_field'), min: 2, max: 100 })
        )
        .custom(uniqueValidation(JobTitle, 'nameEn')),
    body('nameAr')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.name_field') }))
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.name_field'), min: 2, max: 100 })
        )
        .custom(uniqueValidation(JobTitle, 'nameAr')),
];

// Update JobTitle validation
export const validateUpdateJobTitle = [
    body('nameEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.name_field') }))
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage((value, { req }) => req.__('validation.length_between', { field: req.__('fields.name_field'), min: 2, max: 100 }))
        .custom(uniqueValidation(JobTitle, 'nameEn')),
    body('nameAr')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.name_field') }))
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage((value, { req }) => req.__('validation.length_between', { field: req.__('fields.name_field'), min: 2, max: 100 }))
        .custom(uniqueValidation(JobTitle, 'nameAr')),
];
