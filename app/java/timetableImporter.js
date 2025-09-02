import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';
import os from 'os';
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import xml2js from 'xml2js';
const { parseStringPromise } = xml2js;
import TimetableExcelImporter from '../services/import/timetableExcelImporter.js';

const execAsync = promisify(exec);
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default class TimetableImporter {

    isValidXML(content) {
        if (!content || typeof content !== 'string') {
            return false;
        }
        content = content.trim();
        return content.startsWith('<?xml') || content.startsWith('<');
    }

    async convertTo(req, extensionOutput, extensionInput) {
        const file = req.file;
        const tmpDir = os.tmpdir();
        const tempInputPath = path.join(tmpDir, `temp_${Date.now()}.${extensionInput}`);
        const outputPath = tempInputPath.replace(new RegExp(`\\.${extensionInput}$`), '.' + extensionOutput);

        try {
            // Validate input file
            if (!file || !file.buffer) {
                throw new Error('Invalid file: no buffer provided');
            }

            console.log(`Converting ${extensionInput} to ${extensionOutput}`);
            console.log(`Input file size: ${file.buffer.length} bytes`);

            // Write buffer to temp file
            fs.writeFileSync(tempInputPath, file.buffer);

            // Verify the temp file was written correctly
            const tempStats = fs.statSync(tempInputPath);
            if (tempStats.size === 0) {
                throw new Error('Failed to write temp input file - file is empty');
            }

            console.log(`Temp input file created: ${tempInputPath} (${tempStats.size} bytes)`);

            // Setup Java paths
            const javaDir = path.join(__dirname);
            const libPath = path.join(__dirname, 'lib', '*');

            // Verify Java directory exists
            if (!fs.existsSync(javaDir)) {
                throw new Error(`Java directory not found: ${javaDir}`);
            }

            // Verify lib directory exists
            const libDir = path.join(javaDir, 'lib');
            if (!fs.existsSync(libDir)) {
                throw new Error(`Lib directory not found: ${libDir}`);
            }

            // Enhanced command with better error handling
            const command = `java -cp "${libPath}" org.mpxj.sample.MpxjConvert "${tempInputPath}" "${outputPath}"`;
            console.log(`Executing command: ${command}`);

            let stdout, stderr;
            try {
                // Execute the Java command with timeout
                const result = await execAsync(command, {
                    cwd: javaDir,
                    timeout: 30000 // 30 second timeout
                });
                stdout = result.stdout;
                stderr = result.stderr;

                console.log('Java command executed successfully');
                if (stdout) console.log('STDOUT:', stdout);
                if (stderr) console.log('STDERR:', stderr);

            } catch (execError) {
                console.error('Java execution error:', execError.message);
                console.error('STDOUT:', execError.stdout);
                console.error('STDERR:', execError.stderr);
                throw new Error(`Java conversion failed: ${execError.message}. STDERR: ${execError.stderr}`);
            }

            // Wait a moment for file system to sync
            await new Promise(resolve => setTimeout(resolve, 500));

            // Check if output file was created
            if (!fs.existsSync(outputPath)) {
                throw new Error(`Output file was not created: ${outputPath}. This may indicate the Java conversion failed silently.`);
            }

            const outputStats = fs.statSync(outputPath);
            console.log(`Output file created: ${outputPath} (${outputStats.size} bytes)`);

            if (outputStats.size === 0) {
                throw new Error('Output file was created but is empty');
            }

            // Read the content
            const content = fs.readFileSync(outputPath, 'utf8');

            // Additional validation for XML output
            if (extensionOutput === 'xml' && !this.isValidXML(content)) {
                console.error('Generated content is not valid XML:', content.substring(0, 500));
                throw new Error('Conversion produced invalid XML output');
            }

            console.log(`Successfully converted ${extensionInput} to ${extensionOutput}`);

            // Clean up temp files
            this.cleanupFile(tempInputPath, 'temp input file');
            this.cleanupFile(outputPath, 'temp output file');

            return content;

        } catch (error) {
            console.error('Conversion error:', error.message);

            // Clean up temp files in case of error
            this.cleanupFile(tempInputPath, 'temp input file after error');
            this.cleanupFile(outputPath, 'temp output file after error');

            throw new Error(`Failed to convert ${extensionInput} to ${extensionOutput}: ${error.message}`);
        }
    }

    /**
     * Import from various project file formats with data normalization
     */
    async importFromFormat(req) {
        const file = req.file;
        if (!file || !file.buffer) {
            throw new Error('Invalid file: no buffer provided');
        }

        const format = this.detectFileFormat(file.originalname);
        console.log(`Importing file format: ${format}`);

        let parsedJson;
        let xmlData;
        let normalizedData;

        switch (format.toLowerCase()) {
            case 'mpp':
                parsedJson = JSON.parse(await this.convertTo(req, 'json', format));
                xmlData = await this.convertTo(req, 'xml', format);
                normalizedData = this.normalizeMppData(parsedJson);
                return { parsedJson: normalizedData, rawXml: xmlData };
            case 'mpx':
            case 'xer':
            case 'xml':
                xmlData = await this.convertTo(req, 'xml', format);
                parsedJson = await parseStringPromise(xmlData, { explicitArray: false });
                normalizedData = this.normalizeMpxXerData(parsedJson);
                return { parsedJson: normalizedData, rawXml: xmlData };
            case 'csv':
                return await this.importCSV(file);
            case 'xlsx':
            case 'xls':
                return await this.importExcel(file);

            default:
                throw new Error(`Unsupported import format: ${format}`);
        }
    }

    /**
     * Normalize MPP data structure to match MPX/XER format
     */
    normalizeMppData(data) {
        const project = data;
        const normalized = {
            calendars: project.calendars,
            tasks: project.tasks,
            resources: project.resources,
            assignments: project.assignments
        };
        return normalized;
    }

    /**
     * Normalize MPX/XER data structure (already in correct format, but ensure consistency)
     */
    normalizeMpxXerData(data) {
        if (!data) {
            return data;
        }
        const normalized = {
            calendars: data.Project.Calendars.Calendar || [],
            tasks: this.normalizeMppTasks(data.Project.Tasks) || [],
            resources: this.normalizeMppResources(data.Project.Resources) || [],
            assignments: this.normalizeMppAssignments(data.Project.Assignments) || []
        };

        return normalized;
    }

    normalizeMppAssignments(assignmentsData) {
        if (!assignmentsData || !assignmentsData.Assignment) {
            return [];
        }

        const assignments = Array.isArray(assignmentsData.Assignment) ? assignmentsData.Assignment : [assignmentsData.Assignment];

        return assignments.map(assignment => ({
            unique_id: isFinite(parseFloat(assignment.UID)) ? parseInt(assignment.UID) : null,
            task_unique_id: isFinite(parseFloat(assignment.TaskUID)) ? parseInt(assignment.TaskUID) : null,
            resource_unique_id: isFinite(parseFloat(assignment.ResourceUID)) ? parseInt(assignment.ResourceUID) : null,
            assignment_units: isFinite(parseFloat(assignment.Units)) ? parseFloat(assignment.Units) : null, // Convert to percentage
            remaining_assignment_units: isFinite(parseFloat(assignment.Units)) ? parseFloat(assignment.Units) : null,
            start: assignment.Start,
            finish: assignment.Finish,
            actual_start: assignment.ActualStart,
            actual_finish: assignment.ActualFinish,
            baseline_start: assignment.Baseline?.Start,
            baseline_finish: assignment.Baseline?.Finish,
            work: isFinite(parseInt(assignment.Work)) ? parseInt(assignment.Work) : null,
            actual_work: isFinite(parseInt(assignment.ActualWork)) ? parseInt(assignment.ActualWork) : null,
            regular_work: isFinite(parseInt(assignment.RegularWork)) ? parseInt(assignment.RegularWork) : null,
            remaining_work: isFinite(parseInt(assignment.RemainingWork)) ? parseInt(assignment.RemainingWork) : null,
            work_variance: isFinite(parseInt(assignment.WorkVariance)) ? parseInt(assignment.WorkVariance) : null,
            percent_work_complete: isFinite(parseInt(assignment.PercentWorkComplete)) ? parseInt(assignment.PercentWorkComplete) : null,
            cost: isFinite(parseFloat(assignment.Cost)) ? parseFloat(assignment.Cost) : null,
            actual_cost: isFinite(parseFloat(assignment.ActualCost)) ? parseFloat(assignment.ActualCost) : null,
            baseline_cost: isFinite(parseFloat(assignment.BaselineCost)) ? parseFloat(assignment.BaselineCost) : null,
            remaining_cost: isFinite(parseFloat(assignment.RemainingCost)) ? parseFloat(assignment.RemainingCost) : null,
            cost_variance: isFinite(parseFloat(assignment.CostVariance)) ? parseFloat(assignment.CostVariance) : null,
            created: assignment.CreationDate,
            guid: assignment.GUID,
            resume: assignment.Resume,
            stop: assignment.Stop,
            rate_source: 'RESOURCE',
            calculate_costs_from_units: true,
            delay: isFinite(parseInt(assignment.Delay)) ? parseInt(assignment.Delay) : null,
            leveling_delay: isFinite(parseInt(assignment.LevelingDelay)) ? parseInt(assignment.LevelingDelay) : null,
            leveling_delay_format: assignment.LevelingDelayFormat,
            work_contour: assignment.WorkContour,
            has_fixed_rate_units: assignment.HasFixedRateUnits,
            fixed_material: assignment.FixedMaterial,
            overtime_work: assignment.OvertimeWork,
            actual_overtime_work: assignment.ActualOvertimeWork,
            remaining_overtime_work: assignment.RemainingOvertimeWork,
            overtime_cost: isFinite(parseFloat(assignment.OvertimeCost)) ? parseFloat(assignment.OvertimeCost) : null,
            actual_overtime_cost: isFinite(parseFloat(assignment.ActualOvertimeCost)) ? parseFloat(assignment.ActualOvertimeCost) : null,
            remaining_overtime_cost: parseFloat(assignment.RemainingOvertimeCost)
        }));
    }

    normalizeMppResources(resourcesData) {
        if (!resourcesData || !resourcesData.Resource) {
            return [];
        }
        const resources = Array.isArray(resourcesData.Resource) ? resourcesData.Resource : [resourcesData.Resource];

        return resources.map(resource => ({
            unique_id: isFinite(parseInt(resource.UID)) ? parseInt(resource.UID) : null,
            id: isFinite(parseInt(resource.ID)) ? parseInt(resource.ID) : null,
            name: resource.Name,
            type: resource.Type,
            max_units: isFinite(parseFloat(resource.MaxUnits)) ? parseFloat(resource.MaxUnits) : null,
            default_units: isFinite(parseFloat(resource.MaxUnits)) ? parseFloat(resource.MaxUnits) : null,
            peak_units: isFinite(parseFloat(resource.PeakUnits)) ? parseFloat(resource.PeakUnits) : null,
            over_allocated: resource.OverAllocated,
            can_level: resource.CanLevel,
            accrue_at: resource.AccrueAt,
            workgroup: resource.WorkGroup,
            calendar_unique_id: isFinite(parseInt(resource.CalendarUID)) ? parseInt(resource.CalendarUID) : null,
            is_generic: resource.IsGeneric,
            active: resource.IsInactive,
            is_enterprise: resource.IsEnterprise,
            booking_type: resource.BookingType,
            budget: resource.IsBudget,
            created: resource.CreationDate,
            guid: resource.GUID,
            calculate_costs_from_units: true,
            standard_rate: isFinite(parseFloat(resource.StandardRate)) ? parseFloat(resource.StandardRate) : null,
            overtime_rate: isFinite((resource.OvertimeRate)) ? parseFloat(resource.OvertimeRate) : null,
            cost_per_use: isFinite(parseFloat(resource.CostPerUse)) ? parseFloat(resource.CostPerUse) : null,
            initials: resource.Initials,
            phonetics: resource.Phonetics,
            nt_account: resource.NTAccount,
            material_label: resource.MaterialLabel,
            code: resource.Code,
            group: resource.Group,
            email_address: resource.EmailAddress,
            hyperlink: resource.Hyperlink,
            hyperlink_address: resource.HyperlinkAddress,
            hyperlink_sub_address: resource.HyperlinkSubAddress,
            availability_table: resource.AvailabilityPeriods
        }));
    }

    normalizeMppTasks(tasksData) {
        if (!tasksData || !tasksData.Task) {
            return [];
        }

        const tasks = Array.isArray(tasksData.Task) ? tasksData.Task : [tasksData.Task];

        return tasks.map(task => ({
            unique_id: isFinite(parseInt(task.UID)) ? parseInt(task.UID) : null,
            name: task.Name,
            start: task.Start,
            finish: task.Finish,
            duration: isFinite(parseInt(task.Duration)) ? parseInt(task.Duration) : null,
            scheduled_duration: isFinite(parseInt(task.Duration)) ? parseInt(task.Duration) : null,
            scheduled_start: task.Start,
            scheduled_finish: task.Finish,
            early_start: task.EarlyStart || task.Start,
            early_finish: task.EarlyFinish || task.Finish,
            late_start: task.LateStart || task.Start,
            late_finish: task.LateFinish || task.Finish,
            actual_start: task.ActualStart,
            actual_finish: task.ActualFinish,
            baseline_start: task.BaselineStart,
            baseline_finish: task.BaselineFinish,
            baseline_duration: isFinite(parseInt(task.BaselineDuration)) ? parseInt(task.BaselineDuration) : null,
            baseline_estimated_duration: isFinite(parseInt(task.BaselineDuration)) ? parseInt(task.BaselineDuration) : null,
            baseline_estimated_start: task.BaselineStart,
            baseline_estimated_finish: task.BaselineFinish,
            cost: isFinite(parseFloat(task.Cost)) ? parseFloat(task.Cost) : null,
            actual_cost: isFinite(parseFloat(task.ActualCost)) ? parseFloat(task.ActualCost) : null,
            baseline_cost: isFinite(parseFloat(task.BaselineCost)) ? parseFloat(task.BaselineCost) : null,
            percent_complete: isFinite(parseInt(task.PercentComplete)) ? parseInt(task.PercentComplete) : null,
            activity_percent_complete: isFinite(parseInt(task.PercentComplete)) ? parseInt(task.PercentComplete) : null,
            wbs: task.WBS || task.OutlineNumber,
            outline_number: task.OutlineNumber || task.WBS,
            priority: isFinite(parseInt(task.Priority)) ? parseInt(task.Priority) : null,
            constraint_type: task.ConstraintType,
            type: task.Type,
            fixed_cost_accrual: task.FixedCostAccrual,
            summary: task.Summary,
            active: task.Active,
            created: task.Created,
            resume: task.Resume,
            stop: task.Stop,
            complete_through: task.ActualFinish,
            guid: task.GUID,
            leveling_delay_units: task.LevelingDelay,
            leveling_can_split: task.LevelingCanSplit,
            level_assignments: task.LevelAssignments,
            baseline_fixed_cost_accrual: task.BaselineFixedCostAccrual,
            recalc_outline_codes: task.RecalcOutlineCodes,
            expanded: task.Expanded,
            predecessors: task.Predecessor || [],
            successors: task.Successor || []
        }));
    }

    /**
     * Import CSV files
     */
    async importCSV(file) {
        const importer = new TimetableExcelImporter();
        return importer.importCSV(file);
    }

    /**
     * Import Excel files (XLSX/XLS)
     */
    async importExcel(file) {
        const importer = new TimetableExcelImporter();
        return importer.importExcel(file);
    }


    /**
     * Detect file format from filename
     */
    detectFileFormat(filename) {
        const ext = path.extname(filename).toLowerCase().slice(1);
        return ext;
    }

    /**
     * Clean up temporary files
     */
    cleanupFile(filePath) {
        try {
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
                console.log(`Cleaned up: ${filePath}`);
            }
        } catch (error) {
            console.warn(`Failed to cleanup ${filePath}:`, error.message);
        }
    }
}