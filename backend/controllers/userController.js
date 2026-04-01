import User from '../models/User.js';

/**
 * 获取当前用户个人信息
 */
export const getUserProfile = async (req, res) => {
  try {
    console.log('🔍 获取用户信息，用户ID:', req.userId);
    
    const user = await User.findById(req.userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在',
        code: 'USER_NOT_FOUND'
      });
    }

    // 格式化返回数据，移除敏感信息
    const userProfile = {
      id: user._id,
      username: user.username,
      email: user.email,
      profile: {
        nickname: user.profile.nickname || user.username,
        avatar: user.profile.avatar,
        phone: user.profile.phone,
        gender: user.profile.gender,
        birthday: user.profile.birthday,
        bio: user.profile.bio
      },
      wallet: {
        balance: user.wallet.balance,
        points: user.wallet.points,
        zltTokens: user.wallet.zltTokens
      },
      level: user.level, // 虚拟字段
      isVerified: user.isVerified,
      lastLogin: user.lastLogin,
      loginCount: user.loginCount,
      memberSince: user.createdAt
    };

    console.log('✅ 用户信息获取成功:', userProfile.username);

    res.json({
      success: true,
      message: '获取用户信息成功',
      data: {
        user: userProfile
      }
    });

  } catch (error) {
    console.error('❌ 获取用户信息失败:', error);
    
    res.status(500).json({
      success: false,
      message: '获取用户信息失败，请稍后重试',
      code: 'GET_PROFILE_ERROR'
    });
  }
};

/**
 * 更新用户个人信息
 */
export const updateUserProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const {
      username,
      nickname,
      phone,
      gender,
      birthday,
      bio
    } = req.body;

    console.log('🔄 更新用户信息，用户ID:', userId);
    console.log('📝 更新数据:', req.body);

    // 查找用户
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在',
        code: 'USER_NOT_FOUND'
      });
    }

    // 检查用户名是否被其他用户使用
    if (username && username !== user.username) {
      const existingUser = await User.findOne({ 
        username: username,
        _id: { $ne: userId } 
      });
      
      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: '用户名已被使用',
          code: 'USERNAME_EXISTS'
        });
      }
    }

    // 准备更新数据
    const updateData = {};
    
    // 基本信息
    if (username) updateData.username = username;
    
    // 个人资料
    if (nickname) updateData['profile.nickname'] = nickname;
    if (phone) updateData['profile.phone'] = phone;
    if (gender) updateData['profile.gender'] = gender;
    if (birthday) updateData['profile.birthday'] = new Date(birthday);
    if (bio !== undefined) updateData['profile.bio'] = bio; // 允许清空

    console.log('📝 实际更新数据:', updateData);

    // 执行更新
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { 
        new: true, // 返回更新后的文档
        runValidators: true // 运行验证器
      }
    );

    // 格式化返回数据
    const userProfile = {
      id: updatedUser._id,
      username: updatedUser.username,
      email: updatedUser.email,
      profile: {
        nickname: updatedUser.profile.nickname || updatedUser.username,
        avatar: updatedUser.profile.avatar,
        phone: updatedUser.profile.phone,
        gender: updatedUser.profile.gender,
        birthday: updatedUser.profile.birthday,
        bio: updatedUser.profile.bio
      },
      wallet: {
        balance: updatedUser.wallet.balance,
        points: updatedUser.wallet.points,
        zltTokens: updatedUser.wallet.zltTokens
      },
      level: updatedUser.level,
      isVerified: updatedUser.isVerified,
      lastLogin: updatedUser.lastLogin,
      loginCount: updatedUser.loginCount,
      memberSince: updatedUser.createdAt
    };

    console.log('✅ 用户信息更新成功:', userProfile.username);

    res.json({
      success: true,
      message: '个人信息更新成功',
      data: {
        user: userProfile
      }
    });

  } catch (error) {
    console.error('❌ 更新用户信息失败:', error);
    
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
      message: '更新个人信息失败，请稍后重试',
      code: 'UPDATE_PROFILE_ERROR'
    });
  }
};



/**
 * 获取用户统计信息
 */
export const getUserStats = async (req, res) => {
  try {
    const userId = req.userId;
    
    // 这里可以聚合各种统计数据
    // 目前先返回基础统计
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在',
        code: 'USER_NOT_FOUND'
      });
    }

    const stats = {
      loginCount: user.loginCount,
      memberSince: user.createdAt,
      lastLogin: user.lastLogin,
      level: user.level,
      points: user.wallet.points,
      // 这里可以添加更多统计信息
      // 比如：订单数量、收藏数量、地址数量等
    };

    res.json({
      success: true,
      message: '获取用户统计信息成功',
      data: {
        stats
      }
    });

  } catch (error) {
    console.error('❌ 获取用户统计信息失败:', error);
    
    res.status(500).json({
      success: false,
      message: '获取统计信息失败',
      code: 'GET_STATS_ERROR'
    });
  }
};
