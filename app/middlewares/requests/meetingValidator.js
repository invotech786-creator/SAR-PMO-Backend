// validators/meetingValidator.js
import { body } from 'express-validator';
import { existsInDb, startTimeBeforeEndTime } from '../../utils/customValidation.js';
import Company from '../../models/Company.js';
import Location from '../../models/Location.js';
import User from '../../models/User.js';

export const validateAddMeeting = [
    body('title.ar')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.title_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.title_field') }))
        .isLength({ min: 3, max: 200 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.title_field'), min: 3, max: 200 })
        ),
    body('title.en')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.title_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.title_field') }))
        .isLength({ min: 3, max: 200 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.title_field'), min: 3, max: 200 })
        ),

    body('purpose.ar')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.purpose_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.purpose_field') }))
        .isLength({ min: 3, max: 500 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.purpose_field'), min: 3, max: 500 })
        ),

    body('purpose.en')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.purpose_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.purpose_field') }))
        .isLength({ min: 3, max: 500 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.purpose_field'), min: 3, max: 500 })
        ),

    body('date')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.date_field') }))
        .isISO8601()
        .toDate()
        .withMessage((value, { req }) => req.__('validation.invalid_date')),

    body('startTime')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.start_time_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.start_time_field') }))
        .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
        .withMessage((value, { req }) => req.__('validation.invalid_time', { field: req.__('fields.start_time_field') })),

    body('endTime')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.end_time_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.end_time_field') }))
        .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
        .withMessage((value, { req }) => req.__('validation.invalid_time', { field: req.__('fields.end_time_field') }))
        .custom((value, { req }) => startTimeBeforeEndTime(req.body.startTime, value)),

    body('organizerId')
        .notEmpty()
        .isMongoId()
        .custom(existsInDb(Company))
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.organizer_field') })),

    body('locationId')
        .notEmpty()
        .isMongoId()
        .custom(existsInDb(Location),)
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.location_field') })),

    body('meetingAgenda')
        .optional()
        .isArray({ min: 0 })
        .withMessage((value, { req }) => req.__('validation.array_required', { field: req.__('fields.agenda_field') })),

    body('meetingAgenda.*.ar')
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_item_array', { field: req.__('fields.agenda_field') })),

    body('meetingAgenda.*.en')
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_item_array', { field: req.__('fields.agenda_field') })),

    body('previousProcesses')
        .optional()
        .isArray({ min: 0 })
        .withMessage((value, { req }) => req.__('validation.invalid_array', { field: req.__('fields.previous_processes_field') })),

    body('previousProcesses.*.previousProcesses')
        .optional()
        // .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.previous_process_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.previous_process_field') })),

    body('previousProcesses.*.deliver_date')
        .optional()
        // .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.deliver_date') }))
        .isISO8601()
        .toDate()
        .withMessage((value, { req }) => req.__('validation.invalid_date')),

    body('previousProcesses.*.status')
        .optional()
        // .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.status_field') }))
        .isIn(['pending', 'in_progress', 'late', 'done'])
        .withMessage((value, { req }) => req.__('validation.invalid_enum', { field: req.__('fields.status_field') })),

    body('previousProcesses.*.company')
        .optional()
        // .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.company_field') }))
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.company_field') })),

    body('processes')
        .optional()
        .isArray({ min: 0 })
        .withMessage((value, { req }) => req.__('validation.invalid_array', { field: req.__('fields.processes_field') })),

    body('processes.*.process')
        .optional()
        // .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.process_field') }))
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.process_field') })),

    body('processes.*.deliver_date')
        .optional()
        // .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.deliver_date') }))
        .isISO8601()
        .toDate()
        .withMessage((value, { req }) => req.__('validation.invalid_date')),

    body('processes.*.status')
        .optional()
        // .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.status_field') }))
        .isIn(['pending', 'in_progress', 'late', 'done'])
        .withMessage((value, { req }) => req.__('validation.invalid_enum', { field: req.__('fields.status_field') })),

    body('processes.*.company')
        .optional()
        // .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.company_field') }))
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.company_field') })),

    body('discussion_subjects')
        .optional()
        .isArray({ min: 0 })
        .withMessage((value, { req }) => req.__('validation.array_required', { field: req.__('fields.discussion_subjects_field') })),

    body('discussion_subjects.*.ar')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_item_array', { field: req.__('fields.discussion_subjects_field') })),

    body('discussion_subjects.*.en')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_item_array', { field: req.__('fields.discussion_subjects_field') })),

    body('participants')
        .optional()
        .isArray({ min: 0 })
        .withMessage((value, { req }) => req.__('validation.array_required', { field: req.__('fields.participants_field') })),

    body('participants.*.user')
        .notEmpty()
        .withMessage((value, { req }) => req.__('validation.required', { field: req.__('fields.user_field') }))
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.user_field') })),


    body('participants.*.status')
        .optional()
        .isIn(['confirmed', 'not_confirmed', 'declined', 'tentative'])
        .withMessage((value, { req }) => req.__('validation.invalid_enum', { field: req.__('fields.status_field') })),

    body('createdBy')
        .optional()
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.created_by_field') }))
        .custom(existsInDb(User)),

    body('modifiedBy')
        .optional()
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.modified_by_field') }))
        .custom(existsInDb(User)),

    body('status')
        .optional()
        .isIn(['confirmed', 'not_confirmed'])
        .withMessage((value, { req }) => req.__('validation.invalid_enum', { field: req.__('fields.meeting_status_field') }))
];


export const validateUpdateMeeting = [
    body('title.ar')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.title_field') }))
        .isLength({ min: 3, max: 200 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.title_field'), min: 3, max: 200 })
        ),
    body('title.en')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.title_field') }))
        .isLength({ min: 3, max: 200 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.title_field'), min: 3, max: 200 })
        ),

    body('purpose.ar')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.purpose_field') }))
        .isLength({ min: 3, max: 500 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.purpose_field'), min: 3, max: 500 })
        ),

    body('purpose.en')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.purpose_field') }))
        .isLength({ min: 3, max: 500 })
        .withMessage((value, { req }) =>
            req.__('validation.length_between', { field: req.__('fields.purpose_field'), min: 3, max: 500 })
        ),

    body('date')
        .optional()
        .isISO8601()
        .toDate()
        .withMessage((value, { req }) => req.__('validation.invalid_date')),

    body('startTime')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.start_time_field') }))
        .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
        .withMessage((value, { req }) => req.__('validation.invalid_time', { field: req.__('fields.start_time_field') })),

    body('endTime')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.end_time_field') }))
        .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
        .withMessage((value, { req }) => req.__('validation.invalid_time', { field: req.__('fields.end_time_field') }))
        .custom(startTimeBeforeEndTime('startTime')),

    body('organizerId')
        .optional()
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.organizer_field') }))
        .custom(existsInDb(Company)),

    body('locationId')
        .optional()
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.location_field') }))
        .custom(existsInDb(Location)),

    body('meetingAgenda')
        .optional()
        .isArray({ min: 0 })
        .withMessage((value, { req }) => req.__('validation.array_required', { field: req.__('fields.agenda_field') })),

    body('meetingAgenda.*.ar')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_item_array', { field: req.__('fields.agenda_field') })),

    body('meetingAgenda.*.en')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_item_array', { field: req.__('fields.agenda_field') })),

    body('previousProcesses')
        .optional()
        .isArray({ min: 0 })
        .withMessage((value, { req }) => req.__('validation.invalid_array', { field: req.__('fields.previous_processes_field') })),

    body('previousProcesses.*.previousProcesses')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.previous_process_field') })),

    body('previousProcesses.*.deliver_date')
        .optional()
        .isISO8601()
        .toDate()
        .withMessage((value, { req }) => req.__('validation.invalid_date')),

    body('previousProcesses.*.status')
        .optional()
        .isIn(['pending', 'in_progress', 'late', 'done'])
        .withMessage((value, { req }) => req.__('validation.invalid_enum', { field: req.__('fields.status_field') })),

    body('previousProcesses.*.company')
        .optional()
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.company_field') })),

    body('processes')
        .optional()
        .isArray({ min: 0 })
        .withMessage((value, { req }) => req.__('validation.invalid_array', { field: req.__('fields.processes_field') })),

    body('processes.*.process')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_string', { field: req.__('fields.process_field') })),

    body('processes.*.deliver_date')
        .optional()
        .isISO8601()
        .toDate()
        .withMessage((value, { req }) => req.__('validation.invalid_date')),

    body('processes.*.status')
        .optional()
        .isIn(['pending', 'in_progress', 'late', 'done'])
        .withMessage((value, { req }) => req.__('validation.invalid_enum', { field: req.__('fields.status_field') })),

    body('processes.*.company')
        .optional()
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.company_field') })),

    body('discussion_subjects')
        .optional()
        .isArray({ min: 0 })
        .withMessage((value, { req }) => req.__('validation.array_required', { field: req.__('fields.discussion_subjects_field') })),

    body('discussion_subjects.*.ar')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_item_array', { field: req.__('fields.discussion_subjects_field') })),

    body('discussion_subjects.*.en')
        .optional()
        .isString()
        .withMessage((value, { req }) => req.__('validation.invalid_item_array', { field: req.__('fields.discussion_subjects_field') })),

    body('participants')
        .optional()
        .isArray({ min: 0 })
        .withMessage((value, { req }) => req.__('validation.array_required', { field: req.__('fields.participants_field') })),

    body('participants.*.user')
        .optional()
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.user_field') })),


    body('participants.*.status')
        .optional()
        .isIn(['confirmed', 'not_confirmed', 'declined', 'tentative'])
        .withMessage((value, { req }) => req.__('validation.invalid_enum', { field: req.__('fields.status_field') })),

    body('createdBy')
        .optional()
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.created_by_field') }))
        .custom(existsInDb(User)),

    body('modifiedBy')
        .optional()
        .isMongoId()
        .withMessage((value, { req }) => req.__('validation.invalid_id', { field: req.__('fields.modified_by_field') }))
        .custom(existsInDb(User)),

    body('status')
        .optional()
        .isIn(['confirmed', 'not_confirmed'])
        .withMessage((value, { req }) => req.__('validation.invalid_enum', { field: req.__('fields.meeting_status_field') }))
];
