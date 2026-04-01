import mongoose from 'mongoose';

/**
 * 评价模型
 * 用于存储用户对商品的评价信息
 */
const reviewSchema = new mongoose.Schema({
  // 关联信息
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, '用户ID不能为空']
  },
  productId: {
    type: Number,
    required: [true, '商品ID不能为空'],
    ref: 'Product'
  },
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: [true, '订单ID不能为空']
  },
  
  // 评价内容
  rating: {
    type: Number,
    required: [true, '评分不能为空'],
    min: [1, '评分不能小于1星'],
    max: [5, '评分不能大于5星']
  },
  comment: {
    type: String,
    required: [true, '评价内容不能为空'],
    trim: true,
    minlength: [5, '评价内容至少5个字符'],
    maxlength: [500, '评价内容不能超过500个字符']
  },
  
  // 状态信息
  isAnonymous: {
    type: Boolean,
    default: false,
    comment: '是否匿名评价'
  },
  isVerifiedPurchase: {
    type: Boolean,
    default: true,
    comment: '是否已验证购买'
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'approved',
    comment: '评价状态：待审核、已通过、已拒绝'
  },
  
  // 互动数据
  helpfulCount: {
    type: Number,
    default: 0,
    min: [0, '点赞数不能为负数'],
    comment: '有用点赞数'
  },
  replyFromSeller: {
    type: String,
    maxlength: [300, '商家回复不能超过300个字符'],
    comment: '商家回复内容'
  },
  replyTime: {
    type: Date,
    comment: '商家回复时间'
  }
}, {
  timestamps: true, // 自动添加createdAt和updatedAt
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// 虚拟字段 - 获取用户信息
reviewSchema.virtual('user', {
  ref: 'User',
  localField: 'userId',
  foreignField: '_id',
  justOne: true
});

// 虚拟字段 - 获取商品信息
reviewSchema.virtual('product', {
  ref: 'Product',
  localField: 'productId',
  foreignField: 'id',
  justOne: true
});

// 索引设置
reviewSchema.index({ productId: 1, createdAt: -1 }); // 按商品和时间查询
reviewSchema.index({ userId: 1, createdAt: -1 }); // 按用户和时间查询
reviewSchema.index({ orderId: 1, productId: 1 }, { unique: true }); // 确保一个订单的同一商品只能评价一次
reviewSchema.index({ rating: 1 }); // 按评分查询
reviewSchema.index({ status: 1 }); // 按状态查询

// 实例方法 - 格式化显示用户名
reviewSchema.methods.getDisplayName = function() {
  if (this.isAnonymous) {
    return '匿名用户';
  }
  return this.user ? this.user.username : '用户';
};

// 静态方法 - 计算商品的平均评分
reviewSchema.statics.calculateProductRating = async function(productId) {
  const stats = await this.aggregate([
    { 
      $match: { 
        productId: productId, 
        status: 'approved' 
      } 
    },
    {
      $group: {
        _id: null,
        avgRating: { $avg: '$rating' },
        totalReviews: { $sum: 1 },
        ratingDistribution: {
          $push: '$rating'
        }
      }
    }
  ]);

  if (stats.length > 0) {
    return {
      avgRating: Math.round(stats[0].avgRating * 10) / 10, // 保留一位小数
      totalReviews: stats[0].totalReviews,
      ratingDistribution: stats[0].ratingDistribution
    };
  }

  return {
    avgRating: 0,
    totalReviews: 0,
    ratingDistribution: []
  };
};

const Review = mongoose.model('Review', reviewSchema);

export default Review;
