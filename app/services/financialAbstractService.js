import ProjectFinancialAbstract from '../models/ProjectFinancialAbstract.js';
import { uploadFileToS3 } from '../utils/fileUploadService.js';
import BaseService from './baseService.js';

export default class FinancialAbstractService extends BaseService {
    constructor() {
        super(ProjectFinancialAbstract)
    }


    async getAllFinancialAbstractsService(req) {
        const filters = {
            projectId: req.projectId,
            isDeleted: { $ne: true }
        };

        Object.keys(req.query).forEach(key => {
            if (req.query[key] !== undefined && req.query[key] !== '') {
                if (['abstractNo', 'AbstractValueWithoutVat', 'AbstractValueWithVat', 'vatValue'].includes(key)) {
                    filters[key] = Number(req.query[key]);
                } else if (['startDate', 'endDate'].includes(key)) {
                    filters[key] = new Date(req.query[key]);
                } else {
                    filters[key] = { $regex: req.query[key], $options: 'i' };
                }
            }
        });

        return await ProjectFinancialAbstract.find(filters).sort({ createdAt: -1 });
    }

    async getFinancialAbstractByIdService(req) {
        const { id } = req.params;
        const financialAbstract = await ProjectFinancialAbstract.findById(id);

        if (!financialAbstract) {
            throw new Error(req.__('messages.financial_abstract_not_found'));
        }

        return financialAbstract;
    }

    
    async addFinancialAbstractService(req) {
        const {
            abstractNo, startDate, endDate, AbstractValueWithoutVat,
            AbstractValueWithVat, vatValue, status
        } = req.body;

        let attachment = null;
        if (req.file) {
            try {
                attachment = await uploadFileToS3(
                    req.file.buffer,
                    req.file.originalname,
                    'financial-abstract'
                );
            } catch (error) {
                console.error('File upload error:', error);
                throw new Error('File upload failed: ' + error.message);
            }
        }

        const createdBy = req.user?.userId || null;

        const financialAbstract = new ProjectFinancialAbstract({
            abstractNo,
            startDate,
            endDate,
            AbstractValueWithoutVat,
            AbstractValueWithVat,
            vatValue,
            status,
            attachment,
            projectId: req.projectId,
            createdBy
        });

        await financialAbstract.save();
        return financialAbstract;
    }

    async updateFinancialAbstractService(req) {
        const { id } = req.params;
        const data = req.body;

        const financialAbstract = await ProjectFinancialAbstract.findById(id);

        if (!financialAbstract) {
            throw new Error(req.__('messages.financial_abstract_not_found'));
        }

        // Define allowed fields for update
        const allowedFields = [
            'abstractNo',
            'startDate',
            'endDate',
            'AbstractValueWithoutVat',
            'AbstractValueWithVat',
            'vatValue',
            'status',
            'attachment'
        ];

        for (const field of allowedFields) {
            if (data[field] !== undefined) {
                if ((field === 'startDate' || field === 'endDate') && data[field]) {
                    financialAbstract[field] = new Date(data[field]);
                } else {
                    financialAbstract[field] = data[field];
                }
            }
        }

        financialAbstract.modifiedBy = req.user?.userId;
        financialAbstract.updatedAt = new Date();

        await financialAbstract.save();
        return financialAbstract;
    }


}