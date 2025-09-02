import Project from '../models/Project.js';
import ProjectFinancialAbstract from '../models/ProjectFinancialAbstract.js';
import Timetable from '../models/Timetable.js';

export default class ReportService {

    async getMainInformationService(req) {
        const projectId = req.projectId;
        return await Project.findById(projectId);
    }

    async projectStatusReportService(req) {
        // The projectPlugin will automatically filter by projectId
        return await Timetable.findOne().sort({ createdAt: -1 }).select('tasks');
    }

    async financialReportService(req) {
        const projectId = req.projectId;
        const project = await Project.findById(projectId);
        const contractValue = project.contractValue;

        // Aggregate totals grouped by status, filtering by project ID
        const aggregation = await ProjectFinancialAbstract.aggregate([
            {
                $match: { projectId: projectId, isDeleted: { $ne: true } }
            },
            {
                $group: {
                    _id: "$status",
                    total: { $sum: "$AbstractValueWithVat" }
                }
            }
        ]);
        // Convert aggregation results into an object for easy access
        const totals = aggregation.reduce((acc, curr) => {
            acc[curr._id] = curr.total;
            return acc;
        }, {});

        const totalAbstractUnderRequest = totals["under_request"] || 0;
        const totalAbstractApproval = totals["approval"] || 0;
        const totalAbstractApprovedAndPendingDisbursement = totals["approved_and_pending_disbursement"] || 0;
        const totalAbstractPendingApproval = totals["pending_approval"] || 0;
        const totalAbstractDisbursed = totals["disbursed"] || 0;

        // Contract value left and percentage
        const contractValueLeft = contractValue - totalAbstractDisbursed;
        const contractValueLeftPercentage = contractValue > 0
            ? (contractValueLeft / contractValue) * 100
            : 0;

        // Helper for percentage calculation
        const percentOfContract = (value) => contractValue > 0 ? (value / contractValue) * 100 : 0;

        return {
            contractValue,

            totalAbstractUnderRequest,
            totalAbstractUnderRequestPercentage: Number(percentOfContract(totalAbstractUnderRequest).toFixed(2)),

            totalAbstractApproval,
            totalAbstractApprovalPercentage: Number(percentOfContract(totalAbstractApproval).toFixed(2)),

            totalAbstractApprovedAndPendingDisbursement,
            totalAbstractApprovedAndPendingDisbursementPercentage: Number(percentOfContract(totalAbstractApprovedAndPendingDisbursement).toFixed(2)),

            totalAbstractPendingApproval,
            totalAbstractPendingApprovalPercentage: Number(percentOfContract(totalAbstractPendingApproval).toFixed(2)),

            totalAbstractDisbursed,
            totalAbstractDisbursedPercentage: Number(percentOfContract(totalAbstractDisbursed).toFixed(2)),

            contractValueLeft,
            contractValueLeftPercentage: Number(percentOfContract(contractValueLeft).toFixed(2))
        };
    }
}