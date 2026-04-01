import Address from '../models/Address.js';

/**
 * 获取用户地址列表
 * GET /api/addresses
 */
export const getAddresses = async (req, res) => {
  try {
    const userId = req.user.id; // 从认证中间件获取用户ID
    
    // 获取用户所有地址，按默认地址在前，然后按创建时间倒序排列
    const addresses = await Address.find({ userId })
      .sort({ isDefault: -1, createdAt: -1 });
    
    res.json({
      success: true,
      message: '获取地址列表成功',
      data: {
        addresses,
        count: addresses.length
      }
    });

  } catch (error) {
    console.error('获取地址列表失败:', error);
    res.status(500).json({
      success: false,
      message: '获取地址列表失败',
      code: 'GET_ADDRESSES_ERROR'
    });
  }
};

/**
 * 添加新地址
 * POST /api/addresses
 */
export const addAddress = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, phone, fullAddress, tag, isDefault } = req.body;
    
    // 验证必填字段
    if (!name || !phone || !fullAddress) {
      return res.status(400).json({
        success: false,
        message: '姓名、电话和详细地址不能为空',
        code: 'MISSING_REQUIRED_FIELDS'
      });
    }
    
    // 创建新地址
    const newAddress = new Address({
      userId,
      name: name.trim(),
      phone,
      fullAddress: fullAddress.trim(),
      tag: tag ? tag.trim() : '',
      isDefault: isDefault || false
    });
    
    await newAddress.save();
    
    res.status(201).json({
      success: true,
      message: '地址添加成功',
      data: {
        address: newAddress
      }
    });

  } catch (error) {
    console.error('添加地址失败:', error);
    
    // 处理验证错误
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
        code: 'VALIDATION_ERROR'
      });
    }
    
    res.status(500).json({
      success: false,
      message: '添加地址失败',
      code: 'ADD_ADDRESS_ERROR'
    });
  }
};

/**
 * 更新地址
 * PUT /api/addresses/:id
 */
export const updateAddress = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { name, phone, fullAddress, tag, isDefault } = req.body;
    
    // 查找要更新的地址
    const address = await Address.findOne({ _id: id, userId });
    if (!address) {
      return res.status(404).json({
        success: false,
        message: '地址不存在',
        code: 'ADDRESS_NOT_FOUND'
      });
    }
    
    // 更新地址信息
    if (name) address.name = name.trim();
    if (phone) address.phone = phone;
    if (fullAddress) address.fullAddress = fullAddress.trim();
    if (tag !== undefined) address.tag = tag ? tag.trim() : '';
    if (isDefault !== undefined) address.isDefault = isDefault;
    
    await address.save();
    
    res.json({
      success: true,
      message: '地址更新成功',
      data: {
        address
      }
    });

  } catch (error) {
    console.error('更新地址失败:', error);
    
    // 处理验证错误
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
        code: 'VALIDATION_ERROR'
      });
    }
    
    res.status(500).json({
      success: false,
      message: '更新地址失败',
      code: 'UPDATE_ADDRESS_ERROR'
    });
  }
};

/**
 * 删除地址
 * DELETE /api/addresses/:id
 */
export const deleteAddress = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    
    // 查找并删除地址
    const deletedAddress = await Address.findOneAndDelete({ _id: id, userId });
    
    if (!deletedAddress) {
      return res.status(404).json({
        success: false,
        message: '地址不存在',
        code: 'ADDRESS_NOT_FOUND'
      });
    }
    
    res.json({
      success: true,
      message: '地址删除成功',
      data: {
        addressId: id
      }
    });

  } catch (error) {
    console.error('删除地址失败:', error);
    res.status(500).json({
      success: false,
      message: '删除地址失败',
      code: 'DELETE_ADDRESS_ERROR'
    });
  }
};

/**
 * 设为默认地址
 * PUT /api/addresses/:id/default
 */
export const setDefaultAddress = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    
    // 查找要设为默认的地址
    const address = await Address.findOne({ _id: id, userId });
    if (!address) {
      return res.status(404).json({
        success: false,
        message: '地址不存在',
        code: 'ADDRESS_NOT_FOUND'
      });
    }
    
    // 设为默认地址（中间件会自动处理其他地址）
    address.isDefault = true;
    await address.save();
    
    res.json({
      success: true,
      message: '默认地址设置成功',
      data: {
        address
      }
    });

  } catch (error) {
    console.error('设置默认地址失败:', error);
    res.status(500).json({
      success: false,
      message: '设置默认地址失败',
      code: 'SET_DEFAULT_ADDRESS_ERROR'
    });
  }
};

/**
 * 获取默认地址
 * GET /api/addresses/default
 */
export const getDefaultAddress = async (req, res) => {
  try {
    const userId = req.user.id;
    
    // 查找用户的默认地址
    const defaultAddress = await Address.findOne({ userId, isDefault: true });
    
    if (!defaultAddress) {
      return res.status(404).json({
        success: false,
        message: '未设置默认地址',
        code: 'NO_DEFAULT_ADDRESS'
      });
    }
    
    res.json({
      success: true,
      message: '获取默认地址成功',
      data: {
        address: defaultAddress
      }
    });

  } catch (error) {
    console.error('获取默认地址失败:', error);
    res.status(500).json({
      success: false,
      message: '获取默认地址失败',
      code: 'GET_DEFAULT_ADDRESS_ERROR'
    });
  }
};
