import { verifyToken, extractTokenFromHeader } from '../utils/jwt.js';
import User from '../models/User.js';

/**
 * 认证中间件 - 验证用户是否已登录
 */
export const authenticate = async (req, res, next) => {
  try {
    // 1. 从请求头提取令牌
    const token = extractTokenFromHeader(req);
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: '访问被拒绝，请先登录',
        code: 'NO_TOKEN'
      });
    }

    // 2. 验证令牌
    const decoded = verifyToken(token);
    
    console.log('🔍 Token解码结果:', decoded);
    
    // 3. 查找用户
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: '用户不存在',
        code: 'USER_NOT_FOUND'
      });
    }

    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: '账户已被禁用',
        code: 'ACCOUNT_DISABLED'
      });
    }

    // 4. 将用户信息添加到请求对象
    req.user = user;
    req.userId = user._id;
    
    next();
  } catch (error) {
    console.error('认证失败:', error.message);
    
    return res.status(401).json({
      success: false,
      message: error.message || '认证失败',
      code: 'AUTH_FAILED'
    });
  }
};

/**
 * 可选认证中间件 - 如果有令牌则验证，没有则跳过
 */
export const optionalAuth = async (req, res, next) => {
  try {
    const token = extractTokenFromHeader(req);
    
    if (token) {
      const decoded = verifyToken(token);
      const user = await User.findById(decoded.userId);
      
      if (user && user.isActive) {
        req.user = user;
        req.userId = user._id;
      }
    }
    
    next();
  } catch (error) {
    // 可选认证失败不阻断请求
    console.warn('可选认证失败:', error.message);
    next();
  }
};

/**
 * 权限验证中间件
 * @param {...string} roles - 允许的角色列表
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: '请先登录',
        code: 'NOT_AUTHENTICATED'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: '权限不足',
        code: 'INSUFFICIENT_PERMISSIONS',
        requiredRoles: roles,
        userRole: req.user.role
      });
    }

    next();
  };
};

/**
 * 管理员权限中间件
 */
export const requireAdmin = authorize('admin');

/**
 * 商家权限中间件
 */
export const requireMerchant = authorize('merchant', 'admin');

/**
 * 验证用户邮箱中间件
 */
export const requireVerifiedEmail = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: '请先登录',
      code: 'NOT_AUTHENTICATED'
    });
  }

  if (!req.user.isVerified) {
    return res.status(403).json({
      success: false,
      message: '请先验证邮箱',
      code: 'EMAIL_NOT_VERIFIED'
    });
  }

  next();
};

/**
 * 用户自己或管理员权限中间件
 */
export const requireOwnerOrAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: '请先登录',
      code: 'NOT_AUTHENTICATED'
    });
  }

  const targetUserId = req.params.userId || req.params.id;
  const isOwner = req.user._id.toString() === targetUserId;
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    return res.status(403).json({
      success: false,
      message: '只能访问自己的资源',
      code: 'ACCESS_DENIED'
    });
  }

  next();
};

/**
 * 别名导出 - 保持向后兼容
 */
export const authenticateToken = authenticate;
