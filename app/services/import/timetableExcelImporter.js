import Papa from 'papaparse';
import * as XLSX from 'xlsx';


export default class TimetableExcelImporter {
    // constructor() {
    //     // Define required fields for validation
    //     this.requiredFields = [
    //     ];

    //     // Define optional fields that can be imported
    //     this.optionalFields = [
    //         'start',
    //         'cost',
    //         'baseline_cost',
    //         'actual_cost',
    //         'remaining_cost',
    //         'name',
    //         'wbs',
    //         'constraint_type',
    //         'baseline_duration',
    //         'actual_duration',
    //         'percent_complete',
    //         'baseline_start',
    //         'baseline_finish',
    //         'unique_id',
    //         'guid',
    //         'active',
    //         'baseline_estimated_duration',
    //         'baseline_estimated_start',
    //         'baseline_estimated_finish',
    //         'critical',
    //         'priority',
    //         'duration',
    //         'remaining_duration',
    //         'early_start',
    //         'early_finish',
    //         'late_start',
    //         'late_finish',
    //         'actual_start',
    //         'text5',
    //         'created',
    //         'resume',
    //         'stop',
    //         'outline_number',
    //         'complete_through',
    //         'baseline_fixed_cost_accrual',
    //         'scheduled_duration',
    //         'scheduled_finish',
    //         'scheduled_start',
    //         'finish',
    //         'activity_percent_complete'
    //     ];

    //     this.allValidFields = [...this.requiredFields, ...this.optionalFields];
    // }


    // validateRow(row, rowIndex) {
    //     const errors = [];
    //     const warnings = [];

    //     // Check for required fields
    //     this.requiredFields.forEach(field => {
    //         if (row[field] === undefined || row[field] === null || row[field] === '') {
    //             errors.push(`Row ${rowIndex}: Missing required field '${field}'`);
    //         }
    //     });

    //     // Validate data types and formats
    //     if (row.cost !== undefined && row.cost !== null && row.cost !== '') {
    //         const cost = parseFloat(row.cost);
    //         if (isNaN(cost) || cost < 0) {
    //             errors.push(`Row ${rowIndex}: Invalid cost value '${row.cost}' - must be a non-negative number`);
    //         }
    //     }

    //     if (row.baseline_cost !== undefined && row.baseline_cost !== null && row.baseline_cost !== '') {
    //         const baselineCost = parseFloat(row.baseline_cost);
    //         if (isNaN(baselineCost) || baselineCost < 0) {
    //             errors.push(`Row ${rowIndex}: Invalid baseline_cost value '${row.baseline_cost}' - must be a non-negative number`);
    //         }
    //     }

    //     if (row.actual_cost !== undefined && row.actual_cost !== null && row.actual_cost !== '') {
    //         const actualCost = parseFloat(row.actual_cost);
    //         if (isNaN(actualCost) || actualCost < 0) {
    //             errors.push(`Row ${rowIndex}: Invalid actual_cost value '${row.actual_cost}' - must be a non-negative number`);
    //         }
    //     }

    //     if (row.remaining_cost !== undefined && row.remaining_cost !== null && row.remaining_cost !== '') {
    //         const remainingCost = parseFloat(row.remaining_cost);
    //         if (isNaN(remainingCost) || remainingCost < 0) {
    //             errors.push(`Row ${rowIndex}: Invalid remaining_cost value '${row.remaining_cost}' - must be a non-negative number`);
    //         }
    //     }

    //     if (row.percent_complete !== undefined && row.percent_complete !== null && row.percent_complete !== '') {
    //         const percentComplete = parseFloat(row.percent_complete);
    //         if (isNaN(percentComplete) || percentComplete < 0 || percentComplete > 100) {
    //             errors.push(`Row ${rowIndex}: Invalid percent_complete value '${row.percent_complete}' - must be between 0 and 100`);
    //         }
    //     }

    //     // Validate date fields
    //     const dateFields = ['start', 'baseline_start', 'baseline_finish', 'baseline_estimated_start', 'baseline_estimated_finish'];
    //     dateFields.forEach(field => {
    //         if (row[field] && row[field] !== '') {
    //             const date = new Date(row[field]);
    //             if (isNaN(date.getTime())) {
    //                 errors.push(`Row ${rowIndex}: Invalid date format for '${field}': '${row[field]}'`);
    //             }
    //         }
    //     });

    //     // Validate duration fields (should be positive numbers)
    //     const durationFields = ['baseline_duration', 'actual_duration', 'baseline_estimated_duration'];
    //     durationFields.forEach(field => {
    //         if (row[field] !== undefined && row[field] !== null && row[field] !== '') {
    //             const duration = parseFloat(row[field]);
    //             if (isNaN(duration) || duration < 0) {
    //                 errors.push(`Row ${rowIndex}: Invalid ${field} value '${row[field]}' - must be a non-negative number`);
    //             }
    //         }
    //     });

