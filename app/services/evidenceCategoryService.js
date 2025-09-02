import EvidenceCategory from '../models/EvidenceCategory.js';
import BaseService from './baseService.js';

export default class EvidenceCategoryService extends BaseService {

    constructor() {
        super(EvidenceCategory);
    }

    async getAllCategoriesService(query) {
        const {
            page = 1,
            limit = 10,
            search = '',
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
                { refNo: { $regex: search, $options: 'i' } }
            ];
        }

        // Filter by status
        if (status !== undefined && status !== '') {
            filter.status = parseInt(status);
        }

        // Execute queries
        const [evidenceCategory, total] = await Promise.all([
            EvidenceCategory.find({ ...filter, parentId: null })
                .populate('createdBy', 'nameAr nameEn email')
                .populate('modifiedBy', 'nameAr nameEn email')
                .populate({
                    path: 'children',
                    populate: [
                        { path: 'createdBy', select: 'nameAr nameEn email' },
                        { path: 'modifiedBy', select: 'nameAr nameEn email' },
                        {
                            path: 'evidences',
                            populate: [
                                { path: 'createdBy', select: 'nameAr nameEn email' },
                                { path: 'modifiedBy', select: 'nameAr nameEn email' },
                                { path: 'statusUpdatedBy', select: 'nameAr nameEn email' },
                            ],
                            options: { sort: { refNo: 1 } } // Sort evidences by refNo ascending
                        }
                    ],
                    options: { sort: { refNo: 1 } } // Sort children by refNo ascending
                })
                .sort({ refNo: 1 }) // Sort parents by refNo ascending
                .skip(skip)
                .limit(parseInt(limit)),
            EvidenceCategory.countDocuments({ ...filter, parentId: null })
        ]);

        return {
            evidenceCategory,
            current: parseInt(page),
            Pages: Math.ceil(total / parseInt(limit)),
            total: total,
        };
    }

    async getCategoriesAndSubCategoriesByProjectId(query) {
        const { projectId } = query;  // Get projectId from query
        const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = query;

        const skip = (parseInt(page) - 1) * parseInt(limit);
        const sortDirection = sortOrder === 'asc' ? 1 : -1;

        // Build filter object
        const filter = {
            projectId: projectId,  // Filter categories based on the projectId
            isDeleted: false      // Only get non-deleted categories
        };

        // Execute queries
        const [categories, total] = await Promise.all([
            EvidenceCategory.find({ ...filter, parentId: null })  // Get categories with no parent (top-level)
                .select('id titleAr titleEn refNo')  // Only select id and titleAr fields
                .populate({
                    path: 'children',  // Get subcategories
                    match: { isDeleted: false },  // Only get non-deleted subcategories
                    select: 'id titleAr titleEn refNo',  // Only select id and titleAr fields for subcategories
                })
                .sort({ [sortBy]: sortDirection })
                .skip(skip)
                .limit(parseInt(limit)),
            EvidenceCategory.countDocuments(filter),  // Get total count of categories and subcategories
        ]);

        return {
            categories: categories.map(category => ({
                id: category.id,
                titleAr: category.titleAr,
                titleEn: category.titleEn,
                refNo: category.refNo,
                subCategories: category.children.map(subCategory => ({
                    id: subCategory.id,
                    titleAr: subCategory.titleAr,
                    titleEn: subCategory.titleEn,
                    refNo: subCategory.refNo
                })),
            })),
            current: parseInt(page),
            Pages: Math.ceil(total / parseInt(limit)),
            total: total,
        };
    }

    async addEvidenceCategoryService(req) {
        const data = req.body;
        const userId = req.user.userId;

        let { refNo } = req.body;
        if (!refNo) {
            if (!data.parentId) {
                // Case 1: parentId is null - find last category with parentId null
                const lastEvidence = await EvidenceCategory.findOne({ parentId: null })
                    .sort({ refNo: -1 })
                    .select('refNo')
                    .lean();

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
                    // No previous category with parentId null exists, start with "1"
                    refNo = '1';
                }
            } else {
                // Case 2: parentId is not null - find last sibling (same parentId)
                const lastSibling = await EvidenceCategory.findOne({ parentId: data.parentId })
                    .sort({ refNo: -1 })
                    .select('refNo')
                    .lean();

                if (lastSibling && lastSibling.refNo) {
                    const parts = lastSibling.refNo.split('.');
                    const lastPart = parseInt(parts[parts.length - 1], 10);

                    // Check if it's a valid number
                    if (!isNaN(lastPart)) {
                        parts[parts.length - 1] = (lastPart + 1).toString();
                        refNo = parts.join('.');
                    } else {
                        throw new Error('Invalid refNo format');
                    }
                } else {
                    // No siblings exist, get parent's refNo and append ".1"
                    const parentCategory = await EvidenceCategory.findById(data.parentId).select('refNo').lean();
                    if (parentCategory && parentCategory.refNo) {
                        refNo = parentCategory.refNo + '.1';
                    } else {
                        throw new Error('Parent category not found or has invalid refNo');
                    }
                }
            }
        }
        const category = new EvidenceCategory({
            titleAr: data.titleAr,
            titleEn: data.titleEn,
            refNo,
            parentId: data.parentId,
            percentage: data.percentage,
            createdBy: userId
        });

        await category.save();
        return category;
    }

    async updateEvidenceCategoryService(req) {
        const { id } = req.params;
        const data = req.body;
        const userId = req.user.userId;

        const category = await EvidenceCategory.findById(id);
        if (!category) {
            throw new Error("Evidence category not found");
        }

        // Update only if field provided and not empty (trim for strings)
        if (data.titleAr !== undefined && data.titleAr.trim() !== "") {
            category.titleAr = data.titleAr;
        }
        if (data.titleEn !== undefined && data.titleEn.trim() !== "") {
            category.titleEn = data.titleEn;
        }
        if (data.refNo !== undefined && data.refNo.trim() !== "") {
            category.refNo = data.refNo;
        }
        // For parentId, assuming it can be null or some ObjectId string
        if (data.parentId !== undefined) {
            category.parentId = data.parentId;
        }

        if (data.percentage !== undefined) {
            category.percentage = data.percentage;
        }

        category.updatedBy = userId;
        category.updatedAt = new Date();

        await category.save();
        return category;
    }

}
