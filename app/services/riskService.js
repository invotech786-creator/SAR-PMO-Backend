import { risksFilters } from '../models/filters/risksFilters.js';
import Risk from '../models/Risk.js';
import BaseService from './baseService.js';

export default class RiskService extends BaseService {
    constructor() {
        super(Risk)
    }

    async getAllRisksService(req) {
        const {
            page = 1,
            limit = 10,
        } = req.query;
        const skip = (page - 1) * limit;

        const { sortObj, filters } = risksFilters(req);

        // Execute query with pagination
        const [risks, total] = await Promise.all([
            Risk.find(filters)
                .sort(sortObj)
                .skip(skip)
                .limit(parseInt(limit)),
            Risk.countDocuments(filters)
        ]);

        // Calculate pagination metadata
        const pages = Math.ceil(total / limit);
        return {
            risks,
            current: parseInt(page),
            pages,
            total,
            limit: parseInt(limit),
        };
    }

    async getRiskByIdService(req) {
        const { id } = req.params;

        const risk = await Risk.findById(id);

        if (!risk) {
            throw new Error('Risk not found or has been deleted');
        }

        return risk;
    }

    async addRiskService(req) {
        const userId = req.user.userId;
        const {
            nameAr,
            nameEn,
            descriptionAr,
            descriptionEn,
            category,
            source,
            effectField,
            effect,
            probability,
            expectedDate,
            riskManagementStrategy,
            procedures,
            status,
            comments
        } = req.body;

        const risk = new Risk({
            nameAr,
            nameEn,
            descriptionAr,
            descriptionEn,
            category,
            source,
            effectField,
            effect,
            probability,
            expectedDate: expectedDate ? new Date(expectedDate) : undefined,
            riskManagementStrategy,
            procedures,
            status: status || 'Active',
            comments,
            createdBy: userId,
            isDeleted: false
        });

        await risk.save();
        return risk;
    }

    async updateRiskService(req) {
        const { id } = req.params;
        const userId = req.user.userId;
        const data = req.body;

        // Find the risk by ID and check if it exists and is not deleted
        const risk = await Risk.findOne({ _id: id, isDeleted: false });

        if (!risk) {
            throw new Error('Risk not found or has been deleted');
        }

        // Define allowed fields for update
        const allowedFields = [
            'nameAr', 'nameEn', 'descriptionAr', 'descriptionEn', 'category',
            'source', 'effectField', 'effect', 'probability', 'expectedDate',
            'riskManagementStrategy', 'procedures', 'status', 'comments'
        ];

        // Update only allowed fields that are provided in the request body
        for (const field of allowedFields) {
            if (data[field] !== undefined) {
                if (field === 'expectedDate' && data[field]) {
                    risk[field] = new Date(data[field]);
                } else {
                    risk[field] = data[field];
                }
            }
        }
        risk.modifiedBy = userId;
        risk.updatedAt = new Date();
        await risk.save();
        return risk;
    }

}