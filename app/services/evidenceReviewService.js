import mongoose from 'mongoose';
import Reviews from '../models/EvidenceReview.js';
import Evidence from '../models/Evidence.js';
import EvidenceReviewAttachment from '../models/EvidenceReviewAttachment.js';
import { uploadFileToS3 } from '../utils/fileUploadService.js';
import EvidenceReview from '../models/EvidenceReview.js';

export default class EvidenceReviewService {

    static async getReviewsByEvidenceIdService(req) {
        const page = parseInt(req.query.page || 1);
        const limit = parseInt(req.query.limit || 10);
        const skip = (page - 1) * limit;
        const evidenceId = req.params.evidenceId;

        if (!mongoose.Types.ObjectId.isValid(evidenceId)) {
            throw new Error(req.__('messages.invalid_id'));
        }

        const evidence = await Evidence.findById(evidenceId);
        if (!evidence) {
            throw new Error(req.__('messages.evidence_not_found'));
        }

        const reviews = await Reviews.find({ evidenceId: evidenceId })
            .populate('createdBy', 'nameEn username')
            .populate('modifiedBy', 'nameEn username')
            .populate({
                path: 'attachments',
                select: '-evidenceId -projectId',
                populate: [
                    { path: 'createdBy', select: 'id nameEn nameAr' },
                    { path: 'modifiedBy', select: 'id nameEn nameAr' }
                ]
            })
            .populate({
                path: 'checks',
                select: '-evidenceId -projectId',
                populate: [
                    { path: 'createdBy', select: 'id nameEn nameAr' },
                    { path: 'modifiedBy', select: 'id nameEn nameAr' }
                ]
            })
            .populate('status_logs')
            .populate('notes')

            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await Reviews.countDocuments({ evidenceId: evidenceId });

        return {
            reviews,
            current: page,
            pages: Math.ceil(total / limit),
            total
        };
    }

    static async addReviewService(req) {
        const userId = req.user.userId;
        const {
            evidenceId,
            responseAr,
            responseEn,
            evidenceReviewAttachmentTypeId
        } = req.body;

        let attachmentUrl = null;

        const review = await Reviews.create({
            evidenceId,
            responseAr,
            responseEn,
            createdBy: userId
        });

        const evidence = await Evidence.findById(evidenceId);
        evidence.status = 1
        await evidence.save();


        if (req.file) {
            const latestAttachment = await EvidenceReviewAttachment.findOne({ evidenceReviewId: review._id })
                .sort({ createdAt: -1 })
                .select('revision')
                .exec();
            const revision = latestAttachment ? latestAttachment.revision + 1 : 1;
            attachmentUrl = await uploadFileToS3(req.file.buffer, req.file.originalname, 'evidence-review-attachment');
            await EvidenceReviewAttachment.create({
                evidenceId,
                evidenceReviewId: review._id,
                attachment: attachmentUrl,
                createdBy: userId,
                originalName: req.file.originalname,
                revision: revision,
                evidenceReviewAttachmentTypeId
            })
        }
        return review;
    }

    static async updateReviewBeforeStatusChangeService(req) {
        const userId = req.user.userId;
        const evidenceReviewId = req.params.id;
        const {
            responseAr,
            responseEn,
            evidenceReviewAttachmentTypeId
        } = req.body;
        

        if (!mongoose.Types.ObjectId.isValid(evidenceReviewId)) {
            throw new Error(req.__('messages.invalid_id'));
        }
        const evidenceReview = await EvidenceReview.findById(evidenceReviewId);

        if (!evidenceReview) {
            throw new Error(req.__('messages.evidence_review_not_found'));
        }

        const evidence = await Evidence.findById(evidenceReview.evidenceId);
        if (evidence.status > 1 || !evidence) {
            throw new Error(req.__('messages.evidence_review_update_not_allowed'));
        }


        evidenceReview.responseAr = responseAr;
        evidenceReview.responseEn = responseEn;
        evidenceReview.modifiedBy = userId;
        await evidenceReview.save();

        let attachmentUrl = null;

        const attachment = await EvidenceReviewAttachment.findOne({ evidenceReviewId: evidenceReviewId });
        if (req.file) {
            attachmentUrl = await uploadFileToS3(req.file.buffer, req.file.originalname, 'evidence-review-attachment');
            
            attachment.attachment = attachmentUrl;
            attachment.originalName = req.file.originalname;
            attachment.modifiedBy = userId;
            attachment.evidenceReviewAttachmentTypeId = evidenceReviewAttachmentTypeId
            await attachment.save();
        } else {
            attachment.evidenceReviewAttachmentTypeId = evidenceReviewAttachmentTypeId
        }
        return evidenceReview;
    }

    static async updateReviewVersionService(req) {
        const userId = req.user.userId;
        const evidenceReviewId = req.params.id;
        const {
            responseAr,
            responseEn,
            evidenceReviewAttachmentTypeId
        } = req.body;
        
        if (!mongoose.Types.ObjectId.isValid(evidenceReviewId)) {
            throw new Error(req.__('messages.invalid_id'));
        }
        const evidenceReview = await EvidenceReview.findById(evidenceReviewId);
        const evidenceId = evidenceReview.evidenceId;

        const evidence = await Evidence.findById(evidenceId);

        if (evidence.status < 1 || !evidence) {
            throw new Error(req.__('messages.evidence_review_update_not_allowed'));
        }

        if (!evidenceReview) {
            throw new Error(req.__('messages.evidence_review_not_found'));
        }

        evidenceReview.responseAr = responseAr;
        evidenceReview.responseEn = responseEn;
        evidenceReview.modifiedBy = userId;
        await evidenceReview.save();

        let attachmentUrl = null;

        if (req.file) {
            const latestAttachment = await EvidenceReviewAttachment.findOne({ evidenceReviewId: evidenceReviewId })
                .sort({ createdAt: -1 })
                .select('revision')
                .exec();
            const revision = latestAttachment ? latestAttachment.revision + 1 : 1;
            attachmentUrl = await uploadFileToS3(req.file.buffer, req.file.originalname, 'evidence-review-attachment');
            await EvidenceReviewAttachment.create({
                evidenceId,
                evidenceReviewId: evidenceReviewId,
                attachment: attachmentUrl,
                createdBy: userId,
                originalName: req.file.originalname,
                revision: revision,
                evidenceReviewAttachmentTypeId
            })
        }
        return evidenceReview;
    }
}