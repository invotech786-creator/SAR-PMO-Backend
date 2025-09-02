// services/riskExportService.js
import XLSXExporter from '../../utils/xlsxExporter.js';
import Risk from '../../models/Risk.js'; // Adjust path as needed

class RiskExportService {
  constructor() {
    this.exporter = new XLSXExporter();
  }

  /**
   * Define column configuration for risk export
   */
  getRiskColumns() {
    return [
      { key: 'nameAr', header: 'Arabic Name', transform: (v) => v || 'N/A' },
      { key: 'nameEn', header: 'English Name', transform: (v) => v || 'N/A' },
      { key: 'descriptionAr', header: 'Description (AR)', transform: (v) => v || '' },
      { key: 'descriptionEn', header: 'Description (EN)', transform: (v) => v || '' },
      { key: 'category', header: 'Category', transform: (v) => v || '' },
      { key: 'source', header: 'Source', transform: (v) => v || '' },
      { key: 'effectField', header: 'Effect Field', transform: (v) => v || '' },
      { key: 'effect', header: 'Effect', transform: (v) => v || '' },
      { key: 'probability', header: 'Probability', transform: (v) => v || '' },
      { key: 'expectedDate', header: 'Expected Date', transform: (v) => v ? new Date(v).toLocaleDateString('en-US') : '' },
      { key: 'riskManagementStrategy', header: 'Risk Management Strategy', transform: (v) => v || '' },
      { key: 'procedures', header: 'Procedures', transform: (v) => v || '' },
      { key: 'status', header: 'Status', transform: (v) => v || '' },
      { key: 'comments', header: 'Comments', transform: (v) => v || '' },
      {
        key: 'createdBy',
        header: 'Created By',
        path: 'createdBy.nameEn',
        transform: (value) => {
          if (typeof value === 'object' && value?.nameEn) return value.nameEn;
          return value || '';
        }
      },
      {
        key: 'modifiedBy',
        header: 'Modified By',
        path: 'modifiedBy.nameEn',
        transform: (value) => {
          if (typeof value === 'object' && value?.nameEn) return value.nameEn;
          return value || '';
        }
      },
      {
        key: 'createdAt',
        header: 'Created Date',
        transform: (v) => v ? new Date(v).toLocaleDateString('en-US') : ''
      },
      {
        key: 'updatedAt',
        header: 'Last Modified',
        transform: (v) => v ? new Date(v).toLocaleDateString('en-US') : ''
      },
      {
        key: 'isDeleted',
        header: 'Record Status',
        transform: (v) => v ? 'Deleted' : 'Active'
      }
    ];
  }

  /**
   * Export risks to XLSX
   * @param {Object} filters - MongoDB filters
   * @param {Object} options - Export options
   * @returns {Buffer} XLSX file buffer
   */
  async exportRisks(filters = {}, options = {}) {
    try {
      // Default filter to exclude deleted unless specifically requested
      const query = {
        isDeleted: false,
        ...filters
      };

      console.log('Executing risk query with filters:', JSON.stringify(query));

      const risks = await Risk.find(query)
        .populate('createdBy', 'nameEn')
        .populate('modifiedBy', 'nameEn')
        .lean();

      console.log(`Found ${risks.length} risks matching criteria`);

      if (risks.length === 0) {
        throw new Error('No risks found matching the criteria');
      }

      const columns = this.getRiskColumns();

      if (!columns || columns.length === 0) {
        throw new Error('No column definitions found');
      }

      console.log(`Using ${columns.length} column definitions`);

      const exportOptions = {
        data: risks,
        columns: columns,
        sheetName: options.sheetName || 'Risks Report',
        formatting: {
          columnWidths: [
            { wch: 20 }, // Arabic Name
            { wch: 20 }, // English Name
            { wch: 30 }, // Description (AR)
            { wch: 30 }, // Description (EN)
            { wch: 20 }, // Category
            { wch: 20 }, // Source
            { wch: 20 }, // Effect Field
            { wch: 20 }, // Effect
            { wch: 15 }, // Probability
            { wch: 15 }, // Expected Date
            { wch: 30 }, // Risk Management Strategy
            { wch: 30 }, // Procedures
            { wch: 15 }, // Status
            { wch: 30 }, // Comments
            { wch: 20 }, // Created By
            { wch: 20 }, // Modified By
            { wch: 15 }, // Created Date
            { wch: 15 }, // Last Modified
            { wch: 10 }  // Record Status
          ]
        }
      };

      console.log('Calling XLSXExporter with options');

      const buffer = await this.exporter.exportToXLSX(exportOptions);

      if (!buffer) {
        throw new Error('XLSXExporter returned null/undefined buffer');
      }

      console.log('Risk export completed successfully');
      return buffer;
    } catch (error) {
      console.error('RiskExportService error:', error);
      throw new Error(`Failed to export risks: ${error.message}`);
    }
  }
}

export default RiskExportService;
