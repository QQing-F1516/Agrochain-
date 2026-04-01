import mongoose from 'mongoose';

/**
 * 订单商品项 Schema
 */
const OrderItemSchema = new mongoose.Schema({
  productId: {
    type: Number,
    required: true,
    ref: 'Product'
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  image: {
    type: String,
    default: ''
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  selectedSpec: {
    type: String,
    default: '1.6斤'
  },
  totalPrice: {
    type: Number,
    required: true,
    min: 0
  }
});

/**
 * 收货地址 Schema
 */
const ShippingAddressSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  isDefault: {
    type: Boolean,
    default: false
  }
});

/**
 * 订单主 Schema
 */
const OrderSchema = new mongoose.Schema({
  // 基础信息
  orderNumber: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  
  // 订单状态
  status: {
    type: String,
    enum: ['待支付', '已支付', '待发货', '已发货', '待收货', '已完成', '已取消', '已退款'],
    default: '待支付',
    index: true
  },
  
  // 商品信息
  items: [OrderItemSchema],
  totalItems: {
    type: Number,
    required: true,
    min: 1
  },
  
  // 价格信息
  subtotal: {
    type: Number,
    required: true,
    min: 0
  },
  shippingFee: {
    type: Number,
    default: 0,
    min: 0
  },
  blockchainFee: {
    type: Number,
    default: 0,
    min: 0
  },
  discountAmount: {
    type: Number,
    default: 0,
    min: 0
  },
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  
  // 配送信息
  shippingAddress: ShippingAddressSchema,
  deliveryMethod: {
    type: String,
    enum: ['standard', 'express', 'sameDay'],
    default: 'standard'
  },
  deliveryMethodText: {
    type: String,
    default: '标准配送'
  },
  
  // 支付信息
  paymentMethod: {
    type: String,
    enum: ['zlt', 'eth', 'alipay'],
    required: true
  },
  paymentMethodText: {
    type: String,
    required: true
  },
  paymentTime: {
    type: Date
  },
  paymentTransactionId: {
    type: String
  },
  
  // 区块链相关
  blockchainTxHash: {
    type: String
  },
  blockchainConfirmed: {
    type: Boolean,
    default: false
  },
  
  // 时间信息
  orderTime: {
    type: Date,
    default: Date.now
  },
  confirmedTime: {
    type: Date
  },
  shippedTime: {
    type: Date
  },
  deliveredTime: {
    type: Date
  },
  
  // 其他信息
  orderNote: {
    type: String,
    maxlength: 500
  },
  cancelReason: {
    type: String
  },
  
  // 发票信息
  invoice: {
    needed: {
      type: Boolean,
      default: false
    },
    type: {
      type: String,
      enum: ['personal', 'company']
    },
    title: String,
    taxNumber: String,
    email: String
  },
  
  // 追踪信息
  trackingNumber: {
    type: String
  },
  logisticsCompany: {
    type: String
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

/**
 * 索引优化
 */
OrderSchema.index({ userId: 1, orderTime: -1 });
OrderSchema.index({ orderNumber: 1 });
OrderSchema.index({ status: 1, orderTime: -1 });
OrderSchema.index({ 'items.productId': 1 });

/**
 * 虚拟字段
 */
OrderSchema.virtual('statusText').get(function() {
  const statusMap = {
    '待支付': 'pending_payment',
    '已支付': 'paid',
    '待发货': 'pending_shipment', 
    '已发货': 'shipped',
    '待收货': 'pending_delivery',
    '已完成': 'completed',
    '已取消': 'cancelled',
    '已退款': 'refunded'
  };
  return statusMap[this.status] || this.status;
});

/**
 * 实例方法
 */
OrderSchema.methods.updateStatus = function(newStatus, reason = '') {
  const now = new Date();
  this.status = newStatus;
  
  switch(newStatus) {
    case '已支付':
      this.paymentTime = now;
      this.confirmedTime = now;
      break;
    case '已发货':
      this.shippedTime = now;
      break;
    case '已完成':
      this.deliveredTime = now;
      break;
    case '已取消':
      this.cancelReason = reason;
      break;
  }
  
  return this.save();
};

/**
 * 静态方法
 */
OrderSchema.statics.generateOrderNumber = function() {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const hour = now.getHours().toString().padStart(2, '0');
  const minute = now.getMinutes().toString().padStart(2, '0');
  const second = now.getSeconds().toString().padStart(2, '0');
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  
  return `SL${year}${month}${day}${hour}${minute}${second}${random}`;
};

/**
 * 查找用户订单
 */
OrderSchema.statics.findByUser = function(userId, options = {}) {
  const { status, page = 1, limit = 10, sort = { orderTime: -1 } } = options;
  
  let query = { userId };
  if (status) {
    query.status = status;
  }
  
  return this.find(query)
    .populate('items.product')
    .sort(sort)
    .limit(limit * 1)
    .skip((page - 1) * limit);
};

const Order = mongoose.model('Order', OrderSchema);

export default Order;
