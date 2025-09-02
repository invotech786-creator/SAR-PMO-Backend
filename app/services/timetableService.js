import Timetable from "../models/Timetable.js";
import XLSX from 'xlsx';
import Project from "../models/Project.js";
import TimetableImporter from "../java/timetableImporter.js";
import TimetableExporter from "../java/timetableExporter.js";
import { uploadFileToS3 } from "../utils/fileUploadService.js";


export default class timetableService {
    static async importTimetable(req) {
        const userId = req.user.userId;
        const projectId = req.projectId;
        const importer = new TimetableImporter();
        const projectData = await importer.importFromFormat(req);
        // return projectData;
        const { parsedJson, rawXml, validation } = projectData;
        // const fileUrl = await uploadFileToS3(
        //     req.file.buffer,
        //     req.file.originalname,
        //     'timetables'
        // );

        const newProject = new Timetable({
            ...parsedJson,
            rawXml,
            projectId: projectId,
            importedBy: userId,
            importedFrom: 'fileUrl',
        });
        // Update Project Info based on the timetable
        const project_task = parsedJson.tasks.find(
            t => (typeof t.unique_id === 'string' && t.unique_id === '1') ||
                (typeof t.id === 'string' && t.id === '1') ||
                (typeof t.unique_id === 'number' && t.unique_id === 1) ||
                (typeof t.id === 'number' && t.id === 1)
        );
        const percentComplete = project_task.percent_complete;
        const project = await Project.findById(projectId);
        if (percentComplete) {
            project.actualCompletionRate = percentComplete;
            if (project.plannedCompletionRate >= percentComplete) {
                project.projectStatus = 2;
            } else if (project.plannedCompletionRate == percentComplete) {
                project.projectStatus = 0;
            } else {
                project.projectStatus = 1;
            }
            await project.save();
        }
        //
        await newProject.save();
        const projectObject = newProject.toObject();
        delete projectObject.rawXml;
        return { ...projectObject, validation };
    }

    static async extractExcel(req) {
        const projectId = req.projectId;
        if (!projectId) {
            throw new Error('Project ID is required');
        }

        const timetable = await Timetable.findOne({ projectId }).sort({ createdAt: -1 }).lean();

        if (!timetable) throw new Error('No timetable found for this project');

        // Prepare the data
        const rows = timetable.tasks.map(task => ({
            'Task Name': task.name || '',
            'Start': task.start ? new Date(task.start).toISOString().slice(0, 16).replace('T', ' ') : '',
            'Finish': task.finish ? new Date(task.finish).toISOString().slice(0, 16).replace('T', ' ') : '',
            'Duration': task.duration ?? '',
            'Planned': task.baseline_duration ?? '',
            'Actual': task.actual_duration ?? '',
            'Cost': task.cost ?? ''
        }));

        // Create a new workbook and worksheet
        const workbook = XLSX.utils.book_new();
        const worksheet = XLSX.utils.json_to_sheet(rows);
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Timetable');

        return XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
    }

    static async exportService(req) {
        const exporter = new TimetableExporter();
        const projectData = await Timetable.findOne().sort({ createdAt: -1 }).select("+rawXml").lean();

        const buffer = await exporter.exportToFormat(projectData, req.query.exportFormat);
        return buffer;
    }
}