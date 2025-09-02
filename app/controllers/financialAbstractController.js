import FinancialAbstractService from '../services/financialAbstractService.js';
import asyncHandler from '../utils/asyncHandler.js';


const financialAbstractService = new FinancialAbstractService();

export const addFinancialAbstract = asyncHandler(async (req, res) => {
    const result = await financialAbstractService.addFinancialAbstractService(req);
    res.status(200).json({ success: true, data: result });
});

export const updateFinancialAbstract = asyncHandler(async (req, res) => {
    const result = await financialAbstractService.updateFinancialAbstractService(req);
    res.status(200).json({ success: true, data: result });
});

export const getAllFinancialAbstracts = asyncHandler(async (req, res) => {
    const result = await financialAbstractService.getAllFinancialAbstractsService(req);
    res.status(200).json({ success: true, data: result });
});

export const getFinancialAbstractById = asyncHandler(async (req, res) => {
    const result = await financialAbstractService.getFinancialAbstractByIdService(req);
    res.status(200).json({ success: true, data: result });
});

export const bulkDeleteFinancialAbstracts = asyncHandler(async (req, res) => {
    const result = await financialAbstractService.deleteBulk(req);
    res.status(200).json({ success: true, data: result });
});

export const deleteFinancialAbstract = asyncHandler(async (req, res) => {
    const result = await financialAbstractService.deleteOne(req);
    res.status(200).json({ success: true, data: result });
});

