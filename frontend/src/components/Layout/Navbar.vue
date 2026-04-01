<template>
  <!-- 导航栏 -->
  <nav class="navbar">
    <div
      class="container navbar-container"
      style="display: flex; justify-content: space-between; align-items: center"
    >
      <!-- Logo区域 -->
      <div style="display: flex; align-items: center">
        <img
          src="@/assets/images/8bd148c84effb7d8b223d0b25785890.png"
          class="w-122"
          style="height: 46px; object-fit: cover; margin-right: 5px"
          alt="syxy"
        />
        <router-link to="/" class="navbar-logo">Agrochain农业链</router-link>
      </div>

      <!-- 导航链接 -->
      <div class="navbar-links">
        <router-link to="/" class="navbar-link">首页</router-link>
        <router-link to="/products" class="navbar-link">产品展示</router-link>
        <router-link to="/blockchain-trace" class="navbar-link"
          >溯源系统</router-link
        >
        <router-link to="/about" class="navbar-link">关于我们</router-link>
      </div>

      <!-- 操作按钮 -->
      <div class="navbar-actions">
        <router-link to="/cart" class="navbar-link1">
          <i class="ri-shopping-cart-2-line"></i> 购物车
          <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
        </router-link>
        <router-link to="/wallet" class="navbar-link">
          <i class="ri-wallet-3-line"></i> 我的钱包
        </router-link>
        <router-link v-if="isLoggedIn" to="/user" class="navbar-link">
          <i class="ri-user-3-line"></i> 个人中心
        </router-link>
        <button v-if="isLoggedIn" @click="handleLogout" class="navbar-link logout-btn">
          <i class="ri-logout-circle-line"></i> 退出登录
        </button>
        <router-link v-if="!isLoggedIn" to="/login" class="navbar-link login-btn">
          <i class="ri-login-circle-line"></i> 登录
        </router-link>
      </div>

      <!-- 移动端菜单按钮 -->
      <div class="mobile-menu-toggle" @click="toggleMobileMenu">
        <i class="ri-menu-line" v-if="!mobileMenuOpen"></i>
        <i class="ri-close-line" v-else></i>
      </div>
    </div>

    <!-- 移动端菜单 -->
    <div class="mobile-menu" :class="{ 'mobile-menu-open': mobileMenuOpen }">
      <div class="mobile-nav-links">
        <router-link to="/" class="mobile-nav-link" @click="closeMobileMenu"
          >首页</router-link
        >
        <router-link
          to="/products"
          class="mobile-nav-link"
          @click="closeMobileMenu"
          >产品展示</router-link
        >
        <router-link
          to="/blockchain-trace"
          class="mobile-nav-link"
          @click="closeMobileMenu"
          >溯源系统</router-link
        >
        <router-link
          to="/about"
          class="mobile-nav-link"
          @click="closeMobileMenu"
          >关于我们</router-link
        >
      </div>

      <div class="mobile-nav-actions">
        <router-link
          to="/cart"
          class="mobile-nav-action"
          @click="closeMobileMenu"
        >
          <i class="ri-shopping-cart-2-line"></i> 购物车
          <span v-if="cartCount > 0" class="cart-badge-mobile">{{
            cartCount
          }}</span>
        </router-link>
        <router-link
          to="/wallet"
          class="mobile-nav-action"
          @click="closeMobileMenu"
        >
          <i class="ri-wallet-3-line"></i> 我的钱包
        </router-link>
        <router-link
          v-if="isLoggedIn"
          to="/user"
          class="mobile-nav-action"
          @click="closeMobileMenu"
        >
          <i class="ri-user-3-line"></i> 个人中心
        </router-link>
        <button
          v-if="isLoggedIn"
          @click="handleLogout"
          class="mobile-nav-action logout-btn"
        >
          <i class="ri-logout-circle-line"></i> 退出登录
        </button>
        <router-link
          v-if="!isLoggedIn"
          to="/login"
          class="mobile-nav-action login-btn"
          @click="closeMobileMenu"
        >
          <i class="ri-login-circle-line"></i> 登录
        </router-link>
      </div>
    </div>
  </nav>
</template>
  
  <script>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useCartStore } from "@/stores/cart";