    //     // Validate boolean fields
    //     if (row.active !== undefined && row.active !== null && row.active !== '') {
    //         const activeValue = row.active.toString().toLowerCase();
    //         if (!['true', 'false', '1', '0', 'yes', 'no'].includes(activeValue)) {
    //             errors.push(`Row ${rowIndex}: Invalid active value '${row.active}' - must be true/false, 1/0, or yes/no`);
    //         }
    //     }

    //     // Validate GUID format (basic check)
    //     if (row.guid && row.guid !== '') {
    //         const guidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    //         if (!guidPattern.test(row.guid)) {
    //             warnings.push(`Row ${rowIndex}: GUID '${row.guid}' may not be in standard format`);
    //         }
    //     }

    //     // Check for unknown fields
    //     Object.keys(row).forEach(field => {
    //         if (!this.allValidFields.includes(field)) {
    //             warnings.push(`Row ${rowIndex}: Unknown field '${field}' will be ignored`);
    //         }
    //     });

    //     return {
    //         isValid: errors.length === 0,
    //         errors,
    //         warnings
    //     };
    // }

    // /**
    //  * Clean and normalize row data
    //  */
    // cleanRow(row) {
    //     const cleanedRow = {};

    //     // Only include valid fields
    //     this.allValidFields.forEach(field => {
    //         if (row.hasOwnProperty(field)) {
    //             let value = row[field];

    //             // Convert empty strings to null
    //             if (value === '') {
    //                 value = null;
    //             }

    //             // Convert boolean-like values
    //             if (field === 'active' && value !== null) {
    //                 const activeValue = value.toString().toLowerCase();
    //                 if (['true', '1', 'yes'].includes(activeValue)) {
    //                     value = true;
    //                 } else if (['false', '0', 'no'].includes(activeValue)) {
    //                     value = false;
    //                 }
    //             }

    //             // Convert numeric fields
    //             const numericFields = ['cost', 'baseline_cost', 'actual_cost', 'remaining_cost',
    //                 'baseline_duration', 'actual_duration', 'percent_complete',
    //                 'baseline_estimated_duration', 'priority', 'duration', 'remaining_duration'];
    //             if (numericFields.includes(field) && value !== null) {
    //                 const numValue = parseFloat(value);
    //                 if (!isNaN(numValue)) {
    //                     value = numValue;
    //                 }
    //             }

    //             // Convert date fields
    //             const dateFields = ['start', 'baseline_start', 'baseline_finish', 'baseline_estimated_start',
    //                 'baseline_estimated_finish', 'early_start', 'early_finish', 'late_start',
    //                 'late_finish', 'actual_start', 'created', 'resume', 'stop', 'complete_through',
    //                 'scheduled_finish', 'scheduled_start', 'finish'];
    //             if (dateFields.includes(field) && value !== null) {
    //                 const date = new Date(value);
    //                 if (!isNaN(date.getTime())) {
    //                     value = date;
    //                 }
    //             }

    //             cleanedRow[field] = value;
    //         }
    //     });

    //     return cleanedRow;
    // }

    // async importCSV(file) {
    //     try {
    //         const csvContent = file.buffer.toString('utf8');
    //         const result = Papa.parse(csvContent, {
    //             header: true,
    //             dynamicTyping: false, // Keep as strings initially for validation
    //             skipEmptyLines: true,
    //             delimitersToGuess: [',', '\t', ';', '|'],
    //             transformHeader: header => header.trim().toLowerCase().replace(/\s+/g, '_')
    //         });

    //         if (result.errors.length > 0) {
    //             console.warn('CSV parsing errors:', result.errors);
    //         }

    //         // Validate and clean data
    //         const validationResults = {
    //             errors: [],
    //             warnings: [],
    //             validRows: 0,
    //             invalidRows: 0,
    //             totalRows: result.data.length
    //         };

    //         const cleanedTasks = [];

    //         result.data.forEach((row, index) => {
    //             const validation = this.validateRow(row, index + 1);

    //             validationResults.errors.push(...validation.errors);
    //             validationResults.warnings.push(...validation.warnings);

    //             if (validation.isValid) {
    //                 validationResults.validRows++;
    //                 cleanedTasks.push(this.cleanRow(row));
    //             } else {
    //                 validationResults.invalidRows++;
    //             }
    //         });

    //         // Generate XML representation of CSV data
    //         const rawXml = this.generateXmlFromTasks(cleanedTasks, 'CSV');

