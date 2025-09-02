import { body } from 'express-validator';

export const validateAddFinancialAbstract = [
    body('abstractNo')
        .optional()
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.abstract_no') })),

    body('startDate')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.start_date') }))
        .isISO8601()
        .withMessage((value, { req }) => req.__('validation.invalid_date', { field: req.__('fields.start_date') })),

    body('endDate')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.end_date') }))
        .isISO8601()
        .withMessage((value, { req }) => req.__('validation.invalid_date', { field: req.__('fields.end_date') })),

    body('AbstractValueWithoutVat')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.abstract_value_without_vat') }))
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.abstract_value_without_vat') })),

    body('AbstractValueWithVat')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.abstract_value_with_vat') }))
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.abstract_value_with_vat') })),

    body('vatValue')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.vat_value') }))
        .isNumeric()
        .withMessage((value, { req }) => req.__('validation.invalid_number', { field: req.__('fields.vat_value') })),

    body('status')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.status') }))
        .trim()
        .isIn(['under_request', 'approval', 'approved_and_pending_disbursement', 'pending_approval', 'disbursed'])
        .withMessage((value, { req }) => req.__('validation.invalid_status'))

];