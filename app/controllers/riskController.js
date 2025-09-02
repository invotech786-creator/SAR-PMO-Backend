import RiskService from "../services/riskService.js";
import asyncHandler from '../utils/asyncHandler.js';


const riskService = new RiskService();

export const getAllRisks = asyncHandler(async (req, res) => {
    const result = await riskService.getAllRisksService(req);
    res.status(200).json({ success: true, data: result });
});

export const getRiskById = asyncHandler(async (req, res) => {
    const result = await riskService.getRiskByIdService(req);
    res.status(200).json({ success: true, data: result });
});

export const addRisk = asyncHandler(async (req, res) => {
    const result = await riskService.addRiskService(req);
    res.status(200).json({ success: true, data: result });
});

export const updateRisk = asyncHandler(async (req, res) => {
    const result = await riskService.updateRiskService(req);
    res.status(200).json({ success: true, data: result });
});


export const bulkDeleteRisks = asyncHandler(async (req, res) => {
    const result = await riskService.deleteBulk(req);
    res.status(200).json({ success: true, data: result });
});

export const deleteRisk = asyncHandler(async (req, res) => {
    const result = await riskService.deleteOne(req);
    res.status(200).json({ success: true, data: result });
});
