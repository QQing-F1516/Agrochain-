import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

/**
 * 连接MongoDB数据库
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(`✅ MongoDB连接成功: ${conn.connection.host}`);
    console.log(`📊 数据库名称: ${conn.connection.name}`);
    
    // 监听连接事件
    mongoose.connection.on('connected', () => {
      console.log('🔗 Mongoose连接已建立');
    });

    mongoose.connection.on('error', (err) => {
      console.error('❌ Mongoose连接错误:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('🔌 Mongoose连接已断开');
    });

    // 优雅关闭数据库连接
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('👋 数据库连接已关闭');
      process.exit(0);
    });

  } catch (error) {
    console.error('❌ 数据库连接失败:', error.message);
    process.exit(1);
  }
};

export default connectDB;
