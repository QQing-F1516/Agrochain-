import express from 'express';
import { 
  getCart, 
  addToCart, 
  updateCartItem, 
  removeFromCart, 
  clearCart 
} from '../controllers/cartController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// 所有购物车路由都需要用户认证
router.use(authenticate);

/**
 * @route   GET /api/cart
 * @desc    获取用户购物车
 * @access  Private
 */
router.get('/', getCart);

/**
 * @route   POST /api/cart/add
 * @desc    添加商品到购物车
 * @access  Private
 */
router.post('/add', addToCart);

/**
 * @route   PUT /api/cart/update
 * @desc    更新购物车商品数量
 * @access  Private
 */
router.put('/update', updateCartItem);

/**
 * @route   DELETE /api/cart/remove
 * @desc    从购物车删除商品
 * @access  Private
 */
router.delete('/remove', removeFromCart);

/**
 * @route   DELETE /api/cart/clear
 * @desc    清空购物车
 * @access  Private
 */
router.delete('/clear', clearCart);

export default router;
