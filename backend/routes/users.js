import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { 
  getUserProfile, 
  updateUserProfile, 
  getUserStats 
} from '../controllers/userController.js';

const router = express.Router();

// ==================== 路由定义 ====================

/**
 * @route   GET /api/users/profile
 * @desc    获取当前用户个人信息
 * @access  Private
 */
router.get('/profile', authenticateToken, getUserProfile);

/**
 * @route   PUT /api/users/profile
 * @desc    更新用户个人信息
 * @access  Private
 */
router.put('/profile', authenticateToken, updateUserProfile);



/**
 * @route   GET /api/users/stats
 * @desc    获取用户统计信息
 * @access  Private
 */
router.get('/stats', authenticateToken, getUserStats);

export default router;
