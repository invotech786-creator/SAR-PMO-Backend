import { body } from 'express-validator';
import { uniqueValidation, existsInDb } from '../../utils/customValidation.js';
import MeetingProcess from '../../models/MeetingProcess.js';

export const validateAddMeetingProcess = [
    body('nameAr')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.meeting_process_name_field') }))
        .isLength({ min: 2, max: 50 })
        .withMessage((value, { req }) => req.__('validation.length_between', { field: req.__('fields.meeting_process_name_field'), min: 2, max: 50 }))
        .matches(/^[a-zA-Z0-9_-]+$/)
        .withMessage((value, { req }) => req.__('validation.invalid_format', { field: req.__('fields.meeting_process_name_field') }))
        .custom(uniqueValidation(MeetingProcess, 'name')),
    body('nameEn')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.meeting_process_name_field') }))
        .isLength({ min: 2, max: 50 })
        .withMessage((value, { req }) => req.__('validation.length_between', { field: req.__('fields.meeting_process_name_field'), min: 2, max: 50 }))
        .matches(/^[a-zA-Z0-9_-]+$/)
        .withMessage((value, { req }) => req.__('validation.invalid_format', { field: req.__('fields.meeting_process_name_field') }))
        .custom(uniqueValidation(MeetingProcess, 'nameEn')),
];

export const validateUpdateMeetingProcess = [
    body('nameAr')
        .optional()
        .isLength({ min: 2, max: 50 })
        .withMessage((value, { req }) => req.__('validation.length_between', { field: req.__('fields.meeting_process_name_field'), min: 2, max: 50 }))
        .matches(/^[a-zA-Z0-9_-]+$/)
        .withMessage((value, { req }) => req.__('validation.invalid_format', { field: req.__('fields.meeting_process_name_field') }))
        .custom(uniqueValidation(MeetingProcess, 'name')),
    body('nameEn')
        .optional()
        .isLength({ min: 2, max: 50 })
        .withMessage((value, { req }) => req.__('validation.length_between', { field: req.__('fields.meeting_process_name_field'), min: 2, max: 50 }))
        .matches(/^[a-zA-Z0-9_-]+$/)
        .withMessage((value, { req }) => req.__('validation.invalid_format', { field: req.__('fields.meeting_process_name_field') }))
        .custom(uniqueValidation(MeetingProcess, 'nameEn'))
];