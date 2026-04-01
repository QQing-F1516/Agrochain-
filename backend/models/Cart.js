import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
  productId: {
    type: Number,
    required: true
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: [1, '数量不能少于1'],
    default: 1
  },
  selectedSpec: {
    type: String,
    default: '1.6' // 默认规格
  },
  price: {
    type: Number,
    required: true,
    min: [0, '价格不能为负数']
  }
}, {
  timestamps: true
});

const cartSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true // 每个用户只有一个购物车
  },
  items: [cartItemSchema],
  totalPrice: {
    type: Number,
    default: 0
  },
  totalQuantity: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// 计算购物车总价和总数量的中间件
cartSchema.pre('save', function(next) {
  this.totalPrice = this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  this.totalQuantity = this.items.reduce((total, item) => total + item.quantity, 0);
  next();
});

// 索引
cartSchema.index({ userId: 1 });
cartSchema.index({ 'items.productId': 1 });

const Cart = mongoose.model('Cart', cartSchema);

export default Cart;
