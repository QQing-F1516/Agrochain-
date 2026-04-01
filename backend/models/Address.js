import mongoose from 'mongoose';

const addressSchema = new mongoose.Schema({
  // 用户ID - 这个地址属于哪个用户
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, '用户ID不能为空']
  },
  
  // 收货人姓名
  name: {
    type: String,
    required: [true, '收货人姓名不能为空'],
    trim: true,
    maxlength: [20, '收货人姓名不能超过20个字符']
  },
  
  // 联系电话
  phone: {
    type: String,
    required: [true, '联系电话不能为空'],
    match: [/^1[3-9]\d{9}$/, '请输入有效的手机号码']
  },
  
  // 详细地址
  fullAddress: {
    type: String,
    required: [true, '详细地址不能为空'],
    trim: true,
    maxlength: [200, '详细地址不能超过200个字符']
  },
  
  // 地址标签（如：家、公司、学校等）
  tag: {
    type: String,
    trim: true,
    maxlength: [10, '地址标签不能超过10个字符'],
    default: ''
  },
  
  // 是否为默认地址
  isDefault: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true, // 自动添加createdAt和updatedAt时间戳
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// 创建索引，提高查询性能
addressSchema.index({ userId: 1, createdAt: -1 }); // 按用户和创建时间排序
addressSchema.index({ userId: 1, isDefault: -1 }); // 按用户和默认状态查询

// 中间件：确保每个用户只能有一个默认地址
addressSchema.pre('save', async function(next) {
  // 如果当前地址被设为默认地址
  if (this.isDefault && this.isModified('isDefault')) {
    try {
      // 将该用户的其他地址设为非默认
      await this.constructor.updateMany(
        { 
          userId: this.userId, 
          _id: { $ne: this._id } 
        }, 
        { isDefault: false }
      );
    } catch (error) {
      return next(error);
    }
  }
  next();
});

const Address = mongoose.model('Address', addressSchema);

export default Address;
