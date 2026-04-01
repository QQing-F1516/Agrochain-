import Product from '../models/Product.js';
import connectDB from '../config/database.js';

// 测试产品数据
const sampleProducts = [
  {
    id: 1,
    name: '黄金百香果',
    description: '大自然之果\'口感之魂\'匠心之选',
    price: 30.00,
    originalPrice: 59.00,
    image: '/images/百香果.jpg',
    images: [
      '/images/百香果.jpg',
      '/images/百香果.jpg',
      '/images/百香果.jpg'
    ],
    category: '水果',
    stock: 100,
    blockchainId: 'BC001',
    featured: true,
    rating: 4.8,
    reviewCount: 128,
    sales: 256
  },
  {
    id: 2,
    name: '新鲜芒果',
    description: '海南特产芒果，香甜可口',
    price: 25.00,
    originalPrice: 35.00,
    image: '/images/芒果.jpg',
    images: [
      '/images/芒果.jpg',
      '/images/芒果.jpg',
      '/images/芒果.jpg'
    ],
    category: '水果',
    stock: 80,
    blockchainId: 'BC002',
    featured: true,
    rating: 4.6,
    reviewCount: 95,
    sales: 180
  },
  {
    id: 3,
    name: '有机青菜',
    description: '绿色有机蔬菜，营养丰富',
    price: 8.00,
    originalPrice: 12.00,
    image: '/images/白菜.jpg',
    images: [
      '/images/白菜.jpg',
      '/images/白菜.jpg',
      '/images/白菜.jpg'
    ],
    category: '蔬菜',
    stock: 200,
    blockchainId: 'BC003',
    featured: false,
    rating: 4.5,
    reviewCount: 67,
    sales: 320
  },
  {
    id: 4,
    name: '新鲜椰子',
    description: '海南特产椰子，清甜椰汁，营养丰富',
    price: 15.00,
    originalPrice: 20.00,
    image: '/images/椰子.jpg',
    images: [
      '/images/椰子.jpg',
      '/images/椰子.jpg',
      '/images/椰子.jpg'
    ],
    category: '水果',
    stock: 150,
    blockchainId: 'BC004',
    featured: true,
    rating: 4.7,
    reviewCount: 89,
    sales: 200
  },
  {
    id: 5,
    name: '农家红薯',
    description: '天然无公害红薯，香甜软糯，富含膳食纤维',
    price: 12.00,
    originalPrice: 18.00,
    image: '/images/红薯.jpg',
    images: [
      '/images/红薯.jpg',
      '/images/红薯.jpg',
      '/images/红薯.jpg'
    ],
    category: '粮食',
    stock: 120,
    blockchainId: 'BC005',
    featured: false,
    rating: 4.4,
    reviewCount: 76,
    sales: 145
  },
  {
    id: 6,
    name: '优质鸡蛋',
    description: '散养土鸡蛋，蛋白质丰富，营养价值高',
    price: 22.00,
    originalPrice: 28.00,
    image: '/images/鸡蛋.jpg',
    images: [
      '/images/鸡蛋.jpg',
      '/images/鸡蛋.jpg',
      '/images/鸡蛋.jpg'
    ],
    category: '粮食',
    stock: 80,
    blockchainId: 'BC006',
    featured: true,
    rating: 4.9,
    reviewCount: 156,
    sales: 312
  }
];

/**
 * 添加测试产品数据
 */
const seedProducts = async () => {
  try {
    // 连接数据库
    await connectDB();
    
    // 清空现有产品数据
    await Product.deleteMany({});
    console.log('✅ 已清空产品数据');
    
    // 添加测试数据
    const products = await Product.insertMany(sampleProducts);
    console.log(`✅ 成功添加 ${products.length} 个测试产品`);
    
    // 显示添加的产品
    products.forEach(product => {
      console.log(`📦 ${product.name} - ¥${product.price}`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('❌ 添加测试数据失败:', error);
    process.exit(1);
  }
};

// 如果直接运行此文件，则执行数据种子
if (process.argv[1] && process.argv[1].endsWith('productSeeder.js')) {
  console.log('🚀 开始添加测试产品数据...');
  seedProducts();
}

export default seedProducts;
