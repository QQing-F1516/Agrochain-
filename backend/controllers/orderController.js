import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

/**
 * 创建订单
 * POST /api/orders/create
 */
export const createOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const {
      items,
      shippingAddress,
      deliveryMethod = 'standard',
      paymentMethod,
      orderNote,
      invoice
    } = req.body;

    // 验证必要字段
    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: '订单商品不能为空',
        code: 'EMPTY_ITEMS'
      });
    }

    if (!shippingAddress || !shippingAddress.name || !shippingAddress.phone || !shippingAddress.address) {
      return res.status(400).json({
        success: false,
        message: '收货地址信息不完整',
        code: 'INVALID_ADDRESS'
      });
    }

    if (!paymentMethod) {
      return res.status(400).json({
        success: false,
        message: '请选择支付方式',
        code: 'MISSING_PAYMENT_METHOD'
      });
    }

    // 验证商品信息并计算价格
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findOne({ id: item.productId, isActive: true });
      if (!product) {
        return res.status(404).json({
          success: false,
          message: `商品 ${item.productId} 不存在或已下架`,
          code: 'PRODUCT_NOT_FOUND'
        });
      }

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        productId: item.productId,
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity: item.quantity,
        selectedSpec: item.selectedSpec || '1.6斤',
        totalPrice: itemTotal
      });
    }

    // 计算配送费
    const deliveryPrices = {
      standard: 20.00,
      express: 35.00,
      sameDay: 50.00
    };
    const shippingFee = deliveryPrices[deliveryMethod] || 20.00;

    // 区块链交易费（ZLT支付免费）
    const blockchainFee = paymentMethod === 'zlt' ? 0 : 2.00;

    // 计算总价
    const totalAmount = subtotal + shippingFee + blockchainFee;

    // 生成订单号
    const orderNumber = Order.generateOrderNumber();

    // 支付方式映射
    const paymentMethodMap = {
      'zlt': 'ZLT代币支付',
      'eth': 'ETH支付',
      'alipay': '支付宝支付'
    };

    // 配送方式映射
    const deliveryMethodMap = {
      'standard': '标准配送',
      'express': '快速配送',
      'sameDay': '加急配送'
    };

    // 创建订单
    const order = new Order({
      orderNumber,
      userId,
      status: '待支付',
      items: orderItems,
      totalItems: items.reduce((total, item) => total + item.quantity, 0),
      subtotal,
      shippingFee,
      blockchainFee,
      totalAmount,
      shippingAddress: {
        name: shippingAddress.name,
        phone: shippingAddress.phone,
        address: shippingAddress.address,
        isDefault: shippingAddress.isDefault || false
      },
      deliveryMethod,
      deliveryMethodText: deliveryMethodMap[deliveryMethod],
      paymentMethod,
      paymentMethodText: paymentMethodMap[paymentMethod],
      orderNote: orderNote || '',
      invoice: invoice || { needed: false }
    });

    await order.save();

    // 订单创建成功后，清空购物车（如果是从购物车结算）
    if (req.body.clearCart) {
      await Cart.findOneAndUpdate(
        { userId },
        { $set: { items: [] } }
      );
    }

    console.log('✅ 订单创建成功:', orderNumber);

    res.status(201).json({
      success: true,
      message: '订单创建成功',
      data: {
        order: {
          _id: order._id,
          orderNumber: order.orderNumber,
          status: order.status,
          totalAmount: order.totalAmount,
          orderTime: order.orderTime
        }
      }
    });

  } catch (error) {
    console.error('创建订单失败:', error);
    res.status(500).json({
      success: false,
      message: '创建订单失败',
      code: 'CREATE_ORDER_ERROR'
    });
  }
};

/**
 * 获取用户订单列表
 * GET /api/orders
 */
export const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const { 
      status, 
      page = 1, 
      limit = 10,
      sort = 'orderTime_desc'
    } = req.query;

    // 处理排序
    let sortOptions = { orderTime: -1 };
    if (sort === 'orderTime_asc') {
      sortOptions = { orderTime: 1 };
    } else if (sort === 'amount_desc') {
      sortOptions = { totalAmount: -1 };
    } else if (sort === 'amount_asc') {
      sortOptions = { totalAmount: 1 };
    }

    // 构建查询条件
    const options = {
      status,
      page: parseInt(page),
      limit: parseInt(limit),
      sort: sortOptions
    };

    // 查询订单
    const orders = await Order.findByUser(userId, options);
    
    // 获取总数
    let countQuery = { userId };
    if (status) {
      countQuery.status = status;
    }
    const total = await Order.countDocuments(countQuery);

    // 计算分页信息
    const totalPages = Math.ceil(total / limit);
    const hasNextPage = page < totalPages;
    const hasPreviousPage = page > 1;

    res.json({
      success: true,
      message: '获取订单列表成功',
      data: {
        orders: orders.map(order => ({
          _id: order._id,
          orderNumber: order.orderNumber,
          status: order.status,
          statusText: order.statusText,
          totalItems: order.totalItems,
          totalAmount: order.totalAmount,
          shippingFee: order.shippingFee,
          blockchainFee: order.blockchainFee,
          subtotal: order.subtotal,
          orderTime: order.orderTime,
          paymentMethod: order.paymentMethod,
          paymentMethodText: order.paymentMethodText,
          items: order.items.map(item => ({
            productId: item.productId,
            name: item.name,
            image: item.image,
            quantity: item.quantity,
            selectedSpec: item.selectedSpec,
            totalPrice: item.totalPrice
          }))
        })),
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          totalPages,
          hasNextPage,
          hasPreviousPage
        }
      }
    });

  } catch (error) {
    console.error('获取订单列表失败:', error);
    res.status(500).json({
      success: false,
      message: '获取订单列表失败',
      code: 'GET_ORDERS_ERROR'
    });
  }
};