    //         return {
    //             // success: validationResults.errors.length === 0,
    //             // parsedJson: {
    //             //     tasks: cleanedTasks,
    //             //     validation: validationResults,
    //             //     meta: {
    //             //         ...result.meta,
    //             //         fileType: 'CSV',
    //             //         fileName: file.originalname || 'unknown'
    //             //     }
    //             // },
    //             parsedJson: { tasks: cleanedTasks }, // Keep for backward compatibility
    //             rawXml,
    //             // validation: validationResults,
    //             // meta: {
    //             //     ...result.meta,
    //             //     fileType: 'CSV',
    //             //     fileName: file.originalname || 'unknown'
    //             // }
    //         };
    //     } catch (error) {
    //         throw new Error(`CSV parsing failed: ${error.message}`);
    //     }
    // }

    // async importExcel(file) {
    //     try {
    //         const workbook = XLSX.read(file.buffer, { type: 'buffer' });
    //         const result = {
    //             sheets: {},
    //             validation: {
    //                 errors: [],
    //                 warnings: [],
    //                 validRows: 0,
    //                 invalidRows: 0,
    //                 totalRows: 0
    //             },
    //             meta: {
    //                 fileType: file.originalname?.endsWith('.xls') ? 'XLS' : 'XLSX',
    //                 fileName: file.originalname || 'unknown',
    //                 sheetNames: workbook.SheetNames
    //             }
    //         };

    //         // Process each worksheet
    //         workbook.SheetNames.forEach(sheetName => {
    //             const worksheet = workbook.Sheets[sheetName];
    //             const rawData = XLSX.utils.sheet_to_json(worksheet, {
    //                 raw: false, // Keep as strings for validation
    //                 defval: null,
    //                 header: 1 // Get array of arrays first
    //             });

    //             if (rawData.length === 0) {
    //                 result.validation.warnings.push(`Sheet '${sheetName}' is empty`);
    //                 return;
    //             }

    //             // Convert first row to headers and normalize
    //             const headers = rawData[0].map(header =>
    //                 header ? header.toString().trim().toLowerCase().replace(/\s+/g, '_') : ''
    //             );

    //             // Convert to objects
    //             const sheetData = rawData.slice(1).map(row => {
    //                 const obj = {};
    //                 headers.forEach((header, index) => {
    //                     if (header) {
    //                         obj[header] = row[index] || null;
    //                     }
    //                 });
    //                 return obj;
    //             }).filter(row => Object.keys(row).length > 0); // Filter empty rows

    //             const sheetValidation = {
    //                 errors: [],
    //                 warnings: [],
    //                 validRows: 0,
    //                 invalidRows: 0,
    //                 totalRows: sheetData.length
    //             };

    //             const cleanedTasks = [];

    //             sheetData.forEach((row, index) => {
    //                 const validation = this.validateRow(row, index + 1);

    //                 sheetValidation.errors.push(...validation.errors.map(err => `Sheet '${sheetName}' - ${err}`));
    //                 sheetValidation.warnings.push(...validation.warnings.map(warn => `Sheet '${sheetName}' - ${warn}`));

    //                 if (validation.isValid) {
    //                     sheetValidation.validRows++;
    //                     cleanedTasks.push(this.cleanRow(row));
    //                 } else {
    //                     sheetValidation.invalidRows++;
    //                 }
    //             });

    //             // Add sheet validation to overall validation
    //             result.validation.errors.push(...sheetValidation.errors);
    //             result.validation.warnings.push(...sheetValidation.warnings);
    //             result.validation.validRows += sheetValidation.validRows;
    //             result.validation.invalidRows += sheetValidation.invalidRows;
    //             result.validation.totalRows += sheetValidation.totalRows;

    //             result.sheets[sheetName] = {
    //                 tasks: cleanedTasks,
    //                 validation: sheetValidation
    //             };
    //         });

    //         result.success = result.validation.errors.length === 0;

    //         // Combine all tasks from all sheets
    //         const allTasks = [];

    //         Object.values(result.sheets).forEach(sheet => {
    //             if (sheet.tasks && Array.isArray(sheet.tasks)) {
    //                 sheet.tasks.forEach((task, index) => {
    //                     const safeTask = {
    //                         unique_id: task.unique_id || index + 1,
    //                         name: task.name ? String(task.name) : '',
    //                         wbs: task.wbs ? String(task.wbs) : '',
    //                         start: task.start ? new Date(task.start) : null,
    //                         cost: task.cost || 0,
    //                         baseline_cost: task.baseline_cost || 0,
    //                         actual_cost: task.actual_cost || 0,
    //                         remaining_cost: task.remaining_cost || 0,
    //                         constraint_type: task.constraint_type || '',
    //                         baseline_duration: task.baseline_duration || 0,
    //                         actual_duration: task.actual_duration || 0,
    //                         percent_complete: task.percent_complete || 0,
    //                         baseline_start: task.baseline_start ? new Date(task.baseline_start) : null,
    //                         baseline_finish: task.baseline_finish ? new Date(task.baseline_finish) : null,
    //                         guid: task.guid || '',
    //                         active: task.active.toString().toLowerCase() === 'true' ? true : false,
    //                         baseline_estimated_duration: task.baseline_estimated_duration || 0,
    //                         baseline_estimated_start: task.baseline_estimated_start ? new Date(task.baseline_estimated_start) : null,
    //                         baseline_estimated_finish: task.baseline_estimated_finish ? new Date(task.baseline_estimated_finish) : null,
    //                     };

