import UserService from '../services/userService.js';
import { PERMISSION_DEFINITIONS as permissions } from '../constants/permissions.js';

const userService = new UserService();

export const checkPermission = (subject, action) => {
  return async (req, res, next) => {
    try {
      const userId = req.user?.userId;
      
      console.log(`🔍 Permission check: ${subject}:${action} for user ${userId}`);
      
      if (!userId) {
        console.log('❌ No userId found in request');
        return res.status(401).json({ 
          success: false,
          message: req.__('messages.authentication_required')
        });
      }
      
      const hasPermission = await userService.hasPermission(userId, subject, action);
      
      console.log(`🔍 Permission result: ${subject}:${action} = ${hasPermission}`);
      
      if (!hasPermission) {
        console.log(`❌ Permission denied: ${subject}:${action} for user ${userId}`);
        return res.status(403).json({ 
          success: false,
          message: `Permission denied for ${req.method} ${req.originalUrl}. Required: ${subject}:${action}` 
        });
      }
      
      console.log(`✅ Permission granted: ${subject}:${action} for user ${userId}`);
      next();
    } catch (error) {
      console.error('Permission check error:', error);
      res.status(500).json({
        success: false,
        message: req.__('messages.permission_check_failed')
      });
    }
  };
};

// Predefined permission checks
// Predefined permission checks (auto-generated from PERMISSION_DEFINITIONS)
export const requireUserView = checkPermission('user-management', 'view');
export const requireUserCreate = checkPermission('user-management', 'create');
export const requireUserUpdate = checkPermission('user-management', 'update');
export const requireUserDelete = checkPermission('user-management', 'delete');
export const requireUserBulkDelete = checkPermission('user-management', 'bulk-delete');
export const requireUserToggleActivity = checkPermission('user-management', 'toggle-activity');

export const requireCompanyView = checkPermission('company-management', 'view');
export const requireCompanyCreate = checkPermission('company-management', 'create');
export const requireCompanyUpdate = checkPermission('company-management', 'update');
export const requireCompanyDelete = checkPermission('company-management', 'delete');
export const requireCompanyBulkDelete = checkPermission('company-management', 'bulk-delete');
export const requireCompanyToggleActivity = checkPermission('company-management', 'toggle-activity');

export const requireJobTitleView = checkPermission('job-title-management', 'view');
export const requireJobTitleCreate = checkPermission('job-title-management', 'create');
export const requireJobTitleUpdate = checkPermission('job-title-management', 'update');
export const requireJobTitleDelete = checkPermission('job-title-management', 'delete');
export const requireJobTitleBulkDelete = checkPermission('job-title-management', 'bulk-delete');
export const requireJobTitleToggleActivity = checkPermission('job-title-management', 'toggle-activity');

export const requireRoleView = checkPermission('role-management', 'view');
export const requireRoleCreate = checkPermission('role-management', 'create');
export const requireRoleUpdate = checkPermission('role-management', 'update');
export const requireRoleDelete = checkPermission('role-management', 'delete');
export const requireRoleBulkDelete = checkPermission('role-management', 'bulk-delete');
export const requireRoleToggleActivity = checkPermission('role-management', 'toggle-activity');
export const requireRoleGetPermissions = checkPermission('role-management', 'get-permissions');
export const requireRoleGetUsers = checkPermission('role-management', 'get-users');

export const requireMeetingView = checkPermission('meeting-management', 'view');
export const requireMeetingCreate = checkPermission('meeting-management', 'create');
export const requireMeetingUpdate = checkPermission('meeting-management', 'update');
export const requireMeetingDelete = checkPermission('meeting-management', 'delete');
export const requireMeetingUpdateParticipant = checkPermission('meeting-management', 'update-participant');
export const requireMeetingBulkDelete = checkPermission('meeting-management', 'bulk-delete');


export const requireTimetableView = checkPermission('timetable-management', 'view');
export const requireTimetableImport = checkPermission('timetable-management', 'import');
export const requireTimetableExport = checkPermission('timetable-management', 'export');
export const requireTimetableHistory = checkPermission('timetable-management', 'history');

export const requireDocumentView = checkPermission('documents-management', 'view');
export const requireDocumentCreateFolder = checkPermission('documents-management', 'create-folder');
export const requireDocumentUpload = checkPermission('documents-management', 'upload');
export const requireDocumentUpdate = checkPermission('documents-management', 'update');
export const requireDocumentDelete = checkPermission('documents-management', 'delete');
export const requireDocumentDownload = checkPermission('documents-management', 'download');

