import mongoose from 'mongoose';

export const risksFilters = (req) => {
    const {
        nameAr,
        nameEn,
        category,
        source,
        effectField,
        effect,
        probability,
        status,
        sortBy = 'createdAt',
        sortOrder = 'desc',
        search
    } = req.query;

    const filters = {};

    if (nameAr) filters.nameAr = { $regex: nameAr, $options: 'i' };
    if (nameEn) filters.nameEn = { $regex: nameEn, $options: 'i' };
    if (category) filters.category = { $regex: category, $options: 'i' };
    if (source) filters.source = { $regex: source, $options: 'i' };
    if (effectField) filters.effectField = { $regex: effectField, $options: 'i' };

    // Add exact match filterss
    if (effect) filters.effect = effect;
    if (probability) filters.probability = probability;
    if (status) filters.status = status;

    if (search) {
        filters.$or = [
            { nameAr: { $regex: search, $options: 'i' } },
            { nameEn: { $regex: search, $options: 'i' } },
            { descriptionAr: { $regex: search, $options: 'i' } },
            { descriptionEn: { $regex: search, $options: 'i' } },
            { category: { $regex: search, $options: 'i' } },
            { source: { $regex: search, $options: 'i' } },
            { effectField: { $regex: search, $options: 'i' } },
            { riskManagementStrategy: { $regex: search, $options: 'i' } },
            { procedures: { $regex: search, $options: 'i' } },
            { comments: { $regex: search, $options: 'i' } }
        ];
    }

    const sortDirection = sortOrder === 'desc' ? -1 : 1;
    const sortObj = { [sortBy]: sortDirection };
    return { sortObj, filters };
}