    //                     // Optional fields (only add if defined)
    //                     if (task.critical !== undefined && task.critical !== null) {
    //                         safeTask.critical = task.critical.toString().toLowerCase() === 'true' ? true : false;
    //                     }
    //                     if (task.priority !== undefined && task.priority !== null) {
    //                         safeTask.priority = task.priority;
    //                     }
    //                     if (task.duration !== undefined && task.duration !== null) {
    //                         safeTask.duration = task.duration;
    //                     }
    //                     if (task.remaining_duration !== undefined && task.remaining_duration !== null) {
    //                         safeTask.remaining_duration = task.remaining_duration;
    //                     }
    //                     if (task.early_start) safeTask.early_start = new Date(task.early_start);
    //                     if (task.early_finish) safeTask.early_finish = new Date(task.early_finish);
    //                     if (task.late_start) safeTask.late_start = new Date(task.late_start);
    //                     if (task.late_finish) safeTask.late_finish = new Date(task.late_finish);
    //                     if (task.actual_start) safeTask.actual_start = new Date(task.actual_start);
    //                     if (task.text5) safeTask.text5 = String(task.text5);
    //                     if (task.created) safeTask.created = new Date(task.created);
    //                     if (task.resume) safeTask.resume = new Date(task.resume);
    //                     if (task.stop) safeTask.stop = new Date(task.stop);
    //                     if (task.outline_number) safeTask.outline_number = String(task.outline_number);
    //                     if (task.complete_through) safeTask.complete_through = new Date(task.complete_through);
    //                     if (task.baseline_fixed_cost_accrual) safeTask.baseline_fixed_cost_accrual = String(task.baseline_fixed_cost_accrual);
    //                     if (task.scheduled_duration !== undefined && task.scheduled_duration !== null) {
    //                         safeTask.scheduled_duration = task.scheduled_duration;
    //                     }
    //                     if (task.scheduled_finish) safeTask.scheduled_finish = new Date(task.scheduled_finish);
    //                     if (task.scheduled_start) safeTask.scheduled_start = new Date(task.scheduled_start);
    //                     if (task.finish) safeTask.finish = new Date(task.finish);
    //                     if (task.activity_percent_complete !== undefined && task.activity_percent_complete !== null) {
    //                         safeTask.activity_percent_complete = task.activity_percent_complete;
    //                     }

    //                     allTasks.push(safeTask);
    //                 });
    //             }
    //         });

    //         // Generate XML representation of Excel data
    //         const rawXml = this.generateXmlFromTasks(allTasks, 'Excel');

    //         return {
    //             // ...result,
    //             // parsedJson: {
    //             //     tasks: allTasks,
    //             //     sheets: result.sheets,
    //             //     validation: result.validation,
    //             //     meta: result.meta
    //             // },
    //             parsedJson: { tasks: allTasks }, // Keep for backward compatibility
    //             rawXml
    //         };
    //     } catch (error) {
    //         throw new Error(`Excel parsing failed: ${error.message}`);
    //     }
    // }

    constructor() {
        // Define required fields for validation
        this.requiredFields = [
            // Add required fields here if needed
        ];

        // Define optional fields that can be imported
        this.optionalFields = [
            'start',
            'cost',
            'baseline_cost',
            'actual_cost',
            'remaining_cost',
            'name',
            'wbs',
            'constraint_type',
            'baseline_duration',
            'actual_duration',
            'percent_complete',
            'baseline_start',
            'baseline_finish',
            'unique_id',
            'guid',
            'active',
            'baseline_estimated_duration',
            'baseline_estimated_start',
            'baseline_estimated_finish',
            'critical',
            'priority',
            'duration',
            'remaining_duration',
            'early_start',
            'early_finish',
            'late_start',
            'late_finish',
            'actual_start',
            'text5',
            'created',
            'resume',
            'stop',
            'outline_number',
            'complete_through',
            'baseline_fixed_cost_accrual',
            'scheduled_duration',
            'scheduled_finish',
            'scheduled_start',
            'finish',
            'activity_percent_complete'
        ];

        this.allValidFields = [...this.requiredFields, ...this.optionalFields];

        // Define field types for consistent processing
        this.fieldTypes = {
            numeric: [
                'cost', 'baseline_cost', 'actual_cost', 'remaining_cost',
                'baseline_duration', 'actual_duration', 'percent_complete',
                'baseline_estimated_duration', 'priority', 'duration',
                'remaining_duration', 'scheduled_duration', 'activity_percent_complete'
            ],
            date: [
                'start', 'baseline_start', 'baseline_finish', 'baseline_estimated_start',
                'baseline_estimated_finish', 'early_start', 'early_finish', 'late_start',
                'late_finish', 'actual_start', 'created', 'resume', 'stop',
                'complete_through', 'scheduled_finish', 'scheduled_start', 'finish'
            ],
            boolean: ['active', 'critical'],
            string: ['name', 'wbs', 'constraint_type', 'guid', 'text5', 'outline_number', 'baseline_fixed_cost_accrual']
        };
    }

