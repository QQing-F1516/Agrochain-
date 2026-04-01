import connectDB from '../config/database.js';
import User from '../models/User.js';
import { generateToken } from '../utils/jwt.js';
import bcrypt from 'bcryptjs';

/**
 * 创建测试用户并生成token
 */
const createTestUser = async () => {
  try {
    // 连接数据库
    await connectDB();
    
    // 测试用户信息
    const testUserData = {
      username: 'test_user',
      email: 'test@agrochain.com',
      phone: '13800138000',
      password: '123456',
      isVerified: true,
      isActive: true,
      role: 'user'
    };
    
    // 检查用户是否已存在
    let existingUser = await User.findOne({ 
      $or: [
        { email: testUserData.email },
        { username: testUserData.username }
      ]
    });
    
    if (existingUser) {
      console.log('✅ 测试用户已存在');
      console.log('👤 用户信息:', {
        id: existingUser._id,
        username: existingUser.username,
        email: existingUser.email
      });
      
      // 生成token
      const token = generateToken(existingUser._id);
      console.log('🔑 测试用户Token:');
      console.log(token);
      console.log('\n📋 使用方法:');
      console.log('在API请求头中添加: Authorization: Bearer ' + token);
      return;
    }
    
    // 创建新的测试用户
    console.log('🚀 创建测试用户...');
    
    const newUser = new User(testUserData);
    await newUser.save();
    
    console.log('✅ 测试用户创建成功！');
    console.log('👤 用户信息:', {
      id: newUser._id,
      username: newUser.username,
      email: newUser.email
    });
    
    // 生成token
    const token = generateToken(newUser._id);
    console.log('🔑 测试用户Token:');
    console.log(token);
    console.log('\n📋 使用方法:');
    console.log('在API请求头中添加: Authorization: Bearer ' + token);
    console.log('\n🛒 测试购物车API:');
    console.log('GET http://localhost:3001/api/cart');
    console.log('POST http://localhost:3001/api/cart/add');
    
    process.exit(0);
    
  } catch (error) {
    console.error('❌ 创建测试用户失败:', error);
    process.exit(1);
  }
};

// 如果直接运行此文件，则执行创建测试用户
if (process.argv[1] && process.argv[1].endsWith('createTestUser.js')) {
  console.log('🔧 开始创建测试用户...');
  createTestUser();
}

export default createTestUser; 