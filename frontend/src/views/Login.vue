<template>
  <div class="login-container">
    <div class="login-card">
      <!-- 左侧背景区域 -->
      <div class="login-bg">
        <div class="bg-content">
          <h2 class="welcome-title">欢迎回来</h2>
          <p class="welcome-subtitle">登录您的农业链账户，享受区块链溯源购物体验</p>
          <div class="feature-icons">
            <div class="feature-item">
              <i class="ri-shield-check-line"></i>
              <span>安全可信</span>
            </div>
            <div class="feature-item">
              <i class="ri-links-line"></i>
              <span>区块链溯源</span>
            </div>
            <div class="feature-item">
              <i class="ri-leaf-line"></i>
              <span>绿色有机</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧登录表单 -->
      <div class="login-form-section">
        <div class="form-container">
          <!-- Logo和标题 -->
          <div class="login-header">
            <img src="/images/8bd148c84effb7d8b223d0b25785890.png" alt="Agrochain" class="logo">
            <h1 class="login-title">登录账户</h1>
            <p class="login-subtitle">请输入您的账户信息</p>
          </div>

          <!-- 登录表单 -->
          <form @submit.prevent="handleLogin" class="login-form">
            <!-- 用户名/邮箱输入 -->
            <div class="form-group">
              <label for="identifier" class="form-label">用户名/邮箱</label>
              <div class="input-wrapper">
                <i class="ri-user-line input-icon"></i>
                <input
                  type="text"
                  id="identifier"
                  v-model="formData.identifier"
                  class="form-input"
                  placeholder="请输入用户名或邮箱"
                  :class="{ 'error': errors.identifier }"
                  @blur="validateField('identifier')"
                  @input="clearError('identifier')"
                >
              </div>
              <span v-if="errors.identifier" class="error-message">{{ errors.identifier }}</span>
            </div>

            <!-- 密码输入 -->
            <div class="form-group">
              <label for="password" class="form-label">密码</label>
              <div class="input-wrapper">
                <i class="ri-lock-line input-icon"></i>
                <input
                  :type="showPassword ? 'text' : 'password'"
                  id="password"
                  v-model="formData.password"
                  class="form-input"
                  placeholder="请输入密码"
                  :class="{ 'error': errors.password }"
                  @blur="validateField('password')"
                  @input="clearError('password')"
                >
                <button
                  type="button"
                  class="password-toggle"
                  @click="showPassword = !showPassword"
                >
                  <i :class="showPassword ? 'ri-eye-off-line' : 'ri-eye-line'"></i>
                </button>
              </div>
              <span v-if="errors.password" class="error-message">{{ errors.password }}</span>
            </div>

            <!-- 记住我和忘记密码 -->
            <div class="form-options">
              <label class="checkbox-wrapper">
                <input type="checkbox" v-model="rememberMe">
                <span class="checkmark"></span>
                记住我
              </label>
              <a href="#" class="forgot-password">忘记密码？</a>
            </div>

            <!-- 全局错误提示 -->
            <div v-if="loginError" class="alert alert-error">
              <i class="ri-error-warning-line"></i>
              {{ loginError }}
            </div>

            <!-- 登录按钮 -->
            <button
              type="submit"
              class="login-btn"
              :disabled="isLoading"
            >
              <span v-if="isLoading">
                <i class="ri-loader-4-line spinner"></i>
                登录中...
              </span>
              <span v-else>
                <i class="ri-login-circle-line"></i>
                登录
              </span>
            </button>

            <!-- 注册链接 -->
            <div class="register-link">
              还没有账户？
              <router-link to="/register" class="link">立即注册</router-link>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import axios from 'axios'

