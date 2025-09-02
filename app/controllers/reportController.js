import ReportService from '../services/reportService.js';
import asyncHandler from '../utils/asyncHandler.js';

const reportService = new ReportService();

export const getMainInformation = asyncHandler(async (req, res) => {
    const result = await reportService.getMainInformationService(req);
    res.status(200).json({ success: true, data: result });
});

export const projectStatusReport = asyncHandler(async (req, res) => {
    const result = await reportService.projectStatusReportService(req);
    res.status(200).json({ success: true, data: result });
});

export const financialReport = asyncHandler(async (req, res) => {
    const result = await reportService.financialReportService(req);
    res.status(200).json({ success: true, data: result });
});
