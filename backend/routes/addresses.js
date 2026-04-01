/*
 * @Author: ltb1996 610030835@qq.com
 * @Date: 2025-06-23 00:38:49
 * @LastEditors: ltb1996 610030835@qq.com
 * @LastEditTime: 2025-06-24 02:15:36
 * @FilePath: \agrochain-platform\backend\routes\addresses.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import express from 'express';
import { 
  getAddresses, 
  addAddress, 
  updateAddress, 
  deleteAddress, 
  setDefaultAddress,
  getDefaultAddress
} from '../controllers/addressController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// 所有地址路由都需要用户认证
router.use(authenticate);

/**
 * @route   GET /api/addresses
 * @desc    获取用户地址列表
 * @access  Private
 */
router.get('/', getAddresses);

/**
 * @route   POST /api/addresses
 * @desc    添加新地址
 * @access  Private
 */
router.post('/', addAddress);

/**
 * @route   GET /api/addresses/default
 * @desc    获取默认地址
 * @access  Private
 */
router.get('/default', getDefaultAddress);

/**
 * @route   PUT /api/addresses/:id
 * @desc    更新地址信息
 * @access  Private
 */
router.put('/:id', updateAddress);

/**
 * @route   DELETE /api/addresses/:id
 * @desc    删除地址
 * @access  Private
 */
router.delete('/:id', deleteAddress);

/**
 * @route   PUT /api/addresses/:id/default
 * @desc    设为默认地址
 * @access  Private
 */
router.put('/:id/default', setDefaultAddress);

export default router;
