import mongoose from 'mongoose';
import Product from '../models/Product.js';
import dotenv from 'dotenv';

// 加载环境变量
dotenv.config();

console.log('🚀 开始连接数据库...');

// 连接数据库
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ 数据库连接成功');
    return addTestProducts();
  })
  .then(() => {
    console.log('🎉 测试数据添加完成');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ 错误:', error);
    process.exit(1);
  });

async function addTestProducts() {
  try {
    // 清空现有数据
    await Product.deleteMany({});
    console.log('✅ 已清空现有产品数据');
    
    // 添加测试产品
    const testProducts = [
      {
        name: '黄金百香果',
        description: '大自然之果，口感之魂，匠心之选',
        price: 30.00,
        originalPrice: 59.00,
        image: '/src/assets/images/百香果.jpg',
        images: ['/src/assets/images/百香果.jpg'],
        category: '水果',
        stock: 100,
        blockchainId: 'BC001',
        featured: true,
        rating: 4.8,
        reviewCount: 128,
        sales: 256
      },
      {
        name: '新鲜芒果',
        description: '海南特产芒果，香甜可口',
        price: 25.00,
        originalPrice: 35.00,
        image: '/src/assets/images/芒果.jpg',
        images: ['/src/assets/images/芒果.jpg'],
        category: '水果',
        stock: 80,
        blockchainId: 'BC002',
        featured: true,
        rating: 4.6,
        reviewCount: 95,
        sales: 180
      },
      {
        name: '有机青菜',
        description: '绿色有机蔬菜，营养丰富',
        price: 8.00,
        originalPrice: 12.00,
        image: '/src/assets/images/青菜.jpg',
        images: ['/src/assets/images/青菜.jpg'],
        category: '蔬菜',
        stock: 200,
        blockchainId: 'BC003',
        featured: false,
        rating: 4.5,
        reviewCount: 67,
        sales: 320
      }
    ];
    
    const products = await Product.insertMany(testProducts);
    console.log(`✅ 成功添加 ${products.length} 个测试产品:`);
    
    products.forEach(product => {
      console.log(`📦 ${product.name} - ¥${product.price}`);
    });
    
  } catch (error) {
    console.error('❌ 添加产品数据失败:', error);
    throw error;
  }
} 