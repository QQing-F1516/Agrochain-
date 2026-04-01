import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

// 默认JWT密钥（开发环境使用）
const DEFAULT_JWT_SECRET = 'agrochain_jwt_secret_key_2024_very_secure_token_for_development';
const DEFAULT_JWT_EXPIRES_IN = '7d';

/**
 * 生成JWT令牌
 * @param {String|Object} payload - 载荷数据（用户ID或对象）
 * @param {String} expiresIn - 过期时间
 * @returns {String} JWT令牌
 */
export const generateToken = (payload, expiresIn = DEFAULT_JWT_EXPIRES_IN) => {
  try {
    // 处理不同类型的payload
    let tokenPayload;
    
    if (typeof payload === 'string') {
      // 字符串直接作为userId
      tokenPayload = { userId: payload };
    } else if (payload && payload.userId) {
      // 如果payload已经包含userId（从authController传来的格式）
      tokenPayload = { userId: payload.userId.toString() };
    } else if (payload && payload._id) {
      // 如果是用户对象或包含_id的对象，提取_id并转换为字符串
      tokenPayload = { userId: payload._id.toString() };
    } else if (payload && payload.toString) {
      // 如果是ObjectId，转换为字符串
      tokenPayload = { userId: payload.toString() };
    } else {
      // 其他情况直接使用
      tokenPayload = payload;
    }
    
    const secret = process.env.JWT_SECRET || DEFAULT_JWT_SECRET;
    const expires = process.env.JWT_EXPIRES_IN || expiresIn;
    
    console.log('🔑 生成Token参数:', {
      originalPayload: payload,
      processedPayload: tokenPayload,
      expiresIn: expires,
      secretExists: !!secret
    });
    
    return jwt.sign(tokenPayload, secret, {
      expiresIn: expires,
      issuer: 'agrochain-platform',
      audience: 'agrochain-users'
    });
  } catch (error) {
    console.error('JWT生成错误:', error);
    throw new Error('令牌生成失败: ' + error.message);
  }
};

/**
 * 验证JWT令牌
 * @param {String} token - JWT令牌
 * @returns {Object} 解码后的载荷
 */
export const verifyToken = (token) => {
  try {
    const secret = process.env.JWT_SECRET || DEFAULT_JWT_SECRET;
    return jwt.verify(token, secret, {
      issuer: 'agrochain-platform',
      audience: 'agrochain-users'
    });
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw new Error('令牌已过期');
    } else if (error.name === 'JsonWebTokenError') {
      throw new Error('无效的令牌');
    } else {
      throw new Error('令牌验证失败');
    }
  }
};

/**
 * 从请求头中提取令牌
 * @param {Object} req - Express请求对象
 * @returns {String|null} JWT令牌或null
 */
export const extractTokenFromHeader = (req) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return null;
  }
  
  // 支持 "Bearer token" 和 "token" 两种格式
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }
  
  return authHeader;
};

/**
 * 生成刷新令牌
 * @param {Object} payload - 载荷数据
 * @returns {String} 刷新令牌
 */
export const generateRefreshToken = (payload) => {
  return generateToken(payload, '30d'); // 刷新令牌30天有效期
};

/**
 * 解码令牌（不验证签名，用于获取过期令牌的信息）
 * @param {String} token - JWT令牌
 * @returns {Object} 解码后的载荷
 */
export const decodeToken = (token) => {
  try {
    return jwt.decode(token);
  } catch (error) {
    throw new Error('令牌解码失败');
  }
}; 