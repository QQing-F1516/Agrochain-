import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

/**
 * 获取用户购物车
 * GET /api/cart
 */
export const getCart = async (req, res) => {
  try {
    const userId = req.user.id; // 从认证中间件获取用户ID
    
    // 查找用户购物车，并填充产品信息
    let cart = await Cart.findOne({ userId }).populate('items.product');
    
    if (!cart) {
      // 如果用户没有购物车，创建一个空的
      cart = new Cart({ userId, items: [] });
      await cart.save();
    }
    
    res.json({
      success: true,
      message: '获取购物车成功',
      data: {
        cart
      }
    });

  } catch (error) {
    console.error('获取购物车失败:', error);
    res.status(500).json({
      success: false,
      message: '获取购物车失败',
      code: 'GET_CART_ERROR'
    });
  }
};

/**
 * 添加商品到购物车
 * POST /api/cart/add
 */
export const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, quantity = 1, selectedSpec = '1.6' } = req.body;
    
    // 验证产品是否存在
    const product = await Product.findOne({ id: productId, isActive: true });
    if (!product) {
      return res.status(404).json({
        success: false,
        message: '产品不存在',
        code: 'PRODUCT_NOT_FOUND'
      });
    }
    
    // 查找或创建用户购物车
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }
    
    // 检查商品是否已存在
    const existingItemIndex = cart.items.findIndex(item => 
      item.productId === productId && item.selectedSpec === selectedSpec
    );
    
    if (existingItemIndex > -1) {
      // 如果商品已存在，增加数量
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // 如果商品不存在，添加新商品
      cart.items.push({
        productId: product.id,
        product: product._id,
        quantity,
        selectedSpec,
        price: product.price
      });
    }
    
    await cart.save();
    
    // 重新获取购物车并填充产品信息
    cart = await Cart.findOne({ userId }).populate('items.product');
    
    res.json({
      success: true,
      message: '添加到购物车成功',
      data: {
        cart
      }
    });

  } catch (error) {
    console.error('添加到购物车失败:', error);
    res.status(500).json({
      success: false,
      message: '添加到购物车失败',
      code: 'ADD_TO_CART_ERROR'
    });
  }
};

/**
 * 更新购物车商品数量
 * PUT /api/cart/update
 */
export const updateCartItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, quantity, selectedSpec = '1.6' } = req.body;
    
    if (quantity < 0) {
      return res.status(400).json({
        success: false,
        message: '数量不能为负数',
        code: 'INVALID_QUANTITY'
      });
    }
    
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: '购物车不存在',
        code: 'CART_NOT_FOUND'
      });
    }
    
    const itemIndex = cart.items.findIndex(item => 
      item.productId === productId && item.selectedSpec === selectedSpec
    );
    
    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: '商品不在购物车中',
        code: 'ITEM_NOT_FOUND'
      });
    }
    
    if (quantity === 0) {
      // 数量为0，删除商品
      cart.items.splice(itemIndex, 1);
    } else {
      // 更新数量
      cart.items[itemIndex].quantity = quantity;
    }
    
    await cart.save();
    
    // 重新获取购物车并填充产品信息
    const updatedCart = await Cart.findOne({ userId }).populate('items.product');
    
    res.json({
      success: true,
      message: '更新购物车成功',
      data: {
        cart: updatedCart
      }
    });

  } catch (error) {
    console.error('更新购物车失败:', error);
    res.status(500).json({
      success: false,
      message: '更新购物车失败',
      code: 'UPDATE_CART_ERROR'
    });
  }
};

/**
 * 从购物车删除商品
 * DELETE /api/cart/remove
 */
export const removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, selectedSpec = '1.6' } = req.body;
    
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: '购物车不存在',
        code: 'CART_NOT_FOUND'
      });
    }
    
    const itemIndex = cart.items.findIndex(item => 
      item.productId === productId && item.selectedSpec === selectedSpec
    );
    
    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: '商品不在购物车中',
        code: 'ITEM_NOT_FOUND'
      });
    }
    
    cart.items.splice(itemIndex, 1);
    await cart.save();
    
    // 重新获取购物车并填充产品信息
    const updatedCart = await Cart.findOne({ userId }).populate('items.product');
    
    res.json({
      success: true,
      message: '删除商品成功',
      data: {
        cart: updatedCart
      }
    });

  } catch (error) {
    console.error('删除商品失败:', error);
    res.status(500).json({
      success: false,
      message: '删除商品失败',
      code: 'REMOVE_FROM_CART_ERROR'
    });
  }
};

/**
 * 清空购物车
 * DELETE /api/cart/clear
 */
export const clearCart = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: '购物车不存在',
        code: 'CART_NOT_FOUND'
      });
    }
    
    cart.items = [];
    await cart.save();
    
    res.json({
      success: true,
      message: '清空购物车成功',
      data: {
        cart
      }
    });

  } catch (error) {
    console.error('清空购物车失败:', error);
    res.status(500).json({
      success: false,
      message: '清空购物车失败',
      code: 'CLEAR_CART_ERROR'
    });
  }
};