export default {
  name: "Navbar",
  setup() {
    const router = useRouter();
    const cartStore = useCartStore();
    const mobileMenuOpen = ref(false);

    // 购物车数量
    const cartCount = computed(() => cartStore.itemCount);

    // 检查登录状态 - 使用响应式数据
    const isLoggedIn = ref(localStorage.getItem('userToken') !== null);
    
    // 监听storage变化
    const checkLoginStatus = () => {
      isLoggedIn.value = localStorage.getItem('userToken') !== null;
    };
    
    // 监听localStorage变化
    window.addEventListener('storage', checkLoginStatus);
    
    // 监听自定义登录状态变化事件
    window.addEventListener('loginStatusChanged', checkLoginStatus);
    
    // 页面可见性变化时也检查一次
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        checkLoginStatus();
      }
    });

    // 切换移动端菜单
    function toggleMobileMenu() {
      mobileMenuOpen.value = !mobileMenuOpen.value;
    }

    // 关闭移动端菜单
    function closeMobileMenu() {
      mobileMenuOpen.value = false;
    }

    // 处理登出
    function handleLogout() {
      localStorage.removeItem('userToken');
      localStorage.removeItem('userInfo');
      
      // 触发登录状态变化事件
      window.dispatchEvent(new Event('loginStatusChanged'));
      
      alert('已成功退出登录');
      router.push('/');
      closeMobileMenu();
    }

    return {
      cartCount,
      mobileMenuOpen,
      isLoggedIn,
      toggleMobileMenu,
      closeMobileMenu,
      handleLogout,
    };
  },
};
</script>
  
  <style scoped>
/* 购物车角标 */
.cart-badge {
  background-color: var(--danger);
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 12px;
  margin-left: 5px;
  min-width: 18px;
  text-align: center;
  position: absolute;
  top: -8px;
  right: -8px;
}

.navbar-link1 {
  position: relative;
}

/* 移动端菜单切换按钮 */
.mobile-menu-toggle {
  display: none;
  cursor: pointer;
  font-size: 24px;
  color: var(--text-color);
}

/* 移动端菜单 */
.mobile-menu {
  display: none;
  flex-direction: column;
  background-color: var(--white);
  border-top: 1px solid var(--gray-light);
  padding: 20px;
}

.mobile-menu-open {
  display: flex;
}

.mobile-nav-links {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--gray-light);
}

.mobile-nav-link {
  color: var(--text-color);
  text-decoration: none;
  font-weight: 500;
  padding: 10px 0;
  transition: color 0.3s ease;
}

.mobile-nav-link:hover,
.mobile-nav-link.router-link-active {
  color: var(--primary-color);
}

.mobile-nav-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mobile-nav-action {
  color: var(--text-color);
  text-decoration: none;
  font-weight: 500;
  padding: 10px 0;
  transition: color 0.3s ease;
  position: relative;
}

.mobile-nav-action:hover {
  color: var(--primary-color);
}

.cart-badge-mobile {
  background-color: var(--danger);
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 12px;
  margin-left: 5px;
  min-width: 18px;
  text-align: center;
}

/* 登录登出按钮样式 */
.login-btn {
  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
  color: white !important;
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.login-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.3);
  color: white !important;
}

.logout-btn {
  background: none;
  border: 1px solid #ef4444;
  color: #ef4444;
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
}

.logout-btn:hover {
  background: #ef4444;
  color: white;
}

/* 移动端登录登出按钮 */
.mobile-nav-action.login-btn,
.mobile-nav-action.logout-btn {
  text-align: center;
  border-radius: 8px;
  margin-top: 10px;
}

.mobile-nav-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mobile-nav-action {
  color: var(--text-color);
  text-decoration: none;
  font-weight: 500;
  padding: 10px 0;
  transition: color 0.3s ease;
  position: relative;
}

.mobile-nav-action:hover,
.mobile-nav-action.router-link-active {
  color: var(--primary-color);
}

.cart-badge-mobile {
  background-color: var(--danger);
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 12px;
  margin-left: 10px;
  min-width: 18px;
  text-align: center;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .navbar-links,
  .navbar-actions {
    display: none;
  }

  .mobile-menu-toggle {
    display: block;
  }

  .navbar-container {
    position: relative;
  }
}

/* Vue Router 活跃链接样式增强 */
.router-link-active.navbar-link,
.router-link-active.navbar-link1 {
  color: var(--primary-color);
  font-weight: 600;
}
</style>