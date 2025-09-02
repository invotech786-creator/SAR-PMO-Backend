import DashboardService from "../services/dashboardService.js";
import asyncHandler from "../utils/asyncHandler.js";

const dashboardService = new DashboardService();

export const dashboardReports = asyncHandler(async (req, res) => {
    const result = await dashboardService.getReports(req);
    res.status(200).json({ success: true, data: result });
});
