import Evidence from '../models/Evidence.js';
import mongoose from 'mongoose';
import { formatEvidence } from '../helpers/evidenceFormatHelper.js';
import BaseService from './baseService.js';
import EvidenceCategory from '../models/EvidenceCategory.js';
import EvidenceStatusLog from '../models/EvidenceStatusLog.js';
import EvidenceReviewAttachment from '../models/EvidenceReviewAttachment.js';

export default class EvidenceService extends BaseService {

    constructor() {
        super(Evidence);
    }

    async getAllEvidencesService(query) {
        const {
            page = 1,
            limit = 10,
            search = '',
            categoryId,
            status,
            sortBy = 'createdAt',
            sortOrder = 'desc',
        } = query;

        const skip = (parseInt(page) - 1) * parseInt(limit);
        const sortDirection = sortOrder === 'asc' ? 1 : -1;

        // Build filter object
        const filter = {};

        // Search functionality
        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: 'i' } },
                { titleEn: { $regex: search, $options: 'i' } },
                { refNo: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
                { descriptionEn: { $regex: search, $options: 'i' } }
            ];
        }

        // Filter by category
        if (categoryId && mongoose.Types.ObjectId.isValid(categoryId)) {
            filter.categoryId = categoryId;
        }

        // Filter by status
        if (status !== undefined && status !== '') {
            filter.status = parseInt(status);
        }


        // Execute queries
        const [evidences, total] = await Promise.all([
            Evidence.find(filter)
                .populate('categoryId', 'title')
                .populate('createdBy', 'nameEn nameAr email')
                .populate('modifiedBy', 'nameEn nameAr email')
                .populate('statusUpdatedBy', 'nameEn nameAr email')
                .sort({ [sortBy]: sortDirection })
                .skip(skip)
                .limit(parseInt(limit)),
            Evidence.countDocuments(filter)
        ]);

        return {
            evidences: evidences,
            current: parseInt(page),
            Pages: Math.ceil(total / parseInt(limit)),
            total: total,
        };
    }

    // Get evidence by ID
    async getEvidenceByIdService(req) {
        const id = req.params.id;
        const evidence = await Evidence.findById(id)
            .populate('categoryId', 'title titleEn')
            .populate('createdBy', 'nameEn nameAr email')
            .populate('modifiedBy', 'nameEn nameAr email')
            .populate('statusUpdatedBy', 'nameEn nameAr email')
            .populate({
                path: 'reviews',
                populate: [
                    { path: 'checks', populate: { path: 'createdBy', select: 'id nameEn nameAr' } },
                    { path: 'status_logs', populate: { path: 'createdBy', select: 'id nameEn nameAr' } },
                    { path: 'notes', populate: { path: 'createdBy', select: 'id nameEn nameAr' } },
                    { path: 'attachments', populate: { path: 'createdBy', select: 'id nameEn nameAr' } },
                    { path: 'createdBy', select: 'id nameEn nameAr' }
                ]
            });

        if (!evidence) {
            throw new Error(req.__('messages.evidence_not_found'));
        }

        return formatEvidence(evidence);
    }

    // Create new evidence
    async createEvidenceService(req) {
        const { titleAr, titleEn, parentId, descriptionAr, descriptionEn, percentage } = req.body;
        let { refNo } = req.body;
        const userId = req.user.userId;
        if (!refNo) {
            const lastEvidence = await Evidence.findOne({ categoryId: parentId }).sort({ refNo: -1 }).select('refNo').lean();
            if (lastEvidence && lastEvidence.refNo) {
                const parts = lastEvidence.refNo.split('.');
                const lastPart = parseInt(parts[parts.length - 1], 10);

                // Check if it's a valid number
                if (!isNaN(lastPart)) {
                    parts[parts.length - 1] = (lastPart + 1).toString();
                    refNo = parts.join('.');
                } else {
                    throw new Error('Invalid refNo format');
                }
            } else {
                await EvidenceCategory.findById(parentId).then((category) => {
                    refNo = category.refNo + '.1';
                });
            }
        }
        const newEvidence = new Evidence({
            titleAr,
            titleEn,
            categoryId: parentId,
            refNo,
            descriptionAr,
            descriptionEn,
            percentage,
            createdBy: userId
        });

        await newEvidence.save();
        req.params.id = newEvidence._id;
        return newEvidence;
    }

    // Update evidence
    async updateEvidenceService(req) {
        const id = req.params.id;
        const { titleAr, titleEn, descriptionAr, descriptionEn, percentage, status } = req.body;
        const userId = req.user.userId;

        const evidence = await Evidence.findById(id);
        if (!evidence) {
            throw new Error(req.__('messages.evidence_not_found'));
        }
        const statusChanged = status !== undefined && status !== evidence.status;

        const updateData = { titleAr, titleEn, descriptionAr, descriptionEn, percentage, status };
        Object.entries(updateData).forEach(([key, value]) => {
            if (value !== undefined) {
                evidence[key] = value;
            }
        });

        evidence.modifiedBy = userId;
        if (statusChanged) {
            evidence.statusUpdatedBy = userId;
            evidence.statusUpdatedAt = new Date();
        }
        await evidence.save();
        return evidence;
    }

    // Update evidence status
    async updateEvidenceStatusService(req) {
        const id = req.params.id;
        const userId = req.user.userId;
        const statusData = req.body;
        const evidence = await Evidence.findById(id);

        if (!evidence) {
            throw new Error(req.__('messages.evidence_not_found'));
        }

        // Update status fields
        evidence.status = statusData.status;
        evidence.statusUpdatedBy = userId;
        evidence.statusUpdatedAt = new Date();
        evidence.modifiedBy = userId;


        // If status is approved (2) or approved with comments (3), set closed date
        if (statusData.status === 2 || statusData.status === 3) {
            evidence.finalApprovedAt = new Date();
            evidence.finalApprovedBy = userId;
        }

        await evidence.save();
        req.params.id = id;

        const latestAttachment = await EvidenceReviewAttachment.findOne({ evidenceId: id })
            .sort({ createdAt: -1 });
        const revision = latestAttachment ? latestAttachment.revision : 1;

        EvidenceStatusLog.create({
            evidenceId: id,
            status: statusData.status,
            revision: revision,
            createdBy: userId
        });
        return evidence;
    }
}