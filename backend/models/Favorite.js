import mongoose from 'mongoose';

const favoriteSchema = new mongoose.Schema({
  // 用户ID - 谁收藏的
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, '用户ID不能为空']
  },
  
  // 产品ID - 收藏的是什么产品
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: [true, '产品ID不能为空']
  }
}, {
  timestamps: true, // 自动添加createdAt和updatedAt时间戳
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// 创建复合索引，确保一个用户不能重复收藏同一个产品
favoriteSchema.index({ userId: 1, productId: 1 }, { unique: true });

// 创建查询索引，提高查询性能
favoriteSchema.index({ userId: 1, createdAt: -1 }); // 按用户和时间排序
favoriteSchema.index({ productId: 1 }); // 按产品查询

const Favorite = mongoose.model('Favorite', favoriteSchema);

export default Favorite;
