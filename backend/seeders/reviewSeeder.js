import Review from '../models/Review.js';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import connectDB from '../config/database.js';

// 示例评价数据 - 每个商品只能在一个订单中评价一次
const sampleReviews = [
  {
    productId: 1, // 黄金百香果
    rating: 5,
    comment: '百香果非常新鲜，味道酸甜可口，物流也很快！已经是第二次购买了，质量一直很稳定。',
    isAnonymous: false,
    orderIndex: 0 // 使用第一个订单
  },
  {
    productId: 2, // 新鲜芒果
    rating: 5,
    comment: '芒果超级甜！肉质细腻，没有纤维感，孩子特别喜欢吃。包装也很好，没有磕碰。',
    isAnonymous: false,
    orderIndex: 0 // 使用第一个订单
  },
  {
    productId: 3, // 有机青菜
    rating: 4,
    comment: '青菜很新鲜，叶子翠绿没有黄叶，口感脆嫩，确实是有机的品质。',
    isAnonymous: true,
    orderIndex: 0 // 使用第一个订单
  },
  {
    productId: 1, // 黄金百香果 - 第二次评价
    rating: 4,
    comment: '百香果品质不错，就是个头稍微小了一点，但是味道很正宗，会继续关注这家店。',
    isAnonymous: true,
    orderIndex: 1 // 使用第二个订单
  },
  {
    productId: 2, // 新鲜芒果 - 第二次评价
    rating: 4,
    comment: '芒果整体不错，甜度刚好，就是有一个稍微有点软了，不过不影响食用。',
    isAnonymous: false,
    orderIndex: 1 // 使用第二个订单
  },
  {
    productId: 4, // 新鲜椰子（如果存在）
    rating: 5,
    comment: '椰子水很清甜，椰肉也很嫩，就像在海南当地买的一样新鲜！',
    isAnonymous: false,
    orderIndex: 1 // 使用第二个订单
  }
];

/**
 * 创建测试评价数据
 */
const seedReviews = async () => {
  try {
    // 连接数据库
    await connectDB();
    
    // 清空现有评价数据
    await Review.deleteMany({});
    console.log('✅ 已清空评价数据');
    
    // 获取第一个用户作为评价者（如果没有用户，先提示需要创建用户）
    const users = await User.find().limit(3);
    if (users.length === 0) {
      console.log('❌ 没有找到用户数据，请先运行用户数据种子');
      process.exit(1);
    }
    
    // 创建多个测试订单（已完成状态）用于关联评价
    // 先清理测试订单
    await Order.deleteMany({ orderNumber: { $regex: '^TEST-' } });
    
    console.log('📦 创建测试订单用于评价关联...');
    
    // 获取实际的商品数据来创建订单项
    const products = await Product.find({ id: { $in: [1, 2, 3, 4] } });
    if (products.length === 0) {
      console.log('❌ 没有找到商品数据，请先运行商品数据种子');
      process.exit(1);
    }
    
    // 创建第一个订单（包含商品1,2,3）
    const order1Items = products.slice(0, 3).map(product => ({
      productId: product.id,
      product: product._id,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity: 1,
      selectedSpec: '1.6斤',
      totalPrice: product.price
    }));
    
    const testOrder1 = new Order({
      orderNumber: 'TEST-' + Date.now() + '-01',
      userId: users[0]._id,
      status: '已完成',
      items: order1Items,
      totalItems: order1Items.length,
      subtotal: order1Items.reduce((sum, item) => sum + item.totalPrice, 0),
      totalAmount: order1Items.reduce((sum, item) => sum + item.totalPrice, 0),
      shippingAddress: {
        name: '测试用户',
        phone: '13800138000',
        address: '测试地址'
      },
      paymentMethod: 'zlt',
      paymentMethodText: 'ZL代币支付'
    });
    
    // 创建第二个订单（包含商品1,2,4）
    const order2Items = [products[0], products[1], products[3]].filter(p => p).map(product => ({
      productId: product.id,
      product: product._id,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity: 1,
      selectedSpec: '1.6斤',
      totalPrice: product.price
    }));
    
    const testOrder2 = new Order({
      orderNumber: 'TEST-' + Date.now() + '-02',
      userId: users[0]._id,
      status: '已完成',
      items: order2Items,
      totalItems: order2Items.length,
      subtotal: order2Items.reduce((sum, item) => sum + item.totalPrice, 0),
      totalAmount: order2Items.reduce((sum, item) => sum + item.totalPrice, 0),
      shippingAddress: {
        name: '测试用户',
        phone: '13800138000',
        address: '测试地址'
      },
      paymentMethod: 'alipay',
      paymentMethodText: '支付宝支付'
    });
    
    const savedOrders = await Promise.all([testOrder1.save(), testOrder2.save()]);
    console.log(`✅ 测试订单创建成功，共创建 ${savedOrders.length} 个订单`);
    
    // 创建评价数据
    const reviewsToCreate = [];
    
    for (let i = 0; i < sampleReviews.length; i++) {
      const reviewData = sampleReviews[i];
      const user = users[i % users.length]; // 轮流使用用户
      
      // 检查商品是否存在
      const product = await Product.findOne({ id: reviewData.productId });
      if (!product) {
        console.log(`⚠️ 商品 ${reviewData.productId} 不存在，跳过评价`);
        continue;
      }
      
      // 根据orderIndex选择对应的订单
      const selectedOrder = savedOrders[reviewData.orderIndex];
      if (!selectedOrder) {
        console.log(`⚠️ 订单索引 ${reviewData.orderIndex} 不存在，跳过评价`);
        continue;
      }
      
      // 检查该商品是否在选定的订单中
      const orderHasProduct = selectedOrder.items.some(item => item.productId === reviewData.productId);
      if (!orderHasProduct) {
        console.log(`⚠️ 商品 ${reviewData.productId} 不在订单 ${selectedOrder.orderNumber} 中，跳过评价`);
        continue;
      }
      
      reviewsToCreate.push({
        userId: user._id,
        productId: reviewData.productId,
        orderId: selectedOrder._id,
        rating: reviewData.rating,
        comment: reviewData.comment,
        isAnonymous: reviewData.isAnonymous,
        isVerifiedPurchase: true,
        status: 'approved',
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000) // 随机过去30天内的时间
      });
    }
    
    // 批量插入评价
    if (reviewsToCreate.length > 0) {
      const reviews = await Review.insertMany(reviewsToCreate);
      console.log(`✅ 成功添加 ${reviews.length} 条测试评价`);
      
      // 显示添加的评价
      reviews.forEach(review => {
        console.log(`💬 商品${review.productId} - ${review.rating}星 - ${review.comment.substring(0, 20)}...`);
      });
      
      // 更新商品评分统计
      console.log('🔄 更新商品评分统计...');
      const productIds = [...new Set(reviewsToCreate.map(r => r.productId))];
      
      for (const productId of productIds) {
        const stats = await Review.calculateProductRating(productId);
        await Product.updateOne(
          { id: productId },
          { 
            rating: stats.avgRating,
            reviewCount: stats.totalReviews 
          }
        );
        console.log(`📊 商品${productId}: ${stats.avgRating}星 (${stats.totalReviews}条评价)`);
      }
    }
    
    console.log('🎉 评价测试数据创建完成！');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ 创建评价测试数据失败:', error);
    process.exit(1);
  }
};

// 如果直接运行此文件，则执行数据种子
if (process.argv[1] && process.argv[1].endsWith('reviewSeeder.js')) {
  console.log('🚀 开始创建评价测试数据...');
  seedReviews();
}

export default seedReviews; 