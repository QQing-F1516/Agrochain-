<template>
  <div class="cart">
    <!-- 购物车内容 -->
    <div class="container mt-4 mb-5">
      <h1 class="fw-bold mb-4">我的购物车 ({{ cartStore.items.length }})</h1>
      
      <div class="row">
        <!-- 购物车商品列表 -->
        <div class="col-lg-8">
          <div class="card mb-4">
            <div class="card-body p-4">
              <!-- 购物车为空提示 -->
              <div v-if="cartStore.items.length === 0" class="text-center py-5">
                <i class="ri-shopping-cart-2-line" style="font-size: 80px; color: var(--gray-light);"></i>
                <h3 class="mt-3">购物车还是空的</h3>
                <p class="text-muted">快去选购三亚特产农产品吧！</p>
                <router-link to="/products" class="btn btn-primary mt-3">去选购</router-link>
              </div>
              
              <!-- 购物车商品 -->
              <div v-else class="cart-items">
                <!-- 商品数量统计和操作栏 -->
                <div class="d-flex justify-content-between align-items-center mb-4 p-3 bg-light rounded">
                  <div class="d-flex align-items-center">
                    <span class="me-3">共 {{ cartStore.items.length }} 件商品</span>
                    <span class="text-muted">|</span>
                    <span class="ms-3">显示第 {{ getDisplayRange }} 项</span>
                  </div>
                </div>

                <!-- 分页显示的商品列表 -->
                <div v-for="item in paginatedItems" :key="item.id" class="card mb-3 border">
                  <div class="row g-0">
                    <div class="col-md-2">
                      <img :src="item.image" class="img-fluid rounded-start" :alt="item.name" 
                           style="height: 120px; width: 100%; object-fit: cover;">
                    </div>
                    <div class="col-md-10">
                      <div class="card-body py-3">
                        <div class="row align-items-center">
                          <div class="col-md-5">
                            <h6 class="card-title mb-1">{{ item.name }}</h6>
                            <span class="blockchain-badge small">
                              <i class="ri-link-m"></i> 区块链认证
                            </span>
                            <p class="card-text mb-0">
                              <small class="text-muted">规格：{{ item.selectedSpec || '1.6' }}斤</small>
                            </p>
                          </div>
                          <div class="col-md-2">
                            <div class="input-group input-group-sm">
                              <button class="btn btn-outline-secondary" type="button" 
                                      @click="decreaseQuantity(item.id)">-</button>
                              <input type="text" class="form-control text-center" 
                                     :value="item.quantity" readonly>
                              <button class="btn btn-outline-secondary" type="button" 
                                      @click="increaseQuantity(item.id)">+</button>
                            </div>
                          </div>
                          <div class="col-md-2 text-center">
                            <div class="text-muted small">单价：¥{{ item.price.toFixed(2) }}</div>
                            <span class="fw-bold text-primary">¥{{ (item.price * item.quantity).toFixed(2) }}</span>
                          </div>
                          <div class="col-md-2 text-end">
                            <button class="btn btn-sm btn-outline-danger" @click="removeItem(item.id)">
                              <i class="ri-delete-bin-line"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-secondary ms-1" @click="toggleFavorite(item.id)">
                              <i class="ri-heart-line"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- 分页控件 -->
                <div v-if="totalPages > 1" class="d-flex justify-content-center mt-4">
                  <nav aria-label="购物车分页">
                    <ul class="pagination">
                      <li class="page-item" :class="{ disabled: currentPage === 1 }">
                        <button class="page-link" @click="currentPage = 1" :disabled="currentPage === 1">
                          <i class="ri-skip-back-line"></i>
                        </button>
                      </li>
                      <li class="page-item" :class="{ disabled: currentPage === 1 }">
                        <button class="page-link" @click="currentPage--" :disabled="currentPage === 1">
                          <i class="ri-arrow-left-s-line"></i>
                        </button>
                      </li>
                      
                      <li v-for="page in visiblePages" :key="page" class="page-item" 
                          :class="{ active: page === currentPage }">
                        <button class="page-link" @click="currentPage = page">{{ page }}</button>
                      </li>
                      
                      <li class="page-item" :class="{ disabled: currentPage === totalPages }">
                        <button class="page-link" @click="currentPage++" :disabled="currentPage === totalPages">
                          <i class="ri-arrow-right-s-line"></i>
                        </button>
                      </li>
                      <li class="page-item" :class="{ disabled: currentPage === totalPages }">
                        <button class="page-link" @click="currentPage = totalPages" :disabled="currentPage === totalPages">
                          <i class="ri-skip-forward-line"></i>
                        </button>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
              
              <!-- 购物车操作 -->
              <div v-if="cartStore.items.length > 0" class="row mt-4 pt-3 border-top">
                <div class="col-12 d-flex justify-content-between">
                  <div>
                    <router-link to="/products" class="btn btn-outline-primary">
                      <i class="ri-arrow-left-line me-2"></i>继续购物
                    </router-link>
                  </div>
                  <div>
                    <button class="btn btn-outline-warning me-2" @click="selectAllItems">
                      <i class="ri-checkbox-multiple-line me-2"></i>全选商品
                    </button>
                    <button class="btn btn-outline-danger me-2" @click="clearCart">
                      <i class="ri-delete-bin-line me-2"></i>清空购物车
                    </button>
                    <button class="btn btn-outline-primary" @click="refreshCart">
                      <i class="ri-refresh-line me-2"></i>刷新购物车
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 猜你喜欢 -->
          <div class="card">
            <div class="card-body p-4">
              <h3 class="fw-bold mb-4">猜你喜欢</h3>
              <div v-if="recommendedProducts.length === 0" class="text-center py-3">
                <p class="text-muted">暂无推荐商品</p>
              </div>
              <div v-else class="row">
                <div v-for="product in recommendedProducts" :key="product.id" class="col-md-4 mb-3">
                  <div class="card h-100">
                    <img :src="product.image" class="card-img-top" :alt="product.name" 
                         style="height: 200px; object-fit: cover;">
                    <div class="card-body">
                      <h5 class="card-title">{{ product.name }}</h5>
                      <p class="card-text text-muted small">{{ product.description }}</p>
                      <p class="card-text text-primary fw-bold">¥{{ product.price.toFixed(2) }}</p>
                      <div class="d-grid gap-2">
                        <button class="btn btn-sm btn-primary" @click="addRecommendedToCart(product)">
                          <i class="ri-shopping-cart-add-line me-1"></i> 加入购物车
                        </button>
                        <button class="btn btn-sm btn-outline-primary" @click="viewProductDetail(product.id)">
                          <i class="ri-eye-line me-1"></i> 查看详情
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 购物车结算 -->
        <div class="col-lg-4">
          <div class="card mb-4">
            <div class="card-body p-4">
              <h3 class="fw-bold mb-4">订单摘要</h3>
              
              <div class="d-flex justify-content-between mb-3">
                <span>商品小计</span>
                <span class="fw-bold">¥{{ cartStore.totalPrice.toFixed(2) }}</span>
              </div>
              
              <div class="d-flex justify-content-between mb-3">
                <span>运费</span>
                <span class="fw-bold">¥0.00</span>
              </div>
              
              <div class="d-flex justify-content-between mb-3">
                <span>区块链交易费</span>
                <span class="fw-bold text-primary">¥0.00</span>
              </div>
              
              <hr>
              
              <div class="d-flex justify-content-between mb-4">
                <span class="fw-bold">订单总计</span>
                <span class="fw-bold text-primary fs-4">¥{{ cartStore.totalPrice.toFixed(2) }}</span>
              </div>
              
              <div class="mb-4">
                <div class="form-check mb-2">
                  <input class="form-check-input" type="radio" name="paymentOption" id="zlToken" 
                         value="zlToken" v-model="selectedPayment">
                  <label class="form-check-label d-flex align-items-center daibi" for="zlToken">
                    LT代币支付
                  </label>
                </div>
                <div class="form-check mb-2">
                  <input class="form-check-input" type="radio" name="paymentOption" id="eth" 
                         value="eth" v-model="selectedPayment">
                  <label class="form-check-label d-flex align-items-center daibi" for="eth">
                    ETH支付
                  </label>
                </div>
                <div class="form-check">
                  <input class="form-check-input" type="radio" name="paymentOption" id="alipay" 
                         value="alipay" v-model="selectedPayment">
                  <label class="form-check-label d-flex align-items-center" for="alipay">
                    支付宝支付
                  </label>
                </div>
              </div>
              
              <div class="mb-4">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="agreeTerms" v-model="agreeTerms">
                  <label class="form-check-label small" for="agreeTerms">
                    我已阅读并同意<a href="#" class="text-decoration-none">《服务条款》</a>和<a href="#" class="text-decoration-none">《隐私政策》</a>
                  </label>
                </div>
              </div>
              
              <div class="d-grid gap-2">
                <router-link to="/checkout" class="btn btn-primary btn-lg" 
                           :class="{ disabled: cartStore.items.length === 0 || !agreeTerms }">
                  <i class="ri-secure-payment-line me-2"></i> 结算
                </router-link>
                <button class="btn btn-outline-primary" @click="showCouponModal">
                  <i class="ri-coupon-2-line me-2"></i> 使用优惠券
                </button>
              </div>
            </div>
          </div>
          
          <!-- 支付安全说明 -->
          <div class="card mb-4">
            <div class="card-body p-4">
              <h5 class="fw-bold mb-3">安全支付保障</h5>
              <div class="d-flex align-items-center mb-3">
                <div class="bg-light p-2 rounded-circle me-3">
                  <i class="ri-shield-check-line text-primary" style="font-size: 24px;"></i>
                </div>
                <div>
                  <h6 class="m-0">区块链支付</h6>
                  <p class="small text-muted m-0">安全透明的支付过程</p>
                </div>
              </div>
              <div class="d-flex align-items-center mb-3">
                <div class="bg-light p-2 rounded-circle me-3">
                  <i class="ri-lock-line text-primary" style="font-size: 24px;"></i>
                </div>
                <div>
                  <h6 class="m-0">支付保障</h6>
                  <p class="small text-muted m-0">多重加密保护您的交易安全</p>
                </div>
              </div>
              <div class="d-flex align-items-center">
                <div class="bg-light p-2 rounded-circle me-3">
                  <i class="ri-file-shield-2-line text-primary" style="font-size: 24px;"></i>
                </div>
                <div>
                  <h6 class="m-0">7天无理由退款</h6>
                  <p class="small text-muted m-0">质量问题支持退换货</p>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 客服联系 -->
          <div class="card">
            <div class="card-body p-4">
              <h5 class="fw-bold mb-3">需要帮助？</h5>
              <p class="small">如果您对订单有任何疑问，请联系我们的客户服务</p>
              <div class="d-flex align-items-center">
                <button class="btn btn-outline-primary me-2" @click="openOnlineService">
                  <i class="ri-customer-service-2-line me-1"></i> 在线客服
                </button>
                <a href="tel:4001234567" class="btn btn-outline-primary">
                  <i class="ri-phone-line me-1"></i> 400-123-4567
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'