    /**
     * Normalize header names consistently
     */
    normalizeHeader(header) {
        return header ? header.toString().trim().toLowerCase().replace(/\s+/g, '_') : '';
    }

    /**
     * Validate a single row of data
     */
    validateRow(row, rowIndex, sheetName = '') {
        const errors = [];
        const warnings = [];
        const prefix = sheetName ? `Sheet '${sheetName}' - Row ${rowIndex}` : `Row ${rowIndex}`;

        // Check for required fields
        this.requiredFields.forEach(field => {
            if (row[field] === undefined || row[field] === null || row[field] === '') {
                errors.push(`${prefix}: Missing required field '${field}'`);
            }
        });

        // Validate numeric fields
        this.fieldTypes.numeric.forEach(field => {
            if (row[field] !== undefined && row[field] !== null && row[field] !== '') {
                const value = parseFloat(row[field]);
                if (isNaN(value)) {
                    errors.push(`${prefix}: Invalid ${field} value '${row[field]}' - must be a number`);
                } else if ((field.includes('cost') || field.includes('duration')) && value < 0) {
                    errors.push(`${prefix}: Invalid ${field} value '${row[field]}' - must be non-negative`);
                } else if (field.includes('percent') && (value < 0 || value > 100)) {
                    errors.push(`${prefix}: Invalid ${field} value '${row[field]}' - must be between 0 and 100`);
                }
            }
        });

        // Validate date fields
        this.fieldTypes.date.forEach(field => {
            if (row[field] && row[field] !== '') {
                const date = new Date(row[field]);
                if (isNaN(date.getTime())) {
                    errors.push(`${prefix}: Invalid date format for '${field}': '${row[field]}'`);
                }
            }
        });

        // Validate boolean fields
        this.fieldTypes.boolean.forEach(field => {
            if (row[field] !== undefined && row[field] !== null && row[field] !== '') {
                const value = row[field].toString().toLowerCase();
                if (!['true', 'false', '1', '0', 'yes', 'no'].includes(value)) {
                    errors.push(`${prefix}: Invalid ${field} value '${row[field]}' - must be true/false, 1/0, or yes/no`);
                }
            }
        });

        // Validate GUID format (basic check)
        if (row.guid && row.guid !== '') {
            const guidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
            if (!guidPattern.test(row.guid)) {
                warnings.push(`${prefix}: GUID '${row.guid}' may not be in standard format`);
            }
        }

        // Check for unknown fields
        Object.keys(row).forEach(field => {
            if (!this.allValidFields.includes(field)) {
                warnings.push(`${prefix}: Unknown field '${field}' will be ignored`);
            }
        });

        return {
            isValid: errors.length === 0,
            errors,
            warnings
        };
    }

    /**
     * Clean and normalize row data consistently
     */
    cleanRow(row) {
        const cleanedRow = {};

        // Only include valid fields
        this.allValidFields.forEach(field => {
            if (row.hasOwnProperty(field)) {
                let value = row[field];

                // Convert empty strings to null
                if (value === '') {
                    value = null;
                }

                if (value !== null) {
                    // Convert boolean fields
                    if (this.fieldTypes.boolean.includes(field)) {
                        const boolValue = value.toString().toLowerCase();
                        value = ['true', '1', 'yes'].includes(boolValue);
                    }
                    // Convert numeric fields
                    else if (this.fieldTypes.numeric.includes(field)) {
                        const numValue = parseFloat(value);
                        if (!isNaN(numValue)) {
                            value = numValue;
                        }
                    }
                    // Convert date fields
                    else if (this.fieldTypes.date.includes(field)) {
                        const date = new Date(value);
                        if (!isNaN(date.getTime())) {
                            value = date;
                        }
                    }
                    // String fields - ensure they're strings
                    else if (this.fieldTypes.string.includes(field)) {
                        value = String(value);
                    }
                }

                cleanedRow[field] = value;
            }
        });

        return cleanedRow;
    }

