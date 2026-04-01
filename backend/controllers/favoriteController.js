import Favorite from '../models/Favorite.js';
import Product from '../models/Product.js';

/**
 * 添加商品到收藏夹
 * POST /api/favorites
 */
export const addToFavorites = async (req, res) => {
  try {
    const userId = req.user.id; // 从认证中间件获取用户ID
    const { productId } = req.body;
    
    // 验证产品是否存在
    const product = await Product.findOne({ id: productId, isActive: true });
    if (!product) {
      return res.status(404).json({
        success: false,
        message: '产品不存在',
        code: 'PRODUCT_NOT_FOUND'
      });
    }
    
    // 检查是否已经收藏过
    const existingFavorite = await Favorite.findOne({ 
      userId, 
      productId: product._id 
    });
    
    if (existingFavorite) {
      return res.status(400).json({
        success: false,
        message: '该商品已在收藏夹中',
        code: 'ALREADY_FAVORITED'
      });
    }
    
    // 创建新的收藏记录
    const favorite = new Favorite({
      userId,
      productId: product._id
    });
    
    await favorite.save();
    
    res.json({
      success: true,
      message: '添加到收藏夹成功',
      data: {
        favorite
      }
    });

  } catch (error) {
    console.error('添加到收藏夹失败:', error);
    res.status(500).json({
      success: false,
      message: '添加到收藏夹失败',
      code: 'ADD_FAVORITE_ERROR'
    });
  }
};

/**
 * 从收藏夹移除商品
 * DELETE /api/favorites/:productId
 */
export const removeFromFavorites = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;
    
    // 查找要删除的收藏记录
    const product = await Product.findOne({ id: productId });
    if (!product) {
      return res.status(404).json({
        success: false,
        message: '产品不存在',
        code: 'PRODUCT_NOT_FOUND'
      });
    }
    
    const deletedFavorite = await Favorite.findOneAndDelete({
      userId,
      productId: product._id
    });
    
    if (!deletedFavorite) {
      return res.status(404).json({
        success: false,
        message: '该商品不在收藏夹中',
        code: 'FAVORITE_NOT_FOUND'
      });
    }
    
    res.json({
      success: true,
      message: '从收藏夹移除成功',
      data: {
        productId
      }
    });

  } catch (error) {
    console.error('从收藏夹移除失败:', error);
    res.status(500).json({
      success: false,
      message: '从收藏夹移除失败',
      code: 'REMOVE_FAVORITE_ERROR'
    });
  }
};

/**
 * 获取用户收藏列表
 * GET /api/favorites
 */
export const getFavorites = async (req, res) => {
  try {
    const userId = req.user.id;
    
    // 获取收藏列表，并填充产品信息
    const favorites = await Favorite.find({ userId })
      .populate('productId') // 填充产品详细信息
      .sort({ createdAt: -1 }); // 按收藏时间倒序排列
    
    res.json({
      success: true,
      message: '获取收藏列表成功',
      data: {
        favorites,
        count: favorites.length
      }
    });

  } catch (error) {
    console.error('获取收藏列表失败:', error);
    res.status(500).json({
      success: false,
      message: '获取收藏列表失败',
      code: 'GET_FAVORITES_ERROR'
    });
  }
};

/**
 * 检查商品是否已收藏
 * GET /api/favorites/check/:productId
 */
export const checkIsFavorited = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;
    
    const product = await Product.findOne({ id: productId });
    if (!product) {
      return res.status(404).json({
        success: false,
        message: '产品不存在',
        code: 'PRODUCT_NOT_FOUND'
      });
    }
    
    const favorite = await Favorite.findOne({
      userId,
      productId: product._id
    });
    
    res.json({
      success: true,
      message: '检查收藏状态成功',
      data: {
        isFavorited: !!favorite
      }
    });

  } catch (error) {
    console.error('检查收藏状态失败:', error);
    res.status(500).json({
      success: false,
      message: '检查收藏状态失败',
      code: 'CHECK_FAVORITE_ERROR'
    });
  }
};