export default {
  name: 'Cart',
  setup() {
    const cartStore = useCartStore()
    const router = useRouter()
    
    // 推荐商品数据
    const recommendedProducts = ref([])
    
    // 分页相关响应式数据
    const currentPage = ref(1)
    const itemsPerPage = 4 // 固定为4，不再是响应式
    const selectedPayment = ref('zlToken')
    const agreeTerms = ref(true)
    
    // 计算属性
    const totalPages = computed(() => {
      return Math.ceil(cartStore.items.length / itemsPerPage)
    })
    
    const paginatedItems = computed(() => {
      const start = (currentPage.value - 1) * itemsPerPage
      const end = start + itemsPerPage
      return cartStore.items.slice(start, end)
    })
    
    const getDisplayRange = computed(() => {
      if (cartStore.items.length === 0) return '0'
      
      const start = (currentPage.value - 1) * itemsPerPage + 1
      const end = Math.min(currentPage.value * itemsPerPage, cartStore.items.length)
      
      if (start === end) {
        return `${start}`
      } else {
        return `${start} - ${end}`
      }
    })
    
    const visiblePages = computed(() => {
      const total = totalPages.value
      const current = currentPage.value
      const pages = []
      
      if (total <= 7) {
        for (let i = 1; i <= total; i++) {
          pages.push(i)
        }
      } else {
        const start = Math.max(1, current - 2)
        const end = Math.min(total, current + 2)
        
        for (let i = start; i <= end; i++) {
          pages.push(i)
        }
        
        if (start > 1) {
          if (start > 2) pages.unshift('...')
          pages.unshift(1)
        }
        if (end < total) {
          if (end < total - 1) pages.push('...')
          pages.push(total)
        }
      }
      
      return pages
    })
    
    // 增加商品数量
    const increaseQuantity = (productId) => {
      const item = cartStore.items.find(item => item.id === productId)
      if (item) {
        cartStore.updateQuantity(productId, item.quantity + 1)
      }
    }
    
    // 减少商品数量
    const decreaseQuantity = (productId) => {
      const item = cartStore.items.find(item => item.id === productId)
      if (item && item.quantity > 1) {
        cartStore.updateQuantity(productId, item.quantity - 1)
      }
    }
    
    // 移除商品
    const removeItem = (productId) => {
      cartStore.removeItem(productId)
    }
    
    // 清空购物车
    const clearCart = () => {
      if (confirm('确定要清空购物车吗？')) {
        cartStore.clearCart()
      }
    }
    
    // 刷新购物车
    const refreshCart = () => {
      // 重新加载页面或刷新数据
      window.location.reload()
    }
    
    // 获取推荐商品
    const fetchRecommendedProducts = async () => {
      try {
        // 获取购物车中的商品ID，用于排除
        const cartProductIds = cartStore.items.map(item => item.id).join(',')
        
        const response = await fetch(`http://localhost:3001/api/products/recommendations?limit=3&exclude=${cartProductIds}`)
        const data = await response.json()
        
        if (data.success) {
          recommendedProducts.value = data.data.products
        }
      } catch (error) {
        console.error('获取推荐商品失败:', error)
      }
    }

    // 添加推荐商品到购物车
    const addRecommendedToCart = (product) => {
      cartStore.addItem(product, 1)
      alert(`已将 ${product.name} 添加到购物车！`)
      // 重新获取推荐商品（排除新添加的商品）
      fetchRecommendedProducts()
    }

    // 查看商品详情
    const viewProductDetail = (productId) => {
      router.push(`/product/${productId}`)
    }

    // 保留原方法以向后兼容
    const addRecommendedProduct = (name, price, image) => {
      const product = {
        id: Date.now(), // 临时ID
        name: name,
        price: price,
        image: image
      }
      cartStore.addItem(product, 1)
      alert(`已将 ${name} 添加到购物车！`)
    }
    
    // 显示优惠券弹窗
    const showCouponModal = () => {
      alert('优惠券功能即将上线，敬请期待！')
    }
    
    // 打开在线客服
    const openOnlineService = () => {
      alert('在线客服功能即将上线，请拨打客服电话：400-123-4567')
    }
    
    // 新增方法
    const selectAllItems = () => {
      alert('全选功能已执行（可以在这里实现全选逻辑）')
    }
    
    const toggleFavorite = (productId) => {
      alert(`商品 ${productId} 已添加到收藏夹`)
    }

    // 组件挂载时获取推荐商品
    onMounted(() => {
      fetchRecommendedProducts()
    })
    
    return {
      cartStore,
      recommendedProducts,
      currentPage,
      totalPages,
      paginatedItems,
      getDisplayRange,
      selectedPayment,
      agreeTerms,
      visiblePages,
      increaseQuantity,
      decreaseQuantity,
      removeItem,
      clearCart,
      refreshCart,
      fetchRecommendedProducts,
      addRecommendedToCart,
      viewProductDetail,
      addRecommendedProduct,
      showCouponModal,
      openOnlineService,
      selectAllItems,
      toggleFavorite
    }
  }
}
</script>

