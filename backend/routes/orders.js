import express from 'express';
import { authenticate } from '../middleware/auth.js';
import {
  createOrder,
  getUserOrders,
  getOrderDetail,
  updateOrderStatus,
  cancelOrder
} from '../controllers/orderController.js';

const router = express.Router();

/**
 * 所有订单路由都需要用户认证
 */
router.use(authenticate);

/**
 * 创建订单
 * POST /api/orders/create
 */
router.post('/create', createOrder);

/**
 * 获取用户订单列表
 * GET /api/orders
 * 查询参数：
 * - status: 订单状态筛选
 * - page: 页码 (默认1)
 * - limit: 每页数量 (默认10)
 * - sort: 排序方式 (orderTime_desc|orderTime_asc|amount_desc|amount_asc)
 */
router.get('/', getUserOrders);

/**
 * 获取订单详情
 * GET /api/orders/:id
 * 参数：id 可以是订单ID或订单号
 */
router.get('/:id', getOrderDetail);

/**
 * 更新订单状态
 * PUT /api/orders/:id/status
 * Body: { status, reason?, trackingNumber?, logisticsCompany? }
 */
router.put('/:id/status', updateOrderStatus);

/**
 * 取消订单
 * POST /api/orders/:id/cancel
 * Body: { reason? }
 */
router.post('/:id/cancel', cancelOrder);

export default router;
