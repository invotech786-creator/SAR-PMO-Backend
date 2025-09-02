// Complete module information including names and descriptions
export const MODULE_INFO = {
  'user-management': {
    name: 'User Management',
    nameAr: 'إدارة المستخدمين',
    description: 'Manage user accounts, profiles, and user-related operations',
    descriptionAr: 'إدارة حسابات المستخدمين والملفات الشخصية والعمليات المتعلقة بالمستخدمين'
  },
  'company-management': {
    name: 'Company Management',
    nameAr: 'إدارة الشركات', 
    description: 'Manage company information, settings, and organizational data',
    descriptionAr: 'إدارة معلومات الشركة والإعدادات والبيانات التنظيمية'
  },
  'job-title-management': {
    name: 'Job Title Management',
    nameAr: 'إدارة المسميات الوظيفية',
    description: 'Define and manage job titles and positions within the organization',
    descriptionAr: 'تعريف وإدارة المسميات الوظيفية والمناصب داخل المؤسسة'
  },
  'role-management': {
    name: 'Role Management',
    nameAr: 'إدارة الأدوار',
    description: 'Create and configure user roles and their permissions',
    descriptionAr: 'إنشاء وتكوين أدوار المستخدمين وصلاحياتهم'
  },
  'meeting-management': {
    name: 'Meeting Management',
    nameAr: 'إدارة الاجتماعات',
    description: 'Schedule, organize, and manage meetings and meeting-related activities',
    descriptionAr: 'جدولة وتنظيم وإدارة الاجتماعات والأنشطة المتعلقة بالاجتماعات'
  },
  'timetable-management': {
    name: 'Timetable Management',
    nameAr: 'إدارة الجدول الزمني',
    description: 'Create and manage schedules, timelines, and timetable-related functions',
    descriptionAr: 'إنشاء وإدارة الجداول الزمنية والجداول والوظائف المتعلقة بالجدولة'
  },
  'documents-management': {
    name: 'Documents Management',
    nameAr: 'إدارة المستندات',
    description: 'Handle document storage, file sharing, and file management operations',
    descriptionAr: 'التعامل مع تخزين المستندات ومشاركة الملفات وعمليات إدارة الملفات'
  },
  'project-management': {
    name: 'Project Management',
    nameAr: 'إدارة المشاريع',
    description: 'Manage projects, project data, and project-related operations',
    descriptionAr: 'إدارة المشاريع وبيانات المشاريع والعمليات المتعلقة بالمشاريع'
  },
  'evidence-management': {
    name: 'Evidence Management',
    nameAr: 'إدارة الأدلة',
    description: 'Manage evidence collection, documentation, and evidence-related processes',
    descriptionAr: 'إدارة جمع الأدلة والتوثيق والعمليات المتعلقة بالأدلة'
  },
  'evidence-review-management': {
    name: 'Evidence Review Management',
    nameAr: 'إدارة مراجعة الأدلة',
    description: 'Conduct and manage evidence reviews, evaluations, and review processes',
    descriptionAr: 'إجراء وإدارة مراجعات الأدلة والتقييمات وعمليات المراجعة'
  },
  'review-management': {
    name: 'Review Management',
    nameAr: 'إدارة المراجعات',
    description: 'Manage review processes, evidence collection, evidence reviews, and all review-related operations',
    descriptionAr: 'إدارة عمليات المراجعة وجمع الأدلة ومراجعات الأدلة وجميع العمليات المتعلقة بالمراجعة'
  },
  'settings-management': {
    name: 'Settings Management',
    nameAr: 'إدارة الإعدادات',
    description: 'Configure system settings and application preferences',
    descriptionAr: 'تكوين إعدادات النظام وتفضيلات التطبيق'
  },
  'export-management': {
    name: 'Export Management',
    nameAr: 'إدارة التصدير',
    description: 'Handle data export, report generation, and export-related operations',
    descriptionAr: 'التعامل مع تصدير البيانات وإنشاء التقارير والعمليات المتعلقة بالتصدير'
  },
  'dashboard-management': {
    name: 'Dashboard Management',
    nameAr: 'إدارة لوحة التحكم',
    description: 'Access dashboard, view analytics, and system overview information',
    descriptionAr: 'الوصول إلى لوحة التحكم وعرض التحليلات ومعلومات نظرة عامة على النظام'
  },
  'report-management': {
    name: 'Report Management',
    nameAr: 'إدارة التقارير',
    description: 'Access reports, view analytics, generate and manage project reports',
    descriptionAr: 'الوصول إلى التقارير وعرض التحليلات وإنشاء وإدارة تقارير المشاريع'
  }
};

