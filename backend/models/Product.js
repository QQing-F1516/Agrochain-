import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  // 数字ID（用于前端路由）
  id: {
    type: Number,
    required: true,
    unique: true
  },
  // 基本信息
  name: {
    type: String,
    required: [true, '产品名称不能为空'],
    trim: true,
    maxlength: [100, '产品名称不能超过100个字符']
  },
  description: {
    type: String,
    required: [true, '产品描述不能为空'],
    maxlength: [500, '产品描述不能超过500个字符']
  },
  
  // 价格信息
  price: {
    type: Number,
    required: [true, '产品价格不能为空'],
    min: [0, '价格不能为负数']
  },
  originalPrice: {
    type: Number,
    min: [0, '原价不能为负数']
  },
  
  // 图片
  image: {
    type: String,
    required: [true, '产品主图不能为空']
  },
  images: [{
    type: String
  }],
  
  // 分类和库存
  category: {
    type: String,
    required: [true, '产品分类不能为空'],
    enum: ['水果', '蔬菜', '粮食', '干果', '谷物']
  },
  stock: {
    type: Number,
    required: [true, '库存数量不能为空'],
    min: [0, '库存不能为负数']
  },
  
  // 区块链相关
  blockchainId: {
    type: String,
    unique: true,
    sparse: true // 允许为空，但如果有值必须唯一
  },
  
  // 状态标记
  featured: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  
  // 评分和销量
  rating: {
    type: Number,
    default: 0,
    min: [0, '评分不能小于0'],
    max: [5, '评分不能大于5']
  },
  reviewCount: {
    type: Number,
    default: 0,
    min: [0, '评价数量不能为负数']
  },
  sales: {
    type: Number,
    default: 0,
    min: [0, '销量不能为负数']
  }
}, {
  timestamps: true, // 自动添加createdAt和updatedAt
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// 虚拟字段 - 是否有折扣
productSchema.virtual('hasDiscount').get(function() {
  return this.originalPrice && this.originalPrice > this.price;
});

// 虚拟字段 - 折扣百分比
productSchema.virtual('discountPercent').get(function() {
  if (!this.hasDiscount) return 0;
  return Math.round((1 - this.price / this.originalPrice) * 100);
});

// 索引
productSchema.index({ name: 'text', description: 'text' }); // 文本搜索
productSchema.index({ category: 1 });
productSchema.index({ price: 1 });
productSchema.index({ rating: -1 });
productSchema.index({ sales: -1 });
productSchema.index({ createdAt: -1 });

const Product = mongoose.model('Product', productSchema);

export default Product;
