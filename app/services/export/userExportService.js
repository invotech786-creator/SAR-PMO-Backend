// services/userExportService.js
import XLSXExporter from '../../utils/xlsxExporter.js';
import User from '../../models/User.js'; // Adjust path as needed

class UserExportService {
  constructor() {
    this.exporter = new XLSXExporter();
  }

  /**
   * Define column configuration for user export
   */
  getUserColumns() {
    return [
      {
        key: 'nameAr',
        header: 'Arabic Name',
        transform: (value) => value || 'N/A'
      },
      {
        key: 'nameEn',
        header: 'English Name',
        transform: (value) => value || 'N/A'
      },
      {
        key: 'email',
        header: 'Email Address'
      },
      {
        key: 'phone',
        header: 'Phone Number'
      },
      {
        key: 'username',
        header: 'Username'
      },
      {
        key: 'roleId',
        header: 'Role',
        path: 'roleId.name', // If populated
        transform: (value) => {
          if (typeof value === 'object' && value?.name) {
            return value.name;
          }
          return value || 'No Role';
        }
      },
      {
        key: 'jobTitleId',
        header: 'Job Title',
        path: 'jobTitleId.title', // If populated
        transform: (value) => {
          if (typeof value === 'object' && value?.title) {
            return value.title;
          }
          return value || 'No Job Title';
        }
      },
      {
        key: 'companyId',
        header: 'Company',
        path: 'companyId.name', // If populated
        transform: (value) => {
          if (typeof value === 'object' && value?.name) {
            return value.name;
          }
          return value || 'No Company';
        }
      },
      {
        key: 'createdAt',
        header: 'Created Date',
        transform: (value) => {
          return value ? new Date(value).toLocaleDateString('en-US') : '';
        }
      },
      {
        key: 'updatedAt',
        header: 'Last Modified',
        transform: (value) => {
          return value ? new Date(value).toLocaleDateString('en-US') : '';
        }
      },
      {
        key: 'isDeleted',
        header: 'Status',
        transform: (value) => value ? 'Deleted' : 'Active'
      }
    ];
  }

  /**
   * Export users to XLSX
   * @param {Object} filters - MongoDB filters
   * @param {Object} options - Export options
   * @returns {Buffer} XLSX file buffer
   */
  async exportUsers(filters = {}, options = {}) {
    try {
      // Default filter to exclude deleted users unless specifically requested
      const query = {
        isDeleted: false,
        ...filters
      };

      console.log('Executing user query with filters:', JSON.stringify(query)); // Debug log

      // Fetch users with populated references
      const users = await User.find(query)
        .populate('roleId', 'name')
        .populate('jobTitleId', 'title')
        .populate('companyId', 'name')
        .populate('createdBy', 'nameEn')
        .populate('modifiedBy', 'nameEn')
        .lean(); // Use lean() for better performance

      console.log(`Found ${users.length} users matching criteria`); // Debug log

      if (users.length === 0) {
        throw new Error('No users found matching the criteria');
      }

      const columns = this.getUserColumns();
      
      if (!columns || columns.length === 0) {
        throw new Error('No column definitions found');
      }

      console.log(`Using ${columns.length} column definitions`); // Debug log
      
      const exportOptions = {
        data: users,
        columns: columns,
        sheetName: options.sheetName || 'Users Report',
        formatting: {
          columnWidths: [
            { wch: 20 }, // Arabic Name
            { wch: 20 }, // English Name
            { wch: 25 }, // Email
            { wch: 15 }, // Phone
            { wch: 15 }, // Username
            { wch: 15 }, // Role
            { wch: 20 }, // Job Title
            { wch: 20 }, // Company
            { wch: 12 }, // Created Date
            { wch: 12 }, // Last Modified
            { wch: 10 }  // Status
          ]
        }
      };

      console.log('Calling XLSXExporter with options'); // Debug log

      const buffer = await this.exporter.exportToXLSX(exportOptions);

      if (!buffer) {
        throw new Error('XLSXExporter returned null/undefined buffer');
      }

      console.log('Export completed successfully'); // Debug log
      return buffer;
    } catch (error) {
      console.error('UserExportService error:', error);
      throw new Error(`Failed to export users: ${error.message}`);
    }
  }
}

export default UserExportService;