    /**
     * Process data from any source (CSV or Excel sheet)
     */
    processData(rawData, sourceName = '') {
        const validation = {
            errors: [],
            warnings: [],
            validRows: 0,
            invalidRows: 0,
            totalRows: rawData.length
        };

        const cleanedTasks = [];

        rawData.forEach((row, index) => {
            const rowValidation = this.validateRow(row, index + 1, sourceName);

            validation.errors.push(...rowValidation.errors);
            validation.warnings.push(...rowValidation.warnings);

            if (rowValidation.isValid) {
                validation.validRows++;
                cleanedTasks.push(this.cleanRow(row));
            } else {
                validation.invalidRows++;
            }
        });

        return {
            tasks: cleanedTasks,
            validation
        };
    }

    /**
     * Create safe task object with your specific field handling
     */
    createSafeTask(task, index = 0) {
        const safeTask = {
            unique_id: task.unique_id || index + 1,
            name: task.name ? String(task.name) : '',
            wbs: task.wbs ? String(task.wbs) : '',
            start: task.start ? new Date(task.start) : null,
            cost: task.cost || 0,
            baseline_cost: task.baseline_cost || 0,
            actual_cost: task.actual_cost || 0,
            remaining_cost: task.remaining_cost || 0,
            constraint_type: task.constraint_type || '',
            baseline_duration: task.baseline_duration || 0,
            actual_duration: task.actual_duration || 0,
            percent_complete: task.percent_complete || 0,
            baseline_start: task.baseline_start ? new Date(task.baseline_start) : null,
            baseline_finish: task.baseline_finish ? new Date(task.baseline_finish) : null,
            guid: task.guid || '',
            active: task.active !== undefined && task.active !== null ?
                task.active.toString().toLowerCase() === 'true' : false,
            baseline_estimated_duration: task.baseline_estimated_duration || 0,
            baseline_estimated_start: task.baseline_estimated_start ? new Date(task.baseline_estimated_start) : null,
            baseline_estimated_finish: task.baseline_estimated_finish ? new Date(task.baseline_estimated_finish) : null,
        };

        // Optional fields (only add if defined)
        if (task.critical !== undefined && task.critical !== null) {
            safeTask.critical = task.critical.toString().toLowerCase() === 'true';
        }else{
            safeTask.critical = false;
        }

        if (task.priority !== undefined && task.priority !== null) {
            safeTask.priority = task.priority;
        }
        if (task.duration !== undefined && task.duration !== null) {
            safeTask.duration = task.duration;
        }
        if (task.remaining_duration !== undefined && task.remaining_duration !== null) {
            safeTask.remaining_duration = task.remaining_duration;
        }
        if (task.early_start) safeTask.early_start = new Date(task.early_start);
        if (task.early_finish) safeTask.early_finish = new Date(task.early_finish);
        if (task.late_start) safeTask.late_start = new Date(task.late_start);
        if (task.late_finish) safeTask.late_finish = new Date(task.late_finish);
        if (task.actual_start) safeTask.actual_start = new Date(task.actual_start);
        if (task.text5) safeTask.text5 = String(task.text5);
        if (task.created) safeTask.created = new Date(task.created);
        if (task.resume) safeTask.resume = new Date(task.resume);
        if (task.stop) safeTask.stop = new Date(task.stop);
        if (task.outline_number) safeTask.outline_number = String(task.outline_number);
        if (task.complete_through) safeTask.complete_through = new Date(task.complete_through);
        if (task.baseline_fixed_cost_accrual) safeTask.baseline_fixed_cost_accrual = String(task.baseline_fixed_cost_accrual);
        if (task.scheduled_duration !== undefined && task.scheduled_duration !== null) {
            safeTask.scheduled_duration = task.scheduled_duration;
        }
        if (task.scheduled_finish) safeTask.scheduled_finish = new Date(task.scheduled_finish);
        if (task.scheduled_start) safeTask.scheduled_start = new Date(task.scheduled_start);
        if (task.finish) safeTask.finish = new Date(task.finish);
        if (task.activity_percent_complete !== undefined && task.activity_percent_complete !== null) {
            safeTask.activity_percent_complete = task.activity_percent_complete;
        }

        return safeTask;
    }

    /**
     * Import CSV file
     */
    async importCSV(file) {
        try {
            const csvContent = file.buffer.toString('utf8');
            const parseResult = Papa.parse(csvContent, {
                header: true,
                dynamicTyping: false,
                skipEmptyLines: true,
                delimitersToGuess: [',', '\t', ';', '|'],
                transformHeader: header => this.normalizeHeader(header)
            });

            if (parseResult.errors.length > 0) {
                console.warn('CSV parsing errors:', parseResult.errors);
            }

            const processedData = this.processData(parseResult.data);
            const safeTasks = processedData.tasks.map((task, index) => this.createSafeTask(task, index));

            return {
                parsedJson: { tasks: safeTasks },
                rawXml: this.generateXmlFromTasks(safeTasks, 'CSV'),
                validation: processedData.validation,
                // meta: {
                //     ...parseResult.meta,
                //     fileType: 'CSV',
                //     fileName: file.originalname || 'unknown'
                // }
            };
        } catch (error) {
            throw new Error(`CSV parsing failed: ${error.message}`);
        }
    }

