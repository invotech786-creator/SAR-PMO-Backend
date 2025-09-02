import Module from '../models/Module.js';

const modules = [
  {
    key: 'user-management',
    nameAr: 'إدارة المستخدمين',
    nameEn: 'User Management',
    descriptionAr: 'إدارة العمليات المتعلقة بالمستخدمين',
    descriptionEn: 'Manage user-related operations',
    order: 1
  },
  {
    key: 'company-management',
    nameAr: 'إدارة الشركات',
    nameEn: 'Company Management',
    descriptionAr: 'إدارة معلومات الشركة والإعدادات والبيانات التنظيمية',
    descriptionEn: 'Manage company information, settings, and organizational data',
    order: 2
  },
  {
    key: 'job-title-management',
    nameAr: 'إدارة المسميات الوظيفية',
    nameEn: 'Job Title Management',
    descriptionAr: 'تحديد وإدارة المسميات الوظيفية والمناصب داخل المنظمة',
    descriptionEn: 'Define and manage job titles and positions within the organization',
    order: 3
  },
  {
    key: 'role-management',
    nameAr: 'إدارة الأدوار',
    nameEn: 'Role Management',
    descriptionAr: 'إنشاء وتكوين أدوار المستخدمين وصلاحياتهم',
    descriptionEn: 'Create and configure user roles and their permissions',
    order: 4
  },
  {
    key: 'meeting-management',
    nameAr: 'إدارة الاجتماعات',
    nameEn: 'Meeting Management',
    descriptionAr: 'جدولة وتنظيم وإدارة الاجتماعات والأنشطة المتعلقة بالاجتماعات',
    descriptionEn: 'Schedule, organize, and manage meetings and meeting-related activities',
    order: 5
  },
  {
    key: 'timetable-management',
    nameAr: 'إدارة الجداول الزمنية',
    nameEn: 'Timetable Management',
    descriptionAr: 'إنشاء وإدارة الجداول والخطط الزمنية والوظائف المتعلقة بالجدولة',
    descriptionEn: 'Create and manage schedules, timelines, and timetable-related functions',
    order: 6
  },
  {
    key: 'file-system-management',
    nameAr: 'إدارة نظام الملفات',
    nameEn: 'File System Management',
    descriptionAr: 'التعامل مع تخزين المستندات ومشاركة الملفات وعمليات إدارة الملفات',
    descriptionEn: 'Handle document storage, file sharing, and file management operations',
    order: 7
  },
  {
    key: 'evidence-management',
    nameAr: 'إدارة الأدلة',
    nameEn: 'Evidence Management',
    descriptionAr: 'إدارة جمع الأدلة والتوثيق والعمليات المتعلقة بالأدلة',
    descriptionEn: 'Manage evidence collection, documentation, and evidence-related processes',
    order: 8
  },
  {
    key: 'evidence-review-management',
    nameAr: 'إدارة مراجعة الأدلة',
    nameEn: 'Evidence Review Management',
    descriptionAr: 'إجراء وإدارة مراجعات الأدلة والتقييمات وعمليات المراجعة',
    descriptionEn: 'Conduct and manage evidence reviews, evaluations, and review processes',
    order: 9
  },
  {
    key: 'project-management',
    nameAr: 'إدارة المشاريع',
    nameEn: 'Project Management',
    descriptionAr: 'إدارة المشاريع وبيانات المشاريع والعمليات المتعلقة بالمشاريع',
    descriptionEn: 'Manage projects, project data, and project-related operations',
    order: 10
  },
  {
    key: 'settings-management',
    nameAr: 'إدارة الإعدادات',
    nameEn: 'Settings Management',
    descriptionAr: 'تكوين إعدادات النظام وتفضيلات التطبيق',
    descriptionEn: 'Configure system settings and application preferences',
    order: 11
  },
  {
    key: 'export-management',
    nameAr: 'إدارة التصدير',
    nameEn: 'Export Management',
    descriptionAr: 'التعامل مع تصدير البيانات وإنشاء التقارير والعمليات المتعلقة بالتصدير',
    descriptionEn: 'Handle data export, report generation, and export-related operations',
    order: 12
  }
];

export const seedModules = async () => {
  try {
    console.log('Seeding modules...');
    
    for (const moduleData of modules) {
      const existingModule = await Module.findOne({ key: moduleData.key });
      
      if (!existingModule) {
        await Module.create(moduleData);
        console.log(`Created module: ${moduleData.key}`);
      } else {
        // Update existing module with new data
        await Module.findOneAndUpdate(
          { key: moduleData.key },
          moduleData,
          { new: true }
        );
        console.log(`Updated module: ${moduleData.key}`);
      }
    }
    
    console.log('Modules seeding completed successfully');
  } catch (error) {
    console.error('Error seeding modules:', error);
    throw error;
  }
};