// Legacy support - extract descriptions only
export const MODULE_DESCRIPTIONS = Object.keys(MODULE_INFO).reduce((acc, key) => {
  acc[key] = MODULE_INFO[key].description;
  return acc;
}, {});

// Permission definitions with IDs, names, and metadata
export const PERMISSION_DEFINITIONS = [
  // User Management (IDs: 1-6)
  { id: 1, key: 'USER_VIEW', name: 'user-management:view', module: 'user-management', action: 'view', displayName: 'View Users', displayNameAr: 'عرض المستخدمين' },
  { id: 2, key: 'USER_CREATE', name: 'user-management:create', module: 'user-management', action: 'create', displayName: 'Create Users', displayNameAr: 'إنشاء المستخدمين' },
  { id: 3, key: 'USER_UPDATE', name: 'user-management:update', module: 'user-management', action: 'update', displayName: 'Update Users', displayNameAr: 'تحديث المستخدمين' },
  { id: 4, key: 'USER_DELETE', name: 'user-management:delete', module: 'user-management', action: 'delete', displayName: 'Delete Users', displayNameAr: 'حذف المستخدمين' },
  { id: 5, key: 'USER_BULK_DELETE', name: 'user-management:bulk-delete', module: 'user-management', action: 'bulk-delete', displayName: 'Bulk Delete Users', displayNameAr: 'حذف المستخدمين بالجملة' },
  { id: 6, key: 'USER_TOGGLE_ACTIVITY', name: 'user-management:toggle-activity', module: 'user-management', action: 'toggle-activity', displayName: 'Toggle User Status', displayNameAr: 'تغيير حالة المستخدم' },
  { id: 7, key: 'USER_HISTORY', name: 'user-management:history', module: 'user-management', action: 'history', displayName: 'View User History', displayNameAr: 'عرض تاريخ المستخدم' },

  // Company Management (IDs: 8-14)
  { id: 8, key: 'COMPANY_VIEW', name: 'company-management:view', module: 'company-management', action: 'view', displayName: 'View Companies', displayNameAr: 'عرض الشركات' },
  { id: 9, key: 'COMPANY_CREATE', name: 'company-management:create', module: 'company-management', action: 'create', displayName: 'Create Companies', displayNameAr: 'إنشاء الشركات' },
  { id: 10, key: 'COMPANY_UPDATE', name: 'company-management:update', module: 'company-management', action: 'update', displayName: 'Update Companies', displayNameAr: 'تحديث الشركات' },
  { id: 11, key: 'COMPANY_DELETE', name: 'company-management:delete', module: 'company-management', action: 'delete', displayName: 'Delete Companies', displayNameAr: 'حذف الشركات' },
  { id: 12, key: 'COMPANY_BULK_DELETE', name: 'company-management:bulk-delete', module: 'company-management', action: 'bulk-delete', displayName: 'Bulk Delete Companies', displayNameAr: 'حذف الشركات بالجملة' },
  { id: 13, key: 'COMPANY_TOGGLE_ACTIVITY', name: 'company-management:toggle-activity', module: 'company-management', action: 'toggle-activity', displayName: 'Toggle Company Status', displayNameAr: 'تغيير حالة الشركة' },
  { id: 14, key: 'COMPANY_HISTORY', name: 'company-management:history', module: 'company-management', action: 'history', displayName: 'View Company History', displayNameAr: 'عرض تاريخ الشركة' },

  // Job Title Management (IDs: 15-21)
  { id: 15, key: 'JOB_TITLE_VIEW', name: 'job-title-management:view', module: 'job-title-management', action: 'view', displayName: 'View Job Titles', displayNameAr: 'عرض المسميات الوظيفية' },
  { id: 16, key: 'JOB_TITLE_CREATE', name: 'job-title-management:create', module: 'job-title-management', action: 'create', displayName: 'Create Job Titles', displayNameAr: 'إنشاء المسميات الوظيفية' },
  { id: 17, key: 'JOB_TITLE_UPDATE', name: 'job-title-management:update', module: 'job-title-management', action: 'update', displayName: 'Update Job Titles', displayNameAr: 'تحديث المسميات الوظيفية' },
  { id: 18, key: 'JOB_TITLE_DELETE', name: 'job-title-management:delete', module: 'job-title-management', action: 'delete', displayName: 'Delete Job Titles', displayNameAr: 'حذف المسميات الوظيفية' },
  { id: 19, key: 'JOB_TITLE_BULK_DELETE', name: 'job-title-management:bulk-delete', module: 'job-title-management', action: 'bulk-delete', displayName: 'Bulk Delete Job Titles', displayNameAr: 'حذف المسميات الوظيفية بالجملة' },
  { id: 20, key: 'JOB_TITLE_TOGGLE_ACTIVITY', name: 'job-title-management:toggle-activity', module: 'job-title-management', action: 'toggle-activity', displayName: 'Toggle Job Title Status', displayNameAr: 'تغيير حالة المسمى الوظيفي' },
  { id: 21, key: 'JOB_TITLE_HISTORY', name: 'job-title-management:history', module: 'job-title-management', action: 'history', displayName: 'View Job Title History', displayNameAr: 'عرض تاريخ المسمى الوظيفي' },

  // Role Management (IDs: 22-30)
  { id: 22, key: 'ROLE_VIEW', name: 'role-management:view', module: 'role-management', action: 'view', displayName: 'View Roles', displayNameAr: 'عرض الأدوار' },
  { id: 23, key: 'ROLE_CREATE', name: 'role-management:create', module: 'role-management', action: 'create', displayName: 'Create Roles', displayNameAr: 'إنشاء الأدوار' },
  { id: 24, key: 'ROLE_UPDATE', name: 'role-management:update', module: 'role-management', action: 'update', displayName: 'Update Roles', displayNameAr: 'تحديث الأدوار' },
  { id: 25, key: 'ROLE_DELETE', name: 'role-management:delete', module: 'role-management', action: 'delete', displayName: 'Delete Roles', displayNameAr: 'حذف الأدوار' },
  { id: 26, key: 'ROLE_BULK_DELETE', name: 'role-management:bulk-delete', module: 'role-management', action: 'bulk-delete', displayName: 'Bulk Delete Roles', displayNameAr: 'حذف الأدوار بالجملة' },
  { id: 27, key: 'ROLE_TOGGLE_ACTIVITY', name: 'role-management:toggle-activity', module: 'role-management', action: 'toggle-activity', displayName: 'Toggle Role Status', displayNameAr: 'تغيير حالة الدور' },
  { id: 28, key: 'ROLE_GET_PERMISSIONS', name: 'role-management:get-permissions', module: 'role-management', action: 'get-permissions', displayName: 'Get Permissions', displayNameAr: 'الحصول على الصلاحيات' },
  { id: 29, key: 'ROLE_GET_USERS', name: 'role-management:get-users', module: 'role-management', action: 'get-users', displayName: 'Get Role Users', displayNameAr: 'الحصول على مستخدمي الدور' },
  { id: 30, key: 'ROLE_HISTORY', name: 'role-management:history', module: 'role-management', action: 'history', displayName: 'View Role History', displayNameAr: 'عرض تاريخ الدور' },

  // Meeting Management (IDs: 31-36)
  { id: 31, key: 'MEETING_VIEW', name: 'meeting-management:view', module: 'meeting-management', action: 'view', displayName: 'View Meetings', displayNameAr: 'عرض الاجتماعات' },
  { id: 32, key: 'MEETING_CREATE', name: 'meeting-management:create', module: 'meeting-management', action: 'create', displayName: 'Create Meetings', displayNameAr: 'إنشاء الاجتماعات' },
  { id: 33, key: 'MEETING_UPDATE', name: 'meeting-management:update', module: 'meeting-management', action: 'update', displayName: 'Update Meetings', displayNameAr: 'تحديث الاجتماعات' },
  { id: 34, key: 'MEETING_DELETE', name: 'meeting-management:delete', module: 'meeting-management', action: 'delete', displayName: 'Delete Meetings', displayNameAr: 'حذف الاجتماعات' },
  { id: 35, key: 'MEETING_UPDATE_PARTICIPANT', name: 'meeting-management:update-participant', module: 'meeting-management', action: 'update-participant', displayName: 'Update Meeting Participants', displayNameAr: 'تحديث المشاركين في الاجتماع' },
  { id: 36, key: 'MEETING_HISTORY', name: 'meeting-management:history', module: 'meeting-management', action: 'history', displayName: 'View Meeting History', displayNameAr: 'عرض تاريخ الاجتماع' },

  // Timetable Management (IDs: 37-40)
  { id: 37, key: 'TIMETABLE_VIEW', name: 'timetable-management:view', module: 'timetable-management', action: 'view', displayName: 'View Timetables', displayNameAr: 'عرض الجداول الزمنية' },
  { id: 38, key: 'TIMETABLE_IMPORT', name: 'timetable-management:import', module: 'timetable-management', action: 'import', displayName: 'Import Timetables', displayNameAr: 'استيراد الجداول الزمنية' },
  { id: 39, key: 'TIMETABLE_EXPORT', name: 'timetable-management:export', module: 'timetable-management', action: 'export', displayName: 'Export Timetables', displayNameAr: 'تصدير الجداول الزمنية' },
  { id: 40, key: 'TIMETABLE_HISTORY', name: 'timetable-management:history', module: 'timetable-management', action: 'history', displayName: 'View Timetable History', displayNameAr: 'عرض تاريخ الجدول الزمني' },

  // Documents Management (IDs: 41-47)
  { id: 41, key: 'DOCUMENTS_VIEW', name: 'documents-management:view', module: 'documents-management', action: 'view', displayName: 'View Documents', displayNameAr: 'عرض المستندات' },
  { id: 42, key: 'DOCUMENTS_CREATE_FOLDER', name: 'documents-management:create-folder', module: 'documents-management', action: 'create-folder', displayName: 'Create Folders', displayNameAr: 'إنشاء المجلدات' },
  { id: 43, key: 'DOCUMENTS_UPLOAD', name: 'documents-management:upload', module: 'documents-management', action: 'upload', displayName: 'Upload Files', displayNameAr: 'رفع الملفات' },
  { id: 44, key: 'DOCUMENTS_UPDATE', name: 'documents-management:update', module: 'documents-management', action: 'update', displayName: 'Update Files', displayNameAr: 'تحديث الملفات' },
  { id: 45, key: 'DOCUMENTS_DELETE', name: 'documents-management:delete', module: 'documents-management', action: 'delete', displayName: 'Delete Files', displayNameAr: 'حذف الملفات' },
  { id: 46, key: 'DOCUMENTS_DOWNLOAD', name: 'documents-management:download', module: 'documents-management', action: 'download', displayName: 'Download Files', displayNameAr: 'تحميل الملفات' },
  { id: 47, key: 'DOCUMENTS_HISTORY', name: 'documents-management:history', module: 'documents-management', action: 'history', displayName: 'View Document History', displayNameAr: 'عرض تاريخ المستند' },

  // Evidence Management (IDs: 48-53) - Only changing module to review-management
  { id: 48, key: 'EVIDENCE_VIEW', name: 'review-management:view-evidence', module: 'review-management', action: 'view-evidence', displayName: 'View Evidence', displayNameAr: 'عرض الأدلة' },
  { id: 49, key: 'EVIDENCE_CREATE', name: 'review-management:create-evidence', module: 'review-management', action: 'create-evidence', displayName: 'Create Evidence', displayNameAr: 'إنشاء الأدلة' },
  { id: 50, key: 'EVIDENCE_UPDATE', name: 'review-management:update-evidence', module: 'review-management', action: 'update-evidence', displayName: 'Update Evidence', displayNameAr: 'تحديث الأدلة' },
  { id: 51, key: 'EVIDENCE_DELETE', name: 'review-management:delete-evidence', module: 'review-management', action: 'delete-evidence', displayName: 'Delete Evidence', displayNameAr: 'حذف الأدلة' },
  { id: 52, key: 'EVIDENCE_UPDATE_STATUS', name: 'review-management:update-evidence-status', module: 'review-management', action: 'update-evidence-status', displayName: 'Update Evidence Status', displayNameAr: 'تحديث حالة الدليل' },
  { id: 53, key: 'EVIDENCE_HISTORY', name: 'review-management:view-evidence-history', module: 'review-management', action: 'view-evidence-history', displayName: 'View Evidence History', displayNameAr: 'عرض تاريخ الدليل' },

  // Evidence Review Management (IDs: 54-58) - Only changing module to review-management
  { id: 54, key: 'EVIDENCE_REVIEW_VIEW', name: 'review-management:view-evidence-reviews', module: 'review-management', action: 'view-evidence-reviews', displayName: 'View Evidence Reviews', displayNameAr: 'عرض مراجعات الأدلة' },
  { id: 55, key: 'EVIDENCE_REVIEW_CREATE', name: 'review-management:create-evidence-reviews', module: 'review-management', action: 'create-evidence-reviews', displayName: 'Create Evidence Reviews', displayNameAr: 'إنشاء مراجعات الأدلة' },
  { id: 56, key: 'EVIDENCE_REVIEW_UPDATE', name: 'review-management:update-evidence-reviews', module: 'review-management', action: 'update-evidence-reviews', displayName: 'Update Evidence Reviews', displayNameAr: 'تحديث مراجعات الأدلة' },
  { id: 57, key: 'EVIDENCE_REVIEW_DELETE', name: 'review-management:delete-evidence-reviews', module: 'review-management', action: 'delete-evidence-reviews', displayName: 'Delete Evidence Reviews', displayNameAr: 'حذف مراجعات الأدلة' },
  { id: 58, key: 'EVIDENCE_REVIEW_HISTORY', name: 'review-management:view-evidence-review-history', module: 'review-management', action: 'view-evidence-review-history', displayName: 'View Evidence Review History', displayNameAr: 'عرض تاريخ مراجعة الأدلة' },

  // Project Management (IDs: 59-64)
  { id: 59, key: 'PROJECT_VIEW', name: 'project-management:view', module: 'project-management', action: 'view', displayName: 'View Projects', displayNameAr: 'عرض المشاريع' },
  { id: 60, key: 'PROJECT_CREATE', name: 'project-management:create', module: 'project-management', action: 'create', displayName: 'Create Projects', displayNameAr: 'إنشاء المشاريع' },
  { id: 61, key: 'PROJECT_UPDATE', name: 'project-management:update', module: 'project-management', action: 'update', displayName: 'Update Projects', displayNameAr: 'تحديث المشاريع' },
  { id: 62, key: 'PROJECT_DELETE', name: 'project-management:delete', module: 'project-management', action: 'delete', displayName: 'Delete Projects', displayNameAr: 'حذف المشاريع' },
  { id: 63, key: 'PROJECT_BULK_DELETE', name: 'project-management:bulk-delete', module: 'project-management', action: 'bulk-delete', displayName: 'Bulk Delete Projects', displayNameAr: 'حذف المشاريع بالجملة' },
  { id: 64, key: 'PROJECT_HISTORY', name: 'project-management:history', module: 'project-management', action: 'history', displayName: 'View Project History', displayNameAr: 'عرض تاريخ المشروع' },

  // Review Management (IDs: 65-70)
  { id: 65, key: 'REVIEW_VIEW', name: 'review-management:view', module: 'review-management', action: 'view', displayName: 'View Reviews', displayNameAr: 'عرض المراجعات' },
  { id: 66, key: 'REVIEW_CREATE', name: 'review-management:create', module: 'review-management', action: 'create', displayName: 'Create Reviews', displayNameAr: 'إنشاء المراجعات' },
  { id: 67, key: 'REVIEW_UPDATE', name: 'review-management:update', module: 'review-management', action: 'update', displayName: 'Update Reviews', displayNameAr: 'تحديث المراجعات' },
  { id: 68, key: 'REVIEW_DELETE', name: 'review-management:delete', module: 'review-management', action: 'delete', displayName: 'Delete Reviews', displayNameAr: 'حذف المراجعات' },
  { id: 69, key: 'REVIEW_UPDATE_STATUS', name: 'review-management:update-status', module: 'review-management', action: 'update-status', displayName: 'Update Review Status', displayNameAr: 'تحديث حالة المراجعة' },
  { id: 70, key: 'REVIEW_HISTORY', name: 'review-management:history', module: 'review-management', action: 'history', displayName: 'View Review History', displayNameAr: 'عرض تاريخ المراجعة' },

  // Settings Management (IDs: 71-72)
  { id: 71, key: 'SETTINGS_VIEW', name: 'settings-management:view', module: 'settings-management', action: 'view', displayName: 'View Settings', displayNameAr: 'عرض الإعدادات' },
  { id: 72, key: 'SETTINGS_UPDATE', name: 'settings-management:update', module: 'settings-management', action: 'update', displayName: 'Update Settings', displayNameAr: 'تحديث الإعدادات' },

  // Export Management (IDs: 73-74)
  { id: 73, key: 'EXPORT_TIMETABLE', name: 'export-management:timetable', module: 'export-management', action: 'timetable', displayName: 'Export Timetable', displayNameAr: 'تصدير الجدول الزمني' },
  { id: 74, key: 'EXPORT_DATA', name: 'export-management:data', module: 'export-management', action: 'data', displayName: 'Export Data', displayNameAr: 'تصدير البيانات' },

  // Dashboard Management (IDs: 75-75)
  { id: 75, key: 'DASHBOARD_VIEW', name: 'dashboard-management:view', module: 'dashboard-management', action: 'view', displayName: 'View Dashboard', displayNameAr: 'عرض لوحة التحكم' },

  // Report Management (IDs: 76-86)
  { id: 76, key: 'REPORT_VIEW', name: 'report-management:view', module: 'report-management', action: 'view', displayName: 'View Reports', displayNameAr: 'عرض التقارير' },
  // { id: 77, key: 'REPORT_CREATE', name: 'report-management:create', module: 'report-management', action: 'create', displayName: 'Create Reports' },
  { id: 78, key: 'REPORT_UPDATE', name: 'report-management:update', module: 'report-management', action: 'update', displayName: 'Update Basic Information', displayNameAr: 'تحديث المعلومات الأساسية' },
  // { id: 79, key: 'REPORT_DELETE', name: 'report-management:delete', module: 'report-management', action: 'delete', displayName: 'Delete Reports' },
  { id: 80, key: 'REPORT_EXPORT', name: 'report-management:export', module: 'report-management', action: 'export', displayName: 'Export Reports', displayNameAr: 'تصدير التقارير' },
  { id: 81, key: 'REPORT_VIEW_BASIC_INFO', name: 'report-management:view-basic-info', module: 'report-management', action: 'view-basic-info', displayName: 'View Basic Information', displayNameAr: 'عرض المعلومات الأساسية' },
  { id: 82, key: 'REPORT_VIEW_PROJECT_STATUS', name: 'report-management:view-project-status', module: 'report-management', action: 'view-project-status', displayName: 'View Project Status Report', displayNameAr: 'عرض تقرير حالة المشروع' },
  { id: 83, key: 'REPORT_VIEW_RISK', name: 'report-management:view-risk', module: 'report-management', action: 'view-risk', displayName: 'View Risk Report', displayNameAr: 'عرض تقرير المخاطر' },
  { id: 84, key: 'REPORT_VIEW_FINANCIAL', name: 'report-management:view-financial', module: 'report-management', action: 'view-financial', displayName: 'View Financial Report', displayNameAr: 'عرض التقرير المالي' },
  { id: 85, key: 'REPORT_MANAGE_RISKS', name: 'report-management:manage-risks', module: 'report-management', action: 'manage-risks', displayName: 'Manage Risks', displayNameAr: 'إدارة المخاطر' },
  { id: 86, key: 'REPORT_HISTORY', name: 'report-management:history', module: 'report-management', action: 'history', displayName: 'View Report History', displayNameAr: 'عرض تاريخ التقرير' }
];

