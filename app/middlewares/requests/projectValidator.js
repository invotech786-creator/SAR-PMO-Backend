import { body } from 'express-validator';
import Project from '../../models/Project.js';
import { uniqueValidation } from '../../utils/customValidation.js';

export const validateAddProject = [
    body('nameAr')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.name_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.name_field') }))
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.name_field'), min: 0, max: 100 })
        ),
    body('nameEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.name_field') }))
        .trim()
        .isLength({ min: 0, max: 100 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.name_field'), min: 2, max: 100 })
        ),

    body('projectNo')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.project_no') }))
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.project_no') }))
        .custom(uniqueValidation(Project, 'projectNo')),

    body('consultantNameEn')
        .optional()
        .isString()
        .trim(),

    body('consultantNameAr')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.consultant_name') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.consultant_name') }))
        .trim(),

    body('owningEntity')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.owning_entity') }))
        .trim(),

    body('projectManager')
        .optional()
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.project_manager') })),

    body('startDate')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.start_date') }))
        .isISO8601()
        .toDate(),

    body('endDate')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.end_date') }))
        .isISO8601()
        .toDate(),

    body('plannedCompletionRate')
        .optional()
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.planned_completion') })),

    body('actualCompletionRate')
        .optional()
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.actual_completion') })),

    body('projectStatus')
        .optional()
        .isIn([0, 1, 2])
        .withMessage((value, { req }) => req.__('validation.invalid_option', { field: req.__('fields.project_status') })),

    body('expenseRate')
        .optional()
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.expense_rate') })),

    body('description')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.description_field') }))
        .trim(),
    body('contractValue')
        .optional()
        .isFloat()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.contract_value') })),

];

export const validateUpdateProject = [
    body('nameAr')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.name_field') }))
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.name_field'), min: 2, max: 100 })
        ),

    body('nameEn')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.name_field') }))
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.name_field'), min: 2, max: 100 })
        ),

    body('projectNo')
        .optional()
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.project_no') }))
        .custom(uniqueValidation(Project, 'projectNo')),

    body('owningEntity')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.owning_entity') }))
        .trim(),

    body('consultantNameEn')
        .optional()
        .isString()
        .trim(),

    body('consultantNameAr')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.consultant_name') }))
        .trim(),

    body('projectManager')
        .optional()
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.project_manager') })),

    body('startDate')
        .optional()
        .isISO8601()
        .toDate(),

    body('endDate')
        .optional()
        .isISO8601()
        .toDate(),

    body('plannedCompletionRate')
        .optional()
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.planned_completion') })),

    body('actualCompletionRate')
        .optional()
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.actual_completion') })),

    body('projectStatus')
        .optional()
        .isIn([0, 1, 2])
        .withMessage((value, { req }) => req.__('validation.invalid_option', { field: req.__('fields.project_status') })),

    body('expenseRate')
        .optional()
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.expense_rate') })),

    body('contractValue')
        .optional()
        .isFloat()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.contract_value') })),

    body('description')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.description_field') }))
        .trim(),
];