<style scoped>
/* 购物车页面样式 */
.cart {
  min-height: 100vh;
}

/* 按钮图标对齐 */
.btn i {
  line-height: 0;
  position: relative;
}

.d-grid .btn i.me-2 {
  position: relative;
}

.btn-outline-primary i.me-2,
.btn-outline-danger i.me-2 {
  top: 1px;
}

/* 卡片样式 */
.card {
  border: 1px solid #e9ecef;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

/* 购物车商品卡片 */
.cart-items .card {
  transition: all 0.2s ease;
  border: 1px solid #e9ecef;
}

.cart-items .card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-color: #dee2e6;
}

/* 数量输入框 */
.input-group-sm .form-control {
  border-left: none;
  border-right: none;
}

/* 支付方式单选按钮 */
.form-check-input:checked {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
}

/* 推荐商品卡片 */
.card h-100 {
  transition: transform 0.2s ease;
}

.card h-100:hover {
  transform: translateY(-4px);
}

/* 禁用状态的结算按钮 */
.btn.disabled {
  opacity: 0.5;
  pointer-events: none;
}

.daibi {
  margin-left: 10px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .row.align-items-center > div {
    margin-bottom: 10px;
  }
  
  .d-flex.justify-content-between {
    flex-direction: column;
    gap: 15px;
  }
  
  .d-flex.justify-content-between > div {
    display: flex;
    justify-content: center;
  }
}

/* 分页样式优化 */
.pagination .page-link {
  color: var(--primary-color);
  border-color: #dee2e6;
  padding: 0.5rem 0.75rem;
}

.pagination .page-item.active .page-link {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
  color: white;
}

.pagination .page-link:hover {
  color: var(--primary-color);
  background-color: #f8f9fa;
  border-color: #dee2e6;
}

.pagination .page-item.disabled .page-link {
  color: #6c757d;
  background-color: #fff;
  border-color: #dee2e6;
}

/* 商品统计栏样式 */
.bg-light.rounded {
  background-color: #f8f9fa !important;
}

/* 响应式优化 */
@media (max-width: 768px) {
  .pagination {
    justify-content: center;
  }
  
  .pagination .page-item {
    margin: 0 2px;
  }
}
</style>