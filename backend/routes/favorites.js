import express from 'express';
import { 
  addToFavorites, 
  removeFromFavorites, 
  getFavorites, 
  checkIsFavorited 
} from '../controllers/favoriteController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// 所有收藏路由都需要用户认证
router.use(authenticate);

/**
 * @route   GET /api/favorites
 * @desc    获取用户收藏列表
 * @access  Private
 */
router.get('/', getFavorites);

/**
 * @route   POST /api/favorites
 * @desc    添加商品到收藏夹
 * @access  Private
 */
router.post('/', addToFavorites);

/**
 * @route   DELETE /api/favorites/:productId
 * @desc    从收藏夹移除商品
 * @access  Private
 */
router.delete('/:productId', removeFromFavorites);

/**
 * @route   GET /api/favorites/check/:productId
 * @desc    检查商品是否已收藏
 * @access  Private
 */
router.get('/check/:productId', checkIsFavorited);

export default router;
