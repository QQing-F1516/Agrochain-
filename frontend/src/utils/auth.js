/**
 * 认证相关工具函数
 */

// 检查用户是否已登录
export function isAuthenticated() {
  const token = localStorage.getItem('userToken')
  const userInfo = localStorage.getItem('userInfo')
  
  // 如果没有token或用户信息，则未登录
  if (!token || !userInfo) {
    return false
  }
  
  // 这里可以添加token验证逻辑
  // 比如检查token是否过期
  try {
    JSON.parse(userInfo) // 验证userInfo是否为有效JSON
    return true
  } catch (error) {
    console.error('用户信息格式错误:', error)
    return false
  }
}

// 获取当前用户信息
export function getCurrentUser() {
  try {
    const userInfo = localStorage.getItem('userInfo')
    return userInfo ? JSON.parse(userInfo) : null
  } catch (error) {
    console.error('获取用户信息失败:', error)
    return null
  }
}

// 获取用户token
export function getToken() {
  return localStorage.getItem('userToken')
}

// 清除登录信息
export function clearAuth() {
  localStorage.removeItem('userToken')
  localStorage.removeItem('userInfo')
  // 触发登录状态改变事件
  window.dispatchEvent(new Event('loginStatusChanged'))
}

// 保存登录信息
export function saveAuth(token, userInfo) {
  localStorage.setItem('userToken', token)
  localStorage.setItem('userInfo', JSON.stringify(userInfo))
  // 触发登录状态改变事件
  window.dispatchEvent(new Event('loginStatusChanged'))
} 