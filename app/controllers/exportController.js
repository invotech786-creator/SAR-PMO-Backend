import { risksFilters } from "../models/filters/risksFilters.js";
import { usersFilters } from "../models/filters/userFilters.js";
import FinancialAbstractExportService from "../services/export/financialAbstractExportService.js";
import RiskExportService from "../services/export/riskExportService.js";
import UserExportService from "../services/export/userExportService.js";
import { exportHandler } from "../utils/exportHandler.js";


const userExportService = new UserExportService();
const riskExportService = new RiskExportService();
const financialAbstractExportService = new FinancialAbstractExportService();

export const exportUsers = exportHandler(async (req) => {
    const filters = usersFilters(req);
    return await userExportService.exportUsers(filters, { sheetName: 'Users Report' });
}, 'Users Report', 'users_export');

export const exportRisks = exportHandler(async (req) => {
    const { filters } = risksFilters(req);
    return await riskExportService.exportRisks(filters, { sheetName: 'Risks Report' });
}, 'Risks Report', 'risks_export');

export const exportFinancialAbstracts = exportHandler(async (req) => {
    return await financialAbstractExportService.exportFinancialAbstracts({}, { sheetName: 'Financial abstract Report' });
}, 'Financial abstract Report', 'financial_abstract_export');