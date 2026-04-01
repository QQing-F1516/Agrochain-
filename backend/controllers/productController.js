import Product from '../models/Product.js';

/**
 * 获取所有产品列表
 * GET /api/products
 */
export const getAllProducts = async (req, res) => {
  try {
    // 从数据库获取所有产品
    const products = await Product.find({ isActive: true })
      .sort({ id: 1 }) // 按ID升序排列
      .limit(50); // 限制最多返回50个产品

    res.json({
      success: true,
      message: '获取产品列表成功',
      data: {
        products,
        total: products.length
      }
    });

  } catch (error) {
    console.error('获取产品列表失败:', error);
    
    res.status(500).json({
      success: false,
      message: '获取产品列表失败',
      code: 'GET_PRODUCTS_ERROR'
    });
  }
};

/**
 * 根据ID获取单个产品详情
 * GET /api/products/:id
 */
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    
    // 验证ID是否为数字
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: '产品ID格式错误',
        code: 'INVALID_PRODUCT_ID'
      });
    }

    // 根据数字ID查找产品
    const product = await Product.findOne({ 
      id: parseInt(id), 
      isActive: true 
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: '产品不存在',
        code: 'PRODUCT_NOT_FOUND'
      });
    }

    res.json({
      success: true,
      message: '获取产品详情成功',
      data: {
        product
      }
    });

  } catch (error) {
    console.error('获取产品详情失败:', error);
    
    res.status(500).json({
      success: false,
      message: '获取产品详情失败',
      code: 'GET_PRODUCT_ERROR'
    });
  }
};

/**
 * 获取推荐商品（猜你喜欢）
 * GET /api/products/recommendations
 */
export const getRecommendedProducts = async (req, res) => {
  try {
    const { limit = 6, exclude } = req.query;
    
    // 构建查询条件
    const query = { isActive: true };
    
    // 如果有需要排除的商品ID（比如当前购物车中的商品）
    if (exclude) {
      const excludeIds = Array.isArray(exclude) ? exclude : exclude.split(',').map(Number);
      query.id = { $nin: excludeIds };
    }
    
    // 获取推荐商品，随机排序
    const products = await Product.aggregate([
      { $match: query },
      { $sample: { size: parseInt(limit) } }
    ]);

    res.json({
      success: true,
      message: '获取推荐商品成功',
      data: {
        products,
        total: products.length
      }
    });

  } catch (error) {
    console.error('获取推荐商品失败:', error);
    
    res.status(500).json({
      success: false,
      message: '获取推荐商品失败',
      code: 'GET_RECOMMENDATIONS_ERROR'
    });
  }
};
