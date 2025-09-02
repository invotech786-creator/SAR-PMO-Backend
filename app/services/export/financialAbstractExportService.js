// services/financialAbstractExportService.js
import XLSXExporter from '../../utils/xlsxExporter.js';
import ProjectFinancialAbstract from '../../models/ProjectFinancialAbstract.js'; // Adjust path

class FinancialAbstractExportService {
  constructor() {
    this.exporter = new XLSXExporter();
  }

  /**
   * Define column configuration for financial abstract export
   */
  getFinancialAbstractColumns() {
    return [
      { key: 'abstractNo', header: 'Abstract No', transform: (v) => v ?? '' },
      {
        key: 'startDate',
        header: 'Start Date',
        transform: (v) => v ? new Date(v).toLocaleDateString('en-US') : ''
      },
      {
        key: 'endDate',
        header: 'End Date',
        transform: (v) => v ? new Date(v).toLocaleDateString('en-US') : ''
      },
      {
        key: 'AbstractValueWithoutVat',
        header: 'Value Without VAT',
        transform: (v) => (v != null ? v : '')
      },
      {
        key: 'AbstractValueWithVat',
        header: 'Value With VAT',
        transform: (v) => (v != null ? v : '')
      },
      {
        key: 'vatValue',
        header: 'VAT Value',
        transform: (v) => (v != null ? v : '')
      },
      { key: 'status', header: 'Status', transform: (v) => v || '' },
      { key: 'attachment', header: 'Attachment', transform: (v) => v || '' },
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
   * Export financial abstracts to XLSX
   * @param {Object} filters - MongoDB filters
   * @param {Object} options - Export options
   * @returns {Buffer} XLSX file buffer
   */
  async exportFinancialAbstracts(filters = {}, options = {}) {
    try {
      const query = {
        isDeleted: false,
        ...filters
      };

      console.log('Executing financial abstract query with filters:', JSON.stringify(query));

      const abstracts = await ProjectFinancialAbstract.find(query)
        .populate('createdBy', 'nameEn')
        .populate('modifiedBy', 'nameEn')
        .lean();

      console.log(`Found ${abstracts.length} financial abstracts matching criteria`);

      if (abstracts.length === 0) {
        throw new Error('No financial abstracts found matching the criteria');
      }

      const columns = this.getFinancialAbstractColumns();

      if (!columns || columns.length === 0) {
        throw new Error('No column definitions found');
      }

      console.log(`Using ${columns.length} column definitions`);

      const exportOptions = {
        data: abstracts,
        columns: columns,
        sheetName: options.sheetName || 'Financial Abstracts Report',
        formatting: {
          columnWidths: [
            { wch: 15 }, // Abstract No
            { wch: 15 }, // Start Date
            { wch: 15 }, // End Date
            { wch: 20 }, // Value Without VAT
            { wch: 20 }, // Value With VAT
            { wch: 15 }, // VAT Value
            { wch: 15 }, // Status
            { wch: 25 }, // Attachment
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

      console.log('Financial abstract export completed successfully');
      return buffer;
    } catch (error) {
      console.error('FinancialAbstractExportService error:', error);
      throw new Error(`Failed to export financial abstracts: ${error.message}`);
    }
  }
}

export default FinancialAbstractExportService;
