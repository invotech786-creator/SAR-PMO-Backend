import AttachmentType from '../models/EvidenceReviewAttachmentType.js'; // adjust path as needed
import mongoose from 'mongoose';


export default class EvidenceReviewAttachmentTypeService {

    static async getAllAttachmentTypesService(query) {
        // You can expand with filters, pagination, sorting from query if needed

        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 20;
        const skip = (page - 1) * limit;

        const attachmentTypes = await AttachmentType.find()
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });

        return attachmentTypes;
    };

    static async getAttachmentTypeByIdService(req) {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new Error('messages.invalid_id');
        }
        const attachmentType = await AttachmentType.findById(id);
        return attachmentType;
    };

    static async addAttachmentTypeService(req) {
        const attachmentTypeData = req.body;
        const createdBy = req.user.userId;

        const attachmentType = new AttachmentType({
            nameEn: attachmentTypeData.nameEn?.trim(),
            nameAr: attachmentTypeData.nameAr?.trim(),
            createdBy: createdBy,
        });

        await attachmentType.save();
        return attachmentType;
    };
}
