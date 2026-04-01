import Review from '../models/Review.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';

/**
 * 获取指定商品的评价列表
 * GET /api/reviews/product/:productId
 */
export const getProductReviews = async (req, res) => {
  try {
    const { productId } = req.params;
    const { page = 1, limit = 10, rating } = req.query;

    // 验证商品ID
    if (!productId || isNaN(productId)) {
      return res.status(400).json({
        success: false,
        message: '商品ID格式错误',
        code: 'INVALID_PRODUCT_ID'
      });
    }

    // 构建查询条件
    const query = { 
      productId: parseInt(productId), 
      status: 'approved' 
    };

    // 如果指定了评分筛选
    if (rating && !isNaN(rating)) {
      query.rating = parseInt(rating);
    }

    // 计算分页
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // 获取评价列表
    const reviews = await Review.find(query)
      .populate('userId', 'username profile.avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // 获取总数
    const total = await Review.countDocuments(query);

    // 处理评价数据，隐藏敏感信息
    const processedReviews = reviews.map(review => ({
      _id: review._id,
      rating: review.rating,
      comment: review.comment,
      username: review.isAnonymous ? '匿名用户' : (review.userId?.username || '用户'),
      avatar: review.isAnonymous ? null : review.userId?.profile?.avatar,
      isVerifiedPurchase: review.isVerifiedPurchase,
      helpfulCount: review.helpfulCount,
      replyFromSeller: review.replyFromSeller,
      replyTime: review.replyTime,
      createdAt: review.createdAt
    }));

    res.json({
      success: true,
      message: '获取评价列表成功',
      data: {
        reviews: processedReviews,
        pagination: {
          current: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });

  } catch (error) {
    console.error('获取评价列表失败:', error);
    res.status(500).json({
      success: false,
      message: '获取评价列表失败',
      code: 'GET_REVIEWS_ERROR'
    });
  }
};

/**
 * 创建新评价
 * POST /api/reviews
 */
export const createReview = async (req, res) => {
  try {
    // 获取认证后的用户ID
    const userId = req.userId;
    const { productId, orderId, rating, comment, isAnonymous = false } = req.body;

    // 1. 验证用户认证
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: '请先登录',
        code: 'UNAUTHORIZED'
      });
    }

    // 2. 验证必填字段
    if (!productId || !orderId || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: '商品ID、订单ID、评分和评价内容不能为空',
        code: 'MISSING_REQUIRED_FIELDS'
      });
    }

    // 3. 验证评分范围
    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: '评分必须在1-5之间',
        code: 'INVALID_RATING'
      });
    }

    // 4. 验证商品是否存在
    const product = await Product.findOne({ id: parseInt(productId), isActive: true });
    if (!product) {
      return res.status(404).json({
        success: false,
        message: '商品不存在',
        code: 'PRODUCT_NOT_FOUND'
      });
    }

    // 5. 验证订单是否存在且属于当前用户
    console.log('🔍 开始验证订单:');
    console.log('  - 订单ID:', orderId);
    console.log('  - 用户ID:', userId);
    
    const order = await Order.findOne({ 
      _id: orderId,
      userId: userId
    });

    if (!order) {
      console.log('❌ 订单验证失败:');
      // 分别查询看看具体问题
      const orderExists = await Order.findOne({ _id: orderId });
      if (!orderExists) {
        console.log('  - 原因: 订单不存在');
      } else {
        console.log('  - 原因: 订单存在但不属于当前用户');
        console.log('  - 订单实际用户ID:', orderExists.userId);
      }
      
      return res.status(404).json({
        success: false,
        message: '订单不存在或无权访问此订单',
        code: 'ORDER_NOT_FOUND'
      });
    }

    console.log('✅ 订单基础验证通过:', {
      订单号: order.orderNumber,
      订单状态: order.status,
      订单商品: order.items.map(item => `${item.name}(ID:${item.productId})`)
    });
    
    // 6. 验证订单状态是否允许评价
    const allowedStatuses = ['已支付', '待发货', '已发货', '待收货', '已完成'];
    if (!allowedStatuses.includes(order.status)) {
      console.log('❌ 订单状态验证失败:', order.status);
      return res.status(400).json({
        success: false,
        message: `订单状态"${order.status}"不允许评价，请等待订单处理完成`,
        code: 'ORDER_STATUS_NOT_ALLOWED'
      });
    }
    
    // 7. 验证订单中是否包含要评价的商品
    const hasProduct = order.items.some(item => item.productId === parseInt(productId));
    if (!hasProduct) {
      console.log('❌ 商品验证失败: 订单中不包含此商品');
      console.log('  - 要评价的商品ID:', productId);
      console.log('  - 订单中的商品ID:', order.items.map(item => item.productId));
      
      return res.status(400).json({
        success: false,
        message: '该订单中不包含此商品，无法评价',
        code: 'PRODUCT_NOT_IN_ORDER'
      });
    }
    
    console.log('✅ 订单完整验证通过: 状态和商品都符合要求');

    // 8. 暂时跳过重复评价检查（用于测试）
    console.log('⚠️ 跳过重复评价检查（测试模式）');

    // 9. 创建评价
    const reviewData = {
      userId,
      productId: parseInt(productId),
      orderId, // 使用真实的订单ID
      rating: parseInt(rating),
      comment: comment.trim(),
      isAnonymous: Boolean(isAnonymous),
      isVerifiedPurchase: true, // 通过订单验证的都是真实购买
      status: 'approved' // 暂时自动通过，后续可以加审核机制
    };

    const review = new Review(reviewData);
    await review.save();

    // 10. 更新商品的评分统计
    await updateProductRatingStats(parseInt(productId));

    res.status(201).json({
      success: true,
      message: '评价发布成功',
      data: {
        review: {
          _id: review._id,
          rating: review.rating,
          comment: review.comment,
          isAnonymous: review.isAnonymous,
          createdAt: review.createdAt
        }
      }
    });

  } catch (error) {
    console.error('创建评价失败:', error);
    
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
      message: '创建评价失败',
      code: 'CREATE_REVIEW_ERROR'
    });
  }
};

/**
 * 工具函数：更新商品评分统计
 */
async function updateProductRatingStats(productId) {
  try {
    const stats = await Review.calculateProductRating(productId);
    await Product.updateOne(
      { id: productId },
      { 
        rating: stats.avgRating,
        reviewCount: stats.totalReviews 
      }
    );
  } catch (error) {
    console.error('更新商品评分统计失败:', error);
  }
}