export default {
  name: 'Login',
  setup() {
    const router = useRouter()
    const route = useRoute()
    
    // 表单数据
    const formData = reactive({
      identifier: '',
      password: ''
    })
    
    // 表单状态
    const showPassword = ref(false)
    const rememberMe = ref(false)
    const isLoading = ref(false)
    const loginError = ref('')
    
    // 表单验证错误
    const errors = reactive({
      identifier: '',
      password: ''
    })
    
    // API配置
    const API_BASE = 'http://localhost:3001/api'
    
    // 验证单个字段
    const validateField = (field) => {
      switch (field) {
        case 'identifier':
          if (!formData.identifier.trim()) {
            errors.identifier = '请输入用户名或邮箱'
          } else {
            errors.identifier = ''
          }
          break
        case 'password':
          if (!formData.password) {
            errors.password = '请输入密码'
          } else if (formData.password.length < 6) {
            errors.password = '密码至少6个字符'
          } else {
            errors.password = ''
          }
          break
      }
    }
    
    // 清除错误
    const clearError = (field) => {
      errors[field] = ''
      if (loginError.value) {
        loginError.value = ''
      }
    }
    
    // 验证整个表单
    const validateForm = () => {
      validateField('identifier')
      validateField('password')
      return !errors.identifier && !errors.password
    }
    
    // 处理登录
    const handleLogin = async () => {
      if (!validateForm()) {
        return
      }
      
      try {
        isLoading.value = true
        loginError.value = ''
        
        console.log('🔄 开始登录...', formData)
        
        const response = await axios.post(`${API_BASE}/auth/login`, {
          identifier: formData.identifier.trim(),
          password: formData.password
        })
        
        console.log('✅ 登录响应:', response.data)
        
        if (response.data.success) {
          const { user, token } = response.data.data
          
          // 保存用户信息和token到localStorage
          localStorage.setItem('userToken', token)
          localStorage.setItem('userInfo', JSON.stringify(user))
          
          // 触发自定义事件通知其他组件
          window.dispatchEvent(new Event('loginStatusChanged'))
          
          console.log('✅ 登录成功，保存用户信息:', user)
          
          // 显示成功提示
          alert(`欢迎回来，${user.username}！`)
          
          // 跳转到用户原本想访问的页面，或首页
          const redirectPath = route.query.redirect || '/'
          console.log('🔄 登录成功，跳转到:', redirectPath)
          router.push(redirectPath)
        } else {
          throw new Error(response.data.message || '登录失败')
        }
        
      } catch (error) {
        console.error('❌ 登录失败:', error)
        
        if (error.response?.status === 401) {
          loginError.value = '用户名/邮箱或密码错误'
        } else if (error.response?.status === 400) {
          loginError.value = error.response.data.message || '请求参数错误'
        } else if (error.response?.data?.message) {
          loginError.value = error.response.data.message
        } else {
          loginError.value = '登录失败，请稍后重试'
        }
      } finally {
        isLoading.value = false
      }
    }
    
    return {
      formData,
      showPassword,
      rememberMe,
      isLoading,
      loginError,
      errors,
      handleLogin,
      validateField,
      clearError
    }
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.login-card {
  display: flex;
  width: 100%;
  max-width: 1000px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  min-height: 600px;
}

/* 左侧背景区域 */
.login-bg {
  flex: 1;
  background: linear-gradient(135deg, #4ade80 0%, #22c55e 100%);
  padding: 60px 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  position: relative;
}

.login-bg::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('/src/assets/images/pattern.svg') no-repeat center center;
  background-size: cover;
  opacity: 0.1;
}

.bg-content {
  text-align: center;
  z-index: 1;
  position: relative;
}

.welcome-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.welcome-subtitle {
  font-size: 1.1rem;
  margin-bottom: 3rem;
  opacity: 0.9;
  line-height: 1.6;
}

.feature-icons {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
}

.feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.feature-item i {
  font-size: 2rem;
  background: rgba(255, 255, 255, 0.2);
  padding: 1rem;
  border-radius: 50%;
  backdrop-filter: blur(10px);
}

.feature-item span {
  font-size: 0.9rem;
  font-weight: 500;
}

/* 右侧表单区域 */
.login-form-section {
  flex: 1;
  padding: 60px 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.form-container {
  width: 100%;
  max-width: 400px;
}

.login-header {
  text-align: center;
  margin-bottom: 2rem;
}

.logo {
  width: 60px;
  height: 60px;
  margin-bottom: 1rem;
  border-radius: 12px;
  object-fit: cover;
}

.login-title {
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.login-subtitle {
  color: #6b7280;
  font-size: 1rem;
}

/* 表单样式 */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-weight: 600;
  color: #374151;
  font-size: 0.9rem;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 1rem;
  color: #9ca3af;
  font-size: 1.1rem;
  z-index: 1;
}

.form-input {
  width: 100%;
  padding: 1rem 1rem 1rem 3rem;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #f9fafb;
}

.form-input:focus {
  outline: none;
  border-color: #22c55e;
  background: white;
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
}

.form-input.error {
  border-color: #ef4444;
  background: #fef2f2;
}

.password-toggle {
  position: absolute;
  right: 1rem;
  background: none;
  border: none;
  color: #9ca3af;
  cursor: pointer;
  font-size: 1.1rem;
  transition: color 0.2s ease;
}

.password-toggle:hover {
  color: #22c55e;
}

.error-message {
  color: #ef4444;
  font-size: 0.85rem;
  margin-top: 0.25rem;
}

/* 表单选项 */
.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0.5rem 0;
}

.checkbox-wrapper {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 0.9rem;
  color: #6b7280;
}

.checkbox-wrapper input {
  width: 1.2rem;
  height: 1.2rem;
  accent-color: #22c55e;
}

.forgot-password {
  color: #22c55e;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: color 0.2s ease;
}

.forgot-password:hover {
  color: #16a34a;
  text-decoration: underline;
}

/* 警告提示 */
.alert {
  padding: 1rem;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
}

.alert-error {
  background: #fef2f2;
  color: #dc2626;
  border: 1px solid #fecaca;
}

/* 登录按钮 */
.login-btn {
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.login-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(34, 197, 94, 0.3);
}

.login-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* 注册链接 */
.register-link {
  text-align: center;
  color: #6b7280;
  font-size: 0.9rem;
}

.link {
  color: #22c55e;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s ease;
}

.link:hover {
  color: #16a34a;
  text-decoration: underline;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .login-card {
    flex-direction: column;
    margin: 10px;
  }
  
  .login-bg {
    padding: 40px 20px;
  }
  
  .welcome-title {
    font-size: 2rem;
  }
  
  .feature-icons {
    gap: 1rem;
  }
  
  .login-form-section {
    padding: 40px 20px;
  }
  
  .form-container {
    max-width: 100%;
  }
}
</style> 