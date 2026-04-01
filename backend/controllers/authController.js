import User from '../models/User.js';
import { generateToken, generateRefreshToken } from '../utils/jwt.js';

/**
 * 用户注册
 */
export const register = async (req, res) => {
  try {
    const { username, email, password, phone } = req.body;

    // 1. 验证必填字段
    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: '用户名、邮箱和密码不能为空',
        code: 'MISSING_REQUIRED_FIELDS'
      });
    }

    // 2. 检查用户是否已存在
    const existingUser = await User.findOne({
      $or: [{ email }, { username }]
    });

    if (existingUser) {
      const field = existingUser.email === email ? '邮箱' : '用户名';
      return res.status(409).json({
        success: false,
        message: `${field}已被使用`,
        code: 'USER_EXISTS'
      });
    }

    // 3. 创建新用户
    const userData = {
      username,
      email,
      password
    };

    if (phone) {
      userData['profile.phone'] = phone;
    }

    const user = new User(userData);
    await user.save();

    // 4. 生成令牌
    const token = generateToken({ userId: user._id });
    const refreshToken = generateRefreshToken({ userId: user._id });

    // 5. 返回成功响应（不包含密码）
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(201).json({
      success: true,
      message: '注册成功',
      data: {
        user: userResponse,
        token,
        refreshToken
      }
    });

  } catch (error) {
    console.error('注册失败:', error);
    
    // 处理验证错误
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: '数据验证失败',
        errors,
        code: 'VALIDATION_ERROR'
      });
    }

    res.status(500).json({
      success: false,
      message: '注册失败，请稍后重试',
      code: 'REGISTER_ERROR'
    });
  }
};

/**
 * 用户登录
 */
export const login = async (req, res) => {
  try {
    const { identifier, password } = req.body; // identifier可以是邮箱或用户名

    // 1. 验证必填字段
    if (!identifier || !password) {
      return res.status(400).json({
        success: false,
        message: '邮箱/用户名和密码不能为空',
        code: 'MISSING_CREDENTIALS'
      });
    }

    // 2. 查找用户
    const user = await User.findByEmailOrUsername(identifier);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: '邮箱/用户名或密码错误',
        code: 'INVALID_CREDENTIALS'
      });
    }

    // 3. 验证密码
    const isPasswordValid = await user.comparePassword(password);
    
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: '邮箱/用户名或密码错误',
        code: 'INVALID_CREDENTIALS'
      });
    }

    // 4. 检查账户状态
    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: '账户已被禁用，请联系管理员',
        code: 'ACCOUNT_DISABLED'
      });
    }

    // 5. 更新登录信息
    await user.updateLoginInfo();

    // 6. 生成令牌
    const token = generateToken({ userId: user._id });
    const refreshToken = generateRefreshToken({ userId: user._id });

    // 7. 返回成功响应
    const userResponse = user.toObject();
    delete userResponse.password;

    res.json({
      success: true,
      message: '登录成功',
      data: {
        user: userResponse,
        token,
        refreshToken
      }
    });

  } catch (error) {
    console.error('登录失败:', error);
    
    res.status(500).json({
      success: false,
      message: '登录失败，请稍后重试',
      code: 'LOGIN_ERROR'
    });
  }
};

/**
 * 获取当前用户信息
 */
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在',
        code: 'USER_NOT_FOUND'
      });
    }

    const userResponse = user.toObject();
    delete userResponse.password;

    res.json({
      success: true,
      message: '获取用户信息成功',
      data: {
        user: userResponse
      }
    });

  } catch (error) {
    console.error('获取用户信息失败:', error);
    
    res.status(500).json({
      success: false,
      message: '获取用户信息失败',
      code: 'GET_PROFILE_ERROR'
    });
  }
};

/**
 * 更新用户信息
 */
export const updateProfile = async (req, res) => {
  try {
    const allowedUpdates = [
      'profile.nickname',
      'profile.avatar', 
      'profile.phone',
      'profile.gender',
      'profile.birthday',
      'profile.bio'
    ];

    const updates = {};
    
    // 只允许更新指定字段
    Object.keys(req.body).forEach(key => {
      if (allowedUpdates.includes(key)) {
        updates[key] = req.body[key];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: '没有有效的更新字段',
        code: 'NO_VALID_UPDATES'
      });
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在',
        code: 'USER_NOT_FOUND'
      });
    }

    const userResponse = user.toObject();
    delete userResponse.password;

    res.json({
      success: true,
      message: '更新用户信息成功',
      data: {
        user: userResponse
      }
    });

  } catch (error) {
    console.error('更新用户信息失败:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: '数据验证失败',
        errors,
        code: 'VALIDATION_ERROR'
      });
    }

    res.status(500).json({
      success: false,
      message: '更新用户信息失败',
      code: 'UPDATE_PROFILE_ERROR'
    });
  }
};

/**
 * 修改密码
 */
export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    // 1. 验证必填字段
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: '当前密码和新密码不能为空',
        code: 'MISSING_PASSWORDS'
      });
    }

    // 2. 获取用户（包含密码）
    const user = await User.findById(req.userId).select('+password');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在',
        code: 'USER_NOT_FOUND'
      });
    }

    // 3. 验证当前密码
    const isCurrentPasswordValid = await user.comparePassword(currentPassword);
    
    if (!isCurrentPasswordValid) {
      return res.status(401).json({
        success: false,
        message: '当前密码错误',
        code: 'INVALID_CURRENT_PASSWORD'
      });
    }

    // 4. 更新密码
    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: '密码修改成功'
    });

  } catch (error) {
    console.error('修改密码失败:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: '密码验证失败',
        errors,
        code: 'VALIDATION_ERROR'
      });
    }

    res.status(500).json({
      success: false,
      message: '修改密码失败',
      code: 'CHANGE_PASSWORD_ERROR'
    });
  }
};
