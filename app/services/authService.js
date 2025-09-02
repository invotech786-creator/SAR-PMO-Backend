import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Setting from '../models/Setting.js';
import { ALL_PERMISSIONS, GROUPED_PERMISSIONS, Has_ALL_PERMISSIONS } from '../constants/permissions.js';
import TokenService from './TokenService.js';

export default class AuthService {


  static getUserWithPermissions(user) {
    const role = user.roleId || {};
    const jobTitle = user.jobTitleId || {};
    const company = user.companyId || {};
    const hasFullPermission = role.has_full_permission || false;

    // Get effective permissions
    let permissions = [];
    let groupedPermissions;
    if (hasFullPermission) {
      permissions = ALL_PERMISSIONS;
      groupedPermissions = Has_ALL_PERMISSIONS;
    } else if (role.permissions) {
      groupedPermissions = role.permissions;
      // Convert role permissions to flat list
      Object.keys(role.permissions).forEach(category => {
        Object.keys(role.permissions[category]).forEach(action => {
          if (role.permissions[category][action]) {
            permissions.push(`${category}:${action}`);
          }
        });
      });
    }

    return {
      id: user._id,
      nameAr: user.nameAr,
      nameEn: user.nameEn,
      email: user.email,
      phone: user.phone,
      username: user.username,
      profilePic: user.profilePic,
      createdBy: user.createdBy,
      modifiedBy: user.modifiedBy,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,

      // Populated/referenced data
      companyId: user.companyId,
      jobTitleId: user.jobTitleId,
      role: role,
      jobTitle: jobTitle,
      company: company,
      // Permission-related fields
      has_full_permission: hasFullPermission,
      permissions: permissions,
      groupedPermissions
    };
  }

  static generateToken(userId) {
    return TokenService.generateToken(userId);
  }

  static async loginUser(req) {
    const { username, password } = req.body;

    // Find user by username or email
    const user = await User.findOne({
      $or: [{ username }, { email: username }]
    }).populate('roleId').populate('companyId').populate('jobTitleId');

    if (!user) {
      throw new Error(req.__('messages.invalid_credentials'));
    }
    if (!user.isActive) {
      throw new Error(req.__('messages.inactive_user'));
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new Error(req.__('messages.invalid_credentials'));
    }

    // Generate token
    const token = this.generateToken(user._id);

    // Create token activity record
    await TokenService.createTokenActivity(user._id, token);

    return {
      user: this.getUserWithPermissions(user),
      settings: await Setting.find().select('-__v -createdAt -createdBy -__v -isDeleted -updatedAt'),
      token
    };
  }

  static async getUserById(userId) {
    const user = await User.findById(userId).populate('roleId').populate('companyId').populate('jobTitleId');
    if (!user) return null;
    return this.getUserWithPermissions(user);
  };
}
