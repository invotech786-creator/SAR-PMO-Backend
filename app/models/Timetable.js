import mongoose from 'mongoose';
import { projectPlugin } from '../middlewares/projectMiddleware.js';
import RevisionModel from '../classes/RevisionModel.js';

const { Schema } = mongoose;

// -------------------- Sub Schemas --------------------

// Custom Properties
const CustomPropertiesSchema = new Schema({}, { strict: false });

// Custom Fields
const CustomFieldSchema = new Schema({
  field_type_class: String,
  field_type: String,
  field_alias: String
}, { _id: false });

// Calendar Hours
const CalendarHourSchema = new Schema({
  from: String,
  to: String
}, { _id: false });

// Calendar Day
const CalendarDaySchema = new Schema({
  type: { type: String },
  hours: [CalendarHourSchema]
}, { _id: false });

// Calendar Exceptions
const CalendarExceptionSchema = new Schema({
  from: Date,
  to: Date,
  type: String
}, { _id: false });

// Calendar
const CalendarSchema = new Schema({
  unique_id: Number,
  parent_unique_id: Number,
  name: String,
  type: String,
  personal: Boolean,
  sunday: CalendarDaySchema,
  monday: CalendarDaySchema,
  tuesday: CalendarDaySchema,
  wednesday: CalendarDaySchema,
  thursday: CalendarDaySchema,
  friday: CalendarDaySchema,
  saturday: CalendarDaySchema,
  exceptions: [CalendarExceptionSchema]
}, { _id: false });

// Resource Availability
const AvailabilitySchema = new Schema({
  start: Date,
  end: Date,
  units: Number
}, { _id: false });

// Resource
const ResourceSchema = new Schema({
  max_units: Number,
  accrue_at: String,
  workgroup: String,
  type: String,
  created: Date,
  budget: Boolean,
  guid: String,
  active: Boolean,
  booking_type: String,
  calendar_unique_id: Number,
  calculate_costs_from_units: Boolean,
  default_units: Number,
  availability_table: [AvailabilitySchema]
}, { _id: false });

// Task
const TaskSchema = new Schema({
  start: Date,
  leveling_delay_units: String,
  cost: Number,
  baseline_cost: Number,
  actual_cost: Number,
  remaining_cost: Number,
  name: String,
  wbs: String,
  constraint_type: String,
  critical: Boolean,
  priority: Number,
  baseline_duration: Number,
  actual_duration: Number,
  duration: Number,
  remaining_duration: Number,
  percent_complete: Number,
  early_start: Date,
  early_finish: Date,
  late_start: Date,
  late_finish: Date,
  actual_start: Date,
  baseline_start: Date,
  baseline_finish: Date,
  text5: String,
  unique_id: Number,
  summary: Boolean,
  created: Date,
  resume: Date,
  stop: Date,
  outline_number: String,
  type: String,
  fixed_cost_accrual: String,
  leveling_can_split: Boolean,
  level_assignments: Boolean,
  complete_through: Date,
  guid: String,
  active: Boolean,
  baseline_estimated_duration: Number,
  baseline_estimated_start: Date,
  baseline_estimated_finish: Date,
  baseline_fixed_cost_accrual: String,
  scheduled_duration: Number,
  scheduled_finish: Date,
  scheduled_start: Date,
  recalc_outline_codes: Boolean,
  expanded: Boolean,
  finish: Date,
  activity_percent_complete: Number,
  predecessors: [Schema.Types.Mixed],
  successors: [Schema.Types.Mixed]
}, { _id: false });

// Assignment
const AssignmentSchema = new Schema({
  start: Date,
  actual_work: Number,
  assignment_units: Number,
  work: Number,
  baseline_start: Date,
  actual_start: Date,
  baseline_finish: Date,
  unique_id: Number,
  task_unique_id: Number,
  regular_work: Number,
  percent_work_complete: Number,
  work_variance: Number,
  created: Date,
  guid: String,
  resume: Date,
  stop: Date,
  rate_source: String,
  calculate_costs_from_units: Boolean,
  remaining_assignment_units: Number,
  finish: Date
}, { _id: false });

// -------------------- Main Timetable Schema --------------------
const TimetableSchema = new Schema({
  property_values: {
    type: Map,
    of: Schema.Types.Mixed // This lets you store all the project-level settings dynamically
  },
  custom_properties: CustomPropertiesSchema,
  custom_fields: [CustomFieldSchema],
  calendars: [CalendarSchema],
  resources: [ResourceSchema],
  tasks: [TaskSchema],
  assignments: [AssignmentSchema],
  importedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  importedAt: { type: Date, default: Date.now },
  importedFrom: { type: String, required: true },
  rawXml: { type: String, select: false }
});

TimetableSchema.plugin(projectPlugin);

RevisionModel.addRevisionHooks(TimetableSchema, 'Timetable');

export default mongoose.model('Timetable', TimetableSchema);
