import Project from "../models/Project.js";
import Evidence from "../models/Evidence.js";
import ReportService from "./reportService.js";
import CostAnalysisService from "./CostAnalysisService .js";
import mongoose from "mongoose";

export default class DashboardService {
    constructor() {
        this.reportService = new ReportService();
    }

    async getReports(req) {
        const projectId = req.projectId;
        const project = await Project.findById(projectId);
        const financialReport = this.reportService.financialReportService(req);
        const projectActualCompletion = project.actualCompletionRate;
        const projectPlannedCompletion = project.plannedCompletionRate;
        const reviewsReport = await this.getReviewReport(projectId);
        const costReport = await CostAnalysisService.generateCostReport(projectId);

        return {
            financialReport,
            projectActualCompletion,
            projectPlannedCompletion,
            reviewsReport,
            costReport
        };
    }
    
    async getReviewReport(projectId) {
        const statusMap = {
            0: 'Pending',
            1: 'Open',
            2: 'Approved',
            3: 'Approved with comments',
            4: 'Revise and resubmit',
            5: 'Rejected',
            6: 'For information'
        };

        const objectId = typeof projectId === 'string' 
            ? new mongoose.Types.ObjectId(projectId) 
            : projectId;

        const evidenceRecords = await Evidence.find({ 
            projectId: objectId,
            $or: [
                { isDeleted: { $exists: false } },
                { isDeleted: false }
            ]
        }).lean();

        if (!evidenceRecords || evidenceRecords.length === 0) {
            return {};
        }

        const db = mongoose.connection.db;
        const aggregation = await db.collection('evidences').aggregate([
            {
                $match: { 
                    projectId: objectId,
                    $or: [
                        { isDeleted: { $exists: false } },
                        { isDeleted: false }
                    ]
                }
            },
            {
                $group: {
                    _id: "$status",
                    total: { $sum: 1 }
                }
            }
        ]).toArray();

        const totals = aggregation.reduce((acc, curr) => {
            const statusLabel = statusMap[curr._id] || `Unknown (${curr._id})`;
            acc[statusLabel] = curr.total;
            return acc;
        }, {});

        return totals;
    }
}