/**
 * 获取订单详情
 * GET /api/orders/:id
 */
export const getOrderDetail = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const order = await Order.findOne({ 
      $or: [
        { _id: id, userId },
        { orderNumber: id, userId }
      ]
    }).populate('items.product');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: '订单不存在',
        code: 'ORDER_NOT_FOUND'
      });
    }

    res.json({
      success: true,
      message: '获取订单详情成功',
      data: {
        order: {
          _id: order._id,
          orderNumber: order.orderNumber,
          status: order.status,
          statusText: order.statusText,
          
          // 商品信息
          items: order.items,
          totalItems: order.totalItems,
          
          // 价格信息
          subtotal: order.subtotal,
          shippingFee: order.shippingFee,
          blockchainFee: order.blockchainFee,
          discountAmount: order.discountAmount,
          totalAmount: order.totalAmount,
          
          // 配送信息
          shippingAddress: order.shippingAddress,
          deliveryMethod: order.deliveryMethod,
          deliveryMethodText: order.deliveryMethodText,
          
          // 支付信息
          paymentMethod: order.paymentMethod,
          paymentMethodText: order.paymentMethodText,
          paymentTime: order.paymentTime,
          
          // 时间信息
          orderTime: order.orderTime,
          confirmedTime: order.confirmedTime,
          shippedTime: order.shippedTime,
          deliveredTime: order.deliveredTime,
          
          // 其他信息
          orderNote: order.orderNote,
          invoice: order.invoice,
          trackingNumber: order.trackingNumber,
          logisticsCompany: order.logisticsCompany,
          
          // 区块链信息
          blockchainTxHash: order.blockchainTxHash,
          blockchainConfirmed: order.blockchainConfirmed
        }
      }
    });

  } catch (error) {
    console.error('获取订单详情失败:', error);
    res.status(500).json({
      success: false,
      message: '获取订单详情失败',
      code: 'GET_ORDER_DETAIL_ERROR'
    });
  }
};

/**
 * 更新订单状态
 * PUT /api/orders/:id/status
 */
export const updateOrderStatus = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { status, reason, trackingNumber, logisticsCompany } = req.body;

    const order = await Order.findOne({ 
      $or: [
        { _id: id, userId },
        { orderNumber: id, userId }
      ]
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: '订单不存在',
        code: 'ORDER_NOT_FOUND'
      });
    }

    // 验证状态转换是否合法
    const validTransitions = {
      '待支付': ['已支付', '已取消'],
      '已支付': ['待发货', '已退款'],
      '待发货': ['已发货'],
      '已发货': ['待收货'],
      '待收货': ['已完成'],
      '已完成': [],
      '已取消': [],
      '已退款': []
    };

    if (!validTransitions[order.status]?.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `订单状态不能从"${order.status}"变更为"${status}"`,
        code: 'INVALID_STATUS_TRANSITION'
      });
    }

    // 更新订单状态
    await order.updateStatus(status, reason);

    // 如果是发货，更新物流信息
    if (status === '已发货' && trackingNumber) {
      order.trackingNumber = trackingNumber;
      order.logisticsCompany = logisticsCompany || '';
      await order.save();
    }

    console.log(`✅ 订单状态更新成功: ${order.orderNumber} -> ${status}`);

    res.json({
      success: true,
      message: '订单状态更新成功',
      data: {
        order: {
          _id: order._id,
          orderNumber: order.orderNumber,
          status: order.status,
          statusText: order.statusText
        }
      }
    });

  } catch (error) {
    console.error('更新订单状态失败:', error);
    res.status(500).json({
      success: false,
      message: '更新订单状态失败',
      code: 'UPDATE_ORDER_STATUS_ERROR'
    });
  }
};

/**
 * 取消订单
 * POST /api/orders/:id/cancel
 */
export const cancelOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { reason = '用户主动取消' } = req.body;

    const order = await Order.findOne({ 
      $or: [
        { _id: id, userId },
        { orderNumber: id, userId }
      ]
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: '订单不存在',
        code: 'ORDER_NOT_FOUND'
      });
    }

    // 只有待支付状态的订单可以取消
    if (order.status !== '待支付') {
      return res.status(400).json({
        success: false,
        message: '该订单状态不允许取消',
        code: 'CANNOT_CANCEL_ORDER'
      });
    }

    // 取消订单
    await order.updateStatus('已取消', reason);

    console.log(`✅ 订单取消成功: ${order.orderNumber}`);

    res.json({
      success: true,
      message: '订单取消成功',
      data: {
        order: {
          _id: order._id,
          orderNumber: order.orderNumber,
          status: order.status,
          cancelReason: order.cancelReason
        }
      }
    });

  } catch (error) {
    console.error('取消订单失败:', error);
    res.status(500).json({
      success: false,
      message: '取消订单失败',
      code: 'CANCEL_ORDER_ERROR'
    });
  }
};
