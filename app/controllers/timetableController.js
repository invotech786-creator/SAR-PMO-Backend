import Timetable from '../models/Timetable.js';
import asyncHandler from '../utils/asyncHandler.js';
import timetableService from '../services/timetableService.js';

export const uploadAndImport = asyncHandler(async (req, res) => {
    const result = await timetableService.importTimetable(req);
    res.json({
        success: true,
        data: result
    });
});

export const getTimetable = asyncHandler(async (req, res) => {
    const projectId = req.projectId;

    const result = await Timetable.findOne({ projectId }).sort({ createdAt: -1 });
    res.json({
        success: true,
        data: result
    });
});


export const exportToExcel = asyncHandler(async (req, res) => {
    const buffer = await timetableService.extractExcel(req);

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename="timetable.xlsx"`);
    res.send(buffer);
});

export const exportTo = asyncHandler(async (req, res) => {

    const format = req.query.exportFormat;
    if (!format) {
        return res.status(400).json({
            success: false,
            message: req.__('validation.required', { field: req.__('fields.exportFormat_field') })
        });
    }
    const supportedFormats = ['mpx'/* , 'mpp' */, 'xer', 'xml', 'csv', 'xlsx', 'xls'];
    if (!supportedFormats.includes(format)) {
        return res.status(400).json({
            success: false,
            message: req.__('messages.timetable_export_supported_formats')
        });
    }

    const buffer = await timetableService.exportService(req);

    res.send(buffer);
});

export const mppHistory = asyncHandler(async (req, res) => {
    const projectId = req.projectId;
    if (!projectId) {
        return res.status(400).json({
            success: false,
            message: req.__('messages.project_id_required')
        });
    }

    const result = await Timetable.find({ projectId }).select('importedFrom importedAt importedBy').sort({ createdAt: -1 }).populate('importedBy', 'nameAr nameEn');
    res.json({
        success: true,
        data: result
    });
});