    /**
     * Import Excel file
     */
    async importExcel(file) {
        try {
            const workbook = XLSX.read(file.buffer, { type: 'buffer' });

            const result = {
                sheets: {},
                validation: {
                    errors: [],
                    warnings: [],
                    validRows: 0,
                    invalidRows: 0,
                    totalRows: 0
                },
                meta: {
                    fileType: file.originalname?.endsWith('.xls') ? 'XLS' : 'XLSX',
                    fileName: file.originalname || 'unknown',
                    sheetNames: workbook.SheetNames
                }
            };

            const allTasks = [];

            // Process each worksheet
            workbook.SheetNames.forEach(sheetName => {
                const worksheet = workbook.Sheets[sheetName];
                const rawData = XLSX.utils.sheet_to_json(worksheet, {
                    raw: false,
                    defval: null,
                    header: 1
                });

                if (rawData.length === 0) {
                    result.validation.warnings.push(`Sheet '${sheetName}' is empty`);
                    return;
                }

                // Convert first row to headers and normalize
                const headers = rawData[0].map(header => this.normalizeHeader(header));

                // Convert to objects
                const sheetData = rawData.slice(1)
                    .map(row => {
                        const obj = {};
                        headers.forEach((header, index) => {
                            if (header) {
                                obj[header] = row[index] || null;
                            }
                        });
                        return obj;
                    })
                    .filter(row => Object.keys(row).length > 0);

                const processedData = this.processData(sheetData, sheetName);

                // Add sheet validation to overall validation
                result.validation.errors.push(...processedData.validation.errors);
                result.validation.warnings.push(...processedData.validation.warnings);
                result.validation.validRows += processedData.validation.validRows;
                result.validation.invalidRows += processedData.validation.invalidRows;
                result.validation.totalRows += processedData.validation.totalRows;

                result.sheets[sheetName] = processedData;

                // Add tasks to combined list
                processedData.tasks.forEach((task, index) => {
                    allTasks.push(this.createSafeTask(task, allTasks.length));
                });
            });

            return {
                parsedJson: { tasks: allTasks },
                rawXml: this.generateXmlFromTasks(allTasks, 'Excel'),
                validation: result.validation,
                // meta: result.meta,
                // sheets: result.sheets
            };
        } catch (error) {
            throw new Error(`Excel parsing failed: ${error.message}`);
        }
    }
    generateXmlFromTasks(tasks, sourceType) {
        const escapeXml = (str) => {
            if (str === null || str === undefined) return '';
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&apos;');
        };

        const formatDate = (date) => {
            if (!date) return '';
            if (date instanceof Date) {
                return date.toISOString();
            }
            // Try to parse as date
            const parsedDate = new Date(date);
            return !isNaN(parsedDate.getTime()) ? parsedDate.toISOString() : String(date);
        };

        let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
        xml += `<Project xmlns="http://schemas.microsoft.com/project">\n`;
        xml += `  <Title>Imported from ${sourceType}</Title>\n`;
        xml += `  <CreationDate>${new Date().toISOString()}</CreationDate>\n`;
        xml += `  <Tasks>\n`;

        tasks.forEach((task, index) => {
            xml += `    <Task>\n`;
            xml += `      <UID>${task.unique_id || index + 1}</UID>\n`;
            xml += `      <ID>${task.unique_id || index + 1}</ID>\n`;
            xml += `      <Name>${escapeXml(task.name)}</Name>\n`;
            xml += `      <WBS>${escapeXml(task.wbs)}</WBS>\n`;
            xml += `      <Start>${formatDate(task.start)}</Start>\n`;
            xml += `      <Cost>${task.cost || 0}</Cost>\n`;
            xml += `      <BaselineCost>${task.baseline_cost || 0}</BaselineCost>\n`;
            xml += `      <ActualCost>${task.actual_cost || 0}</ActualCost>\n`;
            xml += `      <RemainingCost>${task.remaining_cost || 0}</RemainingCost>\n`;
            xml += `      <ConstraintType>${escapeXml(task.constraint_type)}</ConstraintType>\n`;
            xml += `      <BaselineDuration>${task.baseline_duration || 0}</BaselineDuration>\n`;
            xml += `      <ActualDuration>${task.actual_duration || 0}</ActualDuration>\n`;
            xml += `      <PercentComplete>${task.percent_complete || 0}</PercentComplete>\n`;
            xml += `      <BaselineStart>${formatDate(task.baseline_start)}</BaselineStart>\n`;
            xml += `      <BaselineFinish>${formatDate(task.baseline_finish)}</BaselineFinish>\n`;
            xml += `      <GUID>${escapeXml(task.guid)}</GUID>\n`;
            xml += `      <Active>${task.active.toString().toLowerCase() === true ? '1' : '0'}</Active>\n`;
            xml += `      <BaselineEstimatedDuration>${task.baseline_estimated_duration || 0}</BaselineEstimatedDuration>\n`;
            xml += `      <BaselineEstimatedStart>${formatDate(task.baseline_estimated_start)}</BaselineEstimatedStart>\n`;
            xml += `      <BaselineEstimatedFinish>${formatDate(task.baseline_estimated_finish)}</BaselineEstimatedFinish>\n`;

            // Add optional fields if present
            if (task.critical !== undefined && task.critical !== null) {
                xml += `      <Critical>${task.critical.toString().toLowerCase() === 'true' ? '1' : '0'}</Critical>\n`;
            }
            if (task.priority !== undefined && task.priority !== null) {
                xml += `      <Priority>${task.priority}</Priority>\n`;
            }
            if (task.duration !== undefined && task.duration !== null) {
                xml += `      <Duration>${task.duration}</Duration>\n`;
            }
            if (task.remaining_duration !== undefined && task.remaining_duration !== null) {
                xml += `      <RemainingDuration>${task.remaining_duration}</RemainingDuration>\n`;
            }
            if (task.early_start !== undefined && task.early_start !== null) {
                xml += `      <EarlyStart>${formatDate(task.early_start)}</EarlyStart>\n`;
            }
            if (task.early_finish !== undefined && task.early_finish !== null) {
                xml += `      <EarlyFinish>${formatDate(task.early_finish)}</EarlyFinish>\n`;
            }
            if (task.late_start !== undefined && task.late_start !== null) {
                xml += `      <LateStart>${formatDate(task.late_start)}</LateStart>\n`;
            }
            if (task.late_finish !== undefined && task.late_finish !== null) {
                xml += `      <LateFinish>${formatDate(task.late_finish)}</LateFinish>\n`;
            }
            if (task.actual_start !== undefined && task.actual_start !== null) {
                xml += `      <ActualStart>${formatDate(task.actual_start)}</ActualStart>\n`;
            }
            if (task.text5 !== undefined && task.text5 !== null) {
                xml += `      <Text5>${escapeXml(task.text5)}</Text5>\n`;
            }
            if (task.created !== undefined && task.created !== null) {
                xml += `      <Created>${formatDate(task.created)}</Created>\n`;
            }
            if (task.resume !== undefined && task.resume !== null) {
                xml += `      <Resume>${formatDate(task.resume)}</Resume>\n`;
            }
            if (task.stop !== undefined && task.stop !== null) {
                xml += `      <Stop>${formatDate(task.stop)}</Stop>\n`;
            }
            if (task.outline_number !== undefined && task.outline_number !== null) {
                xml += `      <OutlineNumber>${escapeXml(task.outline_number)}</OutlineNumber>\n`;
            }
            if (task.complete_through !== undefined && task.complete_through !== null) {
                xml += `      <CompleteThrough>${formatDate(task.complete_through)}</CompleteThrough>\n`;
            }
            if (task.baseline_fixed_cost_accrual !== undefined && task.baseline_fixed_cost_accrual !== null) {
                xml += `      <BaselineFixedCostAccrual>${escapeXml(task.baseline_fixed_cost_accrual)}</BaselineFixedCostAccrual>\n`;
            }
            if (task.scheduled_duration !== undefined && task.scheduled_duration !== null) {
                xml += `      <ScheduledDuration>${task.scheduled_duration}</ScheduledDuration>\n`;
            }
            if (task.scheduled_finish !== undefined && task.scheduled_finish !== null) {
                xml += `      <ScheduledFinish>${formatDate(task.scheduled_finish)}</ScheduledFinish>\n`;
            }
            if (task.scheduled_start !== undefined && task.scheduled_start !== null) {
                xml += `      <ScheduledStart>${formatDate(task.scheduled_start)}</ScheduledStart>\n`;
            }
            if (task.finish !== undefined && task.finish !== null) {
                xml += `      <Finish>${formatDate(task.finish)}</Finish>\n`;
            }
            if (task.activity_percent_complete !== undefined && task.activity_percent_complete !== null) {
                xml += `      <ActivityPercentComplete>${task.activity_percent_complete}</ActivityPercentComplete>\n`;
            }

            xml += `    </Task>\n`;
        });

        xml += `  </Tasks>\n`;
        xml += `</Project>\n`;

        return xml;
    }
}