// Create PERMISSIONS object from definitions (backward compatibility)
export const PERMISSIONS = PERMISSION_DEFINITIONS.reduce((acc, perm) => {
  acc[perm.key] = perm.name;
  return acc;
}, {});


// Utility functions for permission management
export const getPermissionById = (id) => {
  return PERMISSION_DEFINITIONS.find(perm => perm.id === id);
};

export const getPermissionByName = (name) => {
  return PERMISSION_DEFINITIONS.find(perm => perm.name === name);
};

export const getPermissionsByModule = (module) => {
  return PERMISSION_DEFINITIONS.filter(perm => perm.module === module);
};

export const getAllModules = () => {
  return [...new Set(PERMISSION_DEFINITIONS.map(perm => perm.module))];
};

export const getPermissionIdsArray = () => {
  return PERMISSION_DEFINITIONS.map(perm => perm.id);
};

export const getPermissionNamesArray = () => {
  return PERMISSION_DEFINITIONS.map(perm => perm.name);
};

// Create maps for quick lookups
export const PERMISSION_ID_TO_NAME = PERMISSION_DEFINITIONS.reduce((acc, perm) => {
  acc[perm.id] = perm.name;
  return acc;
}, {});

export const PERMISSION_NAME_TO_ID = PERMISSION_DEFINITIONS.reduce((acc, perm) => {
  acc[perm.name] = perm.id;
  return acc;
}, {});

// Legacy exports (backward compatibility)
export const ALL_PERMISSIONS = Object.values(PERMISSIONS);
export const GROUPED_PERMISSIONS = ALL_PERMISSIONS.reduce((acc, perm) => {
  const [resource, action] = perm.split(':');

  if (!acc[resource]) {
    acc[resource] = [];
  }

  if (!acc[resource].includes(action)) {
    acc[resource].push(action);
  }

  return acc;
}, {});

export const Has_ALL_PERMISSIONS = ALL_PERMISSIONS.reduce((acc, perm) => {
  const [resource, action] = perm.split(':');

  if (!acc[resource]) {
    acc[resource] = {};
  }

  // Mark as true
  acc[resource][action] = true;

  return acc;
}, {});

// New structured permissions by module
export const STRUCTURED_PERMISSIONS = PERMISSION_DEFINITIONS.reduce((acc, perm) => {
  if (!acc[perm.module]) {
    acc[perm.module] = [];
  }
  
  acc[perm.module].push({
    id: perm.id,
    action: perm.action,
    name: perm.name,
    displayName: perm.displayName,
    displayNameAr: perm.displayNameAr
  });
  
  return acc;
}, {});