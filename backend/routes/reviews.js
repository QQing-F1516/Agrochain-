import express from 'express';
import { getProductReviews, createReview } from '../controllers/reviewController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

/**
 * @route   GET /api/reviews/product/:productId
 * @desc    获取指定商品的评价列表
 * @access  Public (公开访问)
 * @params  productId - 商品ID
 * @query   page - 页码 (可选，默认1)
 * @query   limit - 每页数量 (可选，默认10) 
 * @query   rating - 评分筛选 (可选，1-5)
 */
router.get('/product/:productId', getProductReviews);

/**
 * @route   POST /api/reviews
 * @desc    创建新评价
 * @access  Private (需要登录)
 * @body    {
 *            productId: Number,    // 商品ID
 *            orderId: String,      // 订单ID
 *            rating: Number,       // 评分 1-5
 *            comment: String,      // 评价内容
 *            isAnonymous: Boolean  // 是否匿名 (可选)
 *          }
 */
router.post('/', authenticate, createReview);

export default router;
