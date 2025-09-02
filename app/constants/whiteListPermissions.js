const whiteListPermissions = {
  "user-management:view": [ // If the user has permissions to view users, they can view all other modules as well
    "job-title-management:view",
    "company-management:view",
    "role-management:view"
  ],
  "meeting-management:view": [
    "job-title-management:view",
    "company-management:view",
    "role-management:view"
  ]
};

export default whiteListPermissions;
