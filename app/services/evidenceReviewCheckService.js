import mongoose from 'mongoose';
import Check from '../models/EvidenceReviewCheck.js';
import { uploadFileToS3 } from '../utils/fileUploadService.js';
import BaseService from './baseService.js';

export default class EvidenceReviewCheckService extends BaseService {
    constructor() {
        super(Check);
    }

    async getChecksByEvidenceIdService(req) {
        const page = parseInt(req.query.page || 1);
        const limit = parseInt(req.query.limit || 10);
        const skip = (page - 1) * limit;

        const checks = await Check.find({ evidenceId: req.params.evidenceId })
            .populate('createdBy', 'nameEn username')
            .populate('modifiedBy', 'nameEn username')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await Check.countDocuments({ evidenceId: req.params.evidenceId });

        return {
            checks,
            current: page,
            pages: Math.ceil(total / limit),
            total
        };
    }

    async addCheckService(req) {
        const {
            evidenceId,
            evidenceReviewId,
            recommendationStatus,
            revision
        } = req.body;

        const check = new Check({
            evidenceId,
            evidenceReviewId,
            recommendationStatus,
            revision,
            createdBy: req.user.userId
        });
        await check.save();
        return check
    }

    async updateCheckService(req) {
        const checkId = req.params.id;        
        const {
            recommendationStatus,
            revision
        } = req.body;
        const check = await Check.findById(checkId);
        if (!check) {
            throw new Error(req.__('messages.check_not_found')); // or use a custom error handler
        }

        if (recommendationStatus !== undefined) check.recommendationStatus = recommendationStatus;
        if (revision !== undefined) check.revision = revision;

        check.modifiedBy = req.user.userId;

        // Save the updated check
        await check.save();
        return check;
    }

}