import express from 'express';
import { getAllProducts, getProductById, getRecommendedProducts } from '../controllers/productController.js';

const router = express.Router();

/**
 * @route   GET /api/products
 * @desc    获取所有产品列表
 * @access  Public
 */
router.get('/', getAllProducts);

/**
 * @route   GET /api/products/recommendations
 * @desc    获取推荐商品（猜你喜欢）
 * @access  Public
 */
router.get('/recommendations', getRecommendedProducts);

/**
 * @route   GET /api/products/:id
 * @desc    根据ID获取单个产品详情
 * @access  Public
 */
router.get('/:id', getProductById);

export default router;
