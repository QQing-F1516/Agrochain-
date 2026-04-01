import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Products from '@/views/Products.vue'
import ProductDetail from '@/views/ProductDetail.vue'
import Cart from '@/views/Cart.vue'
import Checkout from '@/views/Checkout.vue'
import User from '@/views/User.vue'
import Wallet from '@/views/Wallet.vue'
import BlockchainTrace from '@/views/BlockchainTrace.vue'
import About from '@/views/About.vue'
import PaymentSuccess from '@/views/PaymentSuccess.vue'
import Login from '@/views/Login.vue'
import { isAuthenticated } from '@/utils/auth'

const routes = [
  { 
    path: '/', 
    name: 'Home', 
    component: Home,
    meta: { requiresAuth: true }
  },
  { 
    path: '/products', 
    name: 'Products', 
    component: Products,
    meta: { requiresAuth: true }
  },
  { 
    path: '/product/:id', 
    name: 'ProductDetail', 
    component: ProductDetail,
    meta: { requiresAuth: true }
  },
  { 
    path: '/cart', 
    name: 'Cart', 
    component: Cart,
    meta: { requiresAuth: true }
  },
  { 
    path: '/checkout', 
    name: 'Checkout', 
    component: Checkout,
    meta: { requiresAuth: true }
  },
  { 
    path: '/user', 
    name: 'User', 
    component: User,
    meta: { requiresAuth: true }
  },
  { 
    path: '/wallet', 
    name: 'Wallet', 
    component: Wallet,
    meta: { requiresAuth: true }
  },
  { 
    path: '/blockchain-trace', 
    name: 'BlockchainTrace', 
    component: BlockchainTrace,
    meta: { requiresAuth: true }
  },
  { 
    path: '/about', 
    name: 'About', 
    component: About,
    meta: { requiresAuth: false } // About页面不需要登录
  },
  { 
    path: '/payment-success', 
    name: 'PaymentSuccess', 
    component: PaymentSuccess,
    meta: { requiresAuth: true }
  },
  { 
    path: '/login', 
    name: 'Login', 
    component: Login,
    meta: { requiresAuth: false } // 登录页面不需要登录
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 全局路由守卫
router.beforeEach((to, from, next) => {
  console.log('🔍 路由守卫检查:', { 
    to: to.path, 
    requiresAuth: to.meta.requiresAuth,
    isAuthenticated: isAuthenticated()
  })
  
  // 检查路由是否需要登录
  if (to.meta.requiresAuth !== false) { // 默认需要登录
    if (!isAuthenticated()) {
      console.log('❌ 未登录，重定向到登录页面')
      // 保存用户想要访问的页面，登录后可以跳转回去
      const redirectPath = to.path !== '/' ? to.fullPath : null
      next({
        name: 'Login',
        query: redirectPath ? { redirect: redirectPath } : {}
      })
      return
    }
  }
  
  // 如果是登录页面且用户已登录，重定向到首页或指定页面
  if (to.name === 'Login' && isAuthenticated()) {
    console.log('✅ 已登录，从登录页面重定向')
    const redirectPath = to.query.redirect || '/'
    next(redirectPath)
    return
  }
  
  // 允许访问
  next()
})

export default router