// Legacy aliases for backward compatibility
export const requireFileSystemView = requireDocumentView;
export const requireFileSystemCreateFolder = requireDocumentCreateFolder;
export const requireFileSystemUpload = requireDocumentUpload;
export const requireFileSystemUpdate = requireDocumentUpdate;
export const requireFileSystemDelete = requireDocumentDelete;
export const requireFileSystemDownload = requireDocumentDownload;

export const requireEvidenceView = checkPermission('evidence-management', 'view');
export const requireEvidenceCreate = checkPermission('evidence-management', 'create');
export const requireEvidenceUpdate = checkPermission('evidence-management', 'update');
export const requireEvidenceDelete = checkPermission('evidence-management', 'delete');
export const requireEvidenceUpdateStatus = checkPermission('evidence-management', 'update-status');

export const requireEvidenceReviewView = checkPermission('evidence-review-management', 'view');
export const requireEvidenceReviewCreate = checkPermission('evidence-review-management', 'create');
export const requireEvidenceReviewUpdate = checkPermission('evidence-review-management', 'update');

export const requireProjectView = checkPermission('project-management', 'view');
export const requireProjectCreate = checkPermission('project-management', 'create');
export const requireProjectUpdate = checkPermission('project-management', 'update');
export const requireProjectDelete = checkPermission('project-management', 'delete');
export const requireProjectBulkDelete = checkPermission('project-management', 'bulk-delete');

export const requireSettingsView = checkPermission('settings-management', 'view');
export const requireSettingsUpdate = checkPermission('settings-management', 'update');

export const requireExportTimetable = checkPermission('export-management', 'timetable');
export const requireExportData = checkPermission('export-management', 'data');

export const requireDashboardView = checkPermission('dashboard-management', 'view');

export const requireReportView = checkPermission('report-management', 'view');
export const requireReportCreate = checkPermission('report-management', 'create');
export const requireReportUpdate = checkPermission('report-management', 'update');
export const requireReportDelete = checkPermission('report-management', 'delete');
export const requireReportExport = checkPermission('report-management', 'export');
export const requireReportViewBasicInfo = checkPermission('report-management', 'view-basic-info');
export const requireReportViewProjectStatus = checkPermission('report-management', 'view-project-status');
export const requireReportViewRisk = checkPermission('report-management', 'view-risk');
export const requireReportViewFinancial = checkPermission('report-management', 'view-financial');
export const requireReportManageRisks = checkPermission('report-management', 'manage-risks');
export const requireReportHistory = checkPermission('report-management', 'history');

// Review Management permissions
export const requireReviewView = checkPermission('review-management', 'view');
export const requireReviewCreate = checkPermission('review-management', 'create');
export const requireReviewUpdate = checkPermission('review-management', 'update');
export const requireReviewDelete = checkPermission('review-management', 'delete');
export const requireReviewUpdateStatus = checkPermission('review-management', 'update-status');
export const requireReviewHistory = checkPermission('review-management', 'history');

// Review Management - Evidence permissions
export const requireReviewViewEvidence = checkPermission('review-management', 'view-evidence');
export const requireReviewCreateEvidence = checkPermission('review-management', 'create-evidence');
export const requireReviewUpdateEvidence = checkPermission('review-management', 'update-evidence');
export const requireReviewDeleteEvidence = checkPermission('review-management', 'delete-evidence');
export const requireReviewUpdateEvidenceStatus = checkPermission('review-management', 'update-evidence-status');
export const requireReviewViewEvidenceHistory = checkPermission('review-management', 'view-evidence-history');

// Review Management - Evidence Review permissions
export const requireReviewViewEvidenceReviews = checkPermission('review-management', 'view-evidence-reviews');
export const requireReviewCreateEvidenceReviews = checkPermission('review-management', 'create-evidence-reviews');
export const requireReviewUpdateEvidenceReviews = checkPermission('review-management', 'update-evidence-reviews');
export const requireReviewDeleteEvidenceReviews = checkPermission('review-management', 'delete-evidence-reviews');
export const requireReviewViewEvidenceReviewHistory = checkPermission('review-management', 'view-evidence-review-history');
