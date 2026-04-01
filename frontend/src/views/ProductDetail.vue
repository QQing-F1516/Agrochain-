<template>
    <div class="product-detail">
    <!-- 加载状态 -->
    <div v-if="loading" class="container mt-5 text-center">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">加载中...</span>
      </div>
      <p class="mt-3">产品信息加载中...</p>
    </div>

    <!-- 产品详情内容 -->
    <div v-else-if="product">
      <!-- 面包屑导航 -->
      <div class="container mt-4">
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb">
            <li class="breadcrumb-item">
              <router-link to="/">首页</router-link>
            </li>
            <li class="breadcrumb-item">
              <router-link to="/products">产品展示</router-link>
            </li>
            <li class="breadcrumb-item active" aria-current="page">{{ product?.name || '产品详情' }}</li>
          </ol>
        </nav>
        
        <div class="row mt-4">
          <!-- 产品图片 -->
          <div class="col-md-6 mb-4">
            <div class="card">
              <div style="position: relative;">
                <span class="blockchain-badge" style="position: absolute; top: 15px; left: 15px; z-index: 100;">
                  <i class="ri-link-m"></i> 区块链认证
                </span>
                <!-- 主图轮播 -->
                <div id="productCarousel" class="carousel slide" data-bs-ride="carousel">
                  <div class="carousel-indicators">
                    <button v-for="(image, index) in product.images" :key="index" type="button"
                      data-bs-target="#productCarousel" :data-bs-slide-to="index" :class="{ active: index === 0 }">
                    </button>
                  </div>
                  <div class="carousel-inner">
                    <div v-for="(image, index) in product.images" :key="index" class="carousel-item"
                      :class="{ active: index === 0 }">
                      <img :src="image" class="d-block w-100 product-main-image" :alt="product.name">
                    </div>
                  </div>
                  <button class="carousel-control-prev" type="button" data-bs-target="#productCarousel"
                    data-bs-slide="prev">
                    <span class="carousel-control-prev-icon"></span>
                    <span class="visually-hidden">前一张</span>
                  </button>
                  <button class="carousel-control-next" type="button" data-bs-target="#productCarousel"
                    data-bs-slide="next">
                    <span class="carousel-control-next-icon"></span>
                    <span class="visually-hidden">后一张</span>
                  </button>
                </div>
              </div>
              
              <!-- 缩略图 -->
              <div class="row g-0 p-2">
                <div v-for="(image, index) in product.images.slice(0, 3)" :key="index" class="col-4 p-1">
                  <img :src="image" class="img-thumbnail thumbnail-image" :alt="`缩略图${index + 1}`"
                    @click="changeMainImage(index)" style="cursor: pointer; height: 80px; object-fit: cover;">
                </div>
              </div>
            </div>
          </div>
          
          <!-- 产品信息 -->
          <div class="col-md-6">
            <h1 class="fw-bold mb-2">{{ product?.name || '产品名称' }}</h1>
            <div class="d-flex align-items-center mb-3">
              <div class="text-warning me-2">
                <i class="ri-star-fill"></i>
                <i class="ri-star-fill"></i>
                <i class="ri-star-fill"></i>
                <i class="ri-star-fill"></i>
                <i class="ri-star-half-fill"></i>
              </div>
              <span class="text-muted small">4.8 (128条评价)</span>
            </div>
            
            <p class="mb-4">{{ product?.description || '大自然之果\'口感之魂\'匠心之选' }}</p>
            
            <div class="d-flex align-items-center mb-4">
              <h2 class="text-primary fw-bold mb-0">¥{{ product?.price?.toFixed(2) || currentPrice.toFixed(2) }}</h2>
              <span class="text-decoration-line-through text-muted ms-3">¥{{ product?.originalPrice?.toFixed(2) || '59.00' }}</span>
              <span class="badge bg-danger ms-3">限时优惠</span>
            </div>
            
            <!-- 规格选择 -->
            <div class="mb-4">
              <p class="fw-bold mb-2">规格</p>
              <div class="btn-group" role="group">
                <input type="radio" class="btn-check" name="size" id="size1" autocomplete="off" 
                       v-model="selectedSpec" value="1.6" @change="updatePrice">
                <label class="btn btn-outline-secondary" for="size1" 
                       :class="{ 'active': selectedSpec === '1.6' }">1.6斤</label>
                
                <input type="radio" class="btn-check" name="size" id="size2" autocomplete="off"
                       v-model="selectedSpec" value="3.2" @change="updatePrice">
                <label class="btn btn-outline-secondary" for="size2"
                       :class="{ 'active': selectedSpec === '3.2' }">3.2斤</label>
                
                <input type="radio" class="btn-check" name="size" id="size3" autocomplete="off"
                       v-model="selectedSpec" value="4.8" @change="updatePrice">
                <label class="btn btn-outline-secondary" for="size3"
                       :class="{ 'active': selectedSpec === '4.8' }">4.8斤</label>
              </div>
            </div>
            
            <!-- 数量选择 -->
            <div class="mb-4">
              <p class="fw-bold mb-2">数量</p>
              <div class="input-group" style="width: 150px;">
                <button class="btn btn-outline-secondary" type="button" @click="decreaseQuantity">-</button>
                <input type="text" class="form-control text-center" v-model="quantity" readonly>
                <button class="btn btn-outline-secondary" type="button" @click="increaseQuantity">+</button>
              </div>
            </div>
            
            <!-- 操作按钮 -->
            <div class="d-grid gap-2 d-md-flex mb-4">
              <button class="btn btn-primary flex-grow-1" @click="addToCart">
                <i class="ri-shopping-cart-add-line me-1"></i> 加入购物车
              </button>
              <button class="btn btn-outline flex-grow-1" @click="toggleFavorite">
                <i :class="isFavorite ? 'ri-heart-fill' : 'ri-heart-line'" class="me-1"></i> 
                {{ isFavorite ? '已收藏' : '收藏' }}
              </button>
            </div>
            
            <!-- 服务保障 -->
            <div class="d-flex align-items-center mt-4 ltbyangshi1">
              <div class="me-4">
                <i class="ri-truck-line me-1"></i> 顺丰速递
              </div>
              <div class="me-4">
                <i class="ri-exchange-line me-1"></i> 7天无理由退换
              </div>
              <div>
                <i class="ri-shield-check-line me-1"></i> 正品保证
              </div>
            </div>
          </div>
        </div>
        
        <!-- 详细信息标签页 -->
        <div class="row mt-5">
          <div class="col-12">
            <ul class="nav nav-tabs" id="productTab" role="tablist">
              <li class="nav-item" role="presentation">
                <button class="nav-link" :class="{ active: activeTab === 'trace' }" @click="activeTab = 'trace'">
                  区块链溯源
                </button>
              </li>
              <li class="nav-item" role="presentation">
                <button class="nav-link" :class="{ active: activeTab === 'detail' }" @click="activeTab = 'detail'">
                  产品详情
                </button>
              </li>
              <li class="nav-item" role="presentation">
                <button class="nav-link" :class="{ active: activeTab === 'reviews' }" @click="activeTab = 'reviews'">
                  用户评价
                </button>
              </li>
            </ul>
            
            <div class="tab-content p-4 border border-top-0 rounded-bottom">
              <!-- 区块链溯源信息 -->
              <div v-if="activeTab === 'trace'">
                <h4 class="fw-bold mb-4">区块链溯源信息</h4>
                <div class="card p-3 mb-4">
                  <div class="d-flex align-items-center mb-3">
                    <div style="width: 40px; height: 40px; background-color: #4CAF50; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 15px;">
                      <i class="ri-fingerprint-line"></i>
                    </div>
                    <div>
                      <h5 class="m-0">产品唯一标识码</h5>
                      <p class="text-muted small m-0">扫描产品包装上二维码可查询完整溯源信息</p>
                    </div>
                  </div>
                  <div class="ms-5 ps-3 border-start">
                    <p class="font-monospace small">0x7F9d8Fb3bf6c0ea52ca5c5B87c3D3268E6A4d70A</p>
                  </div>
                </div>
                
                <div class="blockchain-trace">
                  <h5 class="fw-bold mb-4">溯源记录</h5>
                  
                  <div class="trace-item">
                    <div class="trace-icon">
                      <i class="ri-plant-line"></i>
                    </div>
                    <div class="trace-content">
                      <div class="trace-title">种源追溯</div>
                      <div class="trace-info">记录品种名称、母本园信息、育苗单位/基地、育苗时间、批次号、检疫证明等。确保种苗纯正、健康、无疫病</div>
                      <div class="d-flex align-items-center mt-2">
                        <span class="trace-hash me-2">TX: 0x3a2d...e734</span>
                        <span class="text-muted small">2024-03-15 08:30:42</span>
                      </div>
                    </div>
                  </div>
                  
                  <div class="trace-item">
                    <div class="trace-icon">
                      <i class="ri-sun-line"></i>
                    </div>
                    <div class="trace-content">
                      <div class="trace-title">田管溯源</div>
                      <div class="trace-info">记录种植全过程的关键信息。包括种植地块位置（GPS坐标或编号）、种植时间、种植户信息、灌溉记录等</div>
                      <div class="d-flex align-items-center mt-2">
                        <span class="trace-hash me-2">TX: 0xb7c5...2f18</span>
                        <span class="text-muted small">2024-06-20 15:45:18</span>
                      </div>
                    </div>
                  </div>
                  
                  <div class="trace-item">
                    <div class="trace-icon">
                      <i class="ri-hand-heart-line"></i>
                    </div>
                    <div class="trace-content">
                      <div class="trace-title">采收管控</div>
                      <div class="trace-info">记录果实成熟后的采收过程。包括采收日期、采收批次号、采收人员/班组、采收时果实成熟度标准</div>
                      <div class="d-flex align-items-center mt-2">
                        <span class="trace-hash me-2">TX: 0x9e47...41d2</span>
                        <span class="text-muted small">2025-01-10 07:20:33</span>
                      </div>
                    </div>
                  </div>
                  
                  <div class="trace-item">
                    <div class="trace-icon">
                      <i class="ri-government-line"></i>
                    </div>
                    <div class="trace-content">
                      <div class="trace-title">冷链追踪</div>
                      <div class="trace-info">监控从采后处理到运输、仓储的全程温湿度及流转信息。包括采后预冷时间与温度、分级包装信息</div>
                      <div class="d-flex align-items-center mt-2">
                        <span class="trace-hash me-2">TX: 0x5fc1...8d73</span>
                        <span class="text-muted small">2025-01-12 14:10:05</span>
                      </div>
                    </div>
                  </div>
                  
                  <div class="trace-item">
                    <div class="trace-icon">
                      <i class="ri-truck-line"></i>
                    </div>
                    <div class="trace-content">
                      <div class="trace-title">终端验真</div>
                      <div class="trace-info">消费者或监管方在销售点通过扫描包装上的追溯码，查询并验证该批作物的完整溯源信息。</div>
                      <div class="d-flex align-items-center mt-2">
                        <span class="trace-hash me-2">TX: 0x1d8a...f654</span>
                        <span class="text-muted small">2025-01-15 09:35:51</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- 产品详情 -->
              <div v-if="activeTab === 'detail'">
                <h4 class="fw-bold mb-4">产品详情</h4>
                
                <div class="mb-4">
                  <h5>产品规格</h5>
                  <table class="table table-bordered">
                    <tbody>
                      <tr>
                        <th width="30%">产品名称</th>
                        <td>{{ product?.name || '产品名称' }}</td>
                      </tr>
                      <tr>
                        <th>产地</th>
                        <td>{{ getProductOrigin(product) }}</td>
                      </tr>
                      <tr>
                        <th>分类</th>
                        <td>{{ product?.category || '分类' }}</td>
                      </tr>
                      <tr>
                        <th>价格</th>
                        <td>¥{{ product?.price?.toFixed(2) || '0.00' }}</td>
                      </tr>
                      <tr>
                        <th>库存</th>
                        <td>{{ product?.stock || '充足' }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                <div class="mb-4">
                  <h5>产品特色</h5>
                  <ul class="list-unstyled" v-if="product?.features && product.features.length > 0">
                    <li v-for="(feature, index) in product.features" :key="index" class="mb-2">
                      <i class="ri-check-line text-success me-2"></i> {{ feature }}
                    </li>
                  </ul>
                  <p v-else class="text-muted">暂无产品特色信息</p>
                </div>
                
                <div>
                  <h5>包装与服务</h5>
                  <p>{{ getPackagingInfo(product) }}</p>
                  <p>售后保障：{{ product?.afterSale || '48小时内，发现商品腐坏变质并提供有效凭证的，消费者可按变质比例申请仅退款或退货退款。' }}</p>
                </div>
              </div>
              
              <!-- 用户评价 -->
              <div v-if="activeTab === 'reviews'">
                <!-- 评价标题区域 -->
                <div class="review-header d-flex justify-content-between align-items-center mb-4">
                  <div class="d-flex align-items-center">
                    <h4 class="fw-bold m-0 me-3">用户评价</h4>
                    <span class="review-count badge bg-primary">{{ reviewStats.totalReviews }}条</span>
                  </div>
                  <button class="btn btn-gradient-primary" @click="openReviewForm">
                    <i class="ri-edit-line me-2"></i>写评价
                  </button>
                </div>

                <!-- 评价统计卡片 - 现代化设计 -->
                <div v-if="reviewStats.totalReviews > 0" class="review-stats-card mb-5">
                  <div class="stats-container">
                    <div class="stat-item stat-rating">
                      <div class="stat-icon">
                        <i class="ri-star-fill"></i>
                      </div>
                      <div class="stat-content">
                        <div class="stat-number">{{ calculateActualRating().toFixed(1) }}</div>
                        <div class="star-display mb-2">
                          <i v-for="star in generateStars(Math.round(calculateActualRating()))" 
                             :key="star" :class="star" class="star-icon"></i>
                        </div>
                        <div class="stat-label">综合评分</div>
                      </div>
                    </div>
                    
                    <div class="stat-item stat-total">
                      <div class="stat-icon">
                        <i class="ri-message-3-fill"></i>
                      </div>
                      <div class="stat-content">
                        <div class="stat-number">{{ reviewStats.totalReviews }}</div>
                        <div class="stat-label">评价总数</div>
                      </div>
                    </div>
                    
                    <div class="stat-item stat-positive">
                      <div class="stat-icon">
                        <i class="ri-thumb-up-fill"></i>
                      </div>
                      <div class="stat-content">
                        <div class="stat-number">{{ calculatePositiveRate() }}%</div>
                        <div class="stat-label">好评率</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- 评价加载状态 -->
                <div v-if="reviewsLoading" class="text-center py-4">
                  <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">加载中...</span>
                  </div>
                  <p class="mt-2">评价加载中...</p>
                </div>
                
                <!-- 评价列表 - 现代化设计 -->
                <div v-else-if="reviews && reviews.length > 0" class="reviews-list">
                  <div v-for="review in reviews" :key="review._id" class="review-card">
                    <div class="review-content">
                      <!-- 用户信息栏 -->
                      <div class="user-info">
                        <div class="user-avatar">
                          <img :src="review.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${review.username || 'anonymous'}`" 
                               alt="用户头像">
                        </div>
                        <div class="user-details">
                          <div class="user-name">
                            {{ review.isAnonymous ? '匿名用户' : review.username }}
                            <span v-if="review.isVerifiedPurchase" class="verified-badge">
                              <i class="ri-shield-check-fill"></i>
                              已购买
                            </span>
                          </div>
                          <div class="review-meta">
                            <div class="rating-stars">
                              <i v-for="star in generateStars(review.rating)" :key="star" 
                                 :class="star" class="star-icon"></i>
                            </div>
                            <span class="review-date">{{ formatReviewDate(review.createdAt) }}</span>
                          </div>
                        </div>
                      </div>
                      
                      <!-- 评价内容 -->
                      <div class="review-text">
                        {{ review.comment }}
                      </div>
                      
                      <!-- 评价互动 -->
                      <div v-if="review.helpfulCount > 0" class="review-actions">
                        <div class="helpful-count">
                          <i class="ri-thumb-up-line"></i>
                          <span>{{ review.helpfulCount }} 人觉得有用</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- 如果没有评价数据，显示默认评价 -->
                <div v-else>
                  <!-- 保持现有的硬编码评价作为默认显示 -->
                  <div class="card mb-3">
                    <div class="card-body">
                      <div class="d-flex align-items-center mb-3">
                        <img src="/src/assets/images/头像1.jpg" class="rounded-circle me-3" width="50" height="50" alt="用户头像">
                        <div>
                          <h5 class="m-0">张女士</h5>
                          <div class="text-warning">
                            <i class="ri-star-fill"></i>
                            <i class="ri-star-fill"></i>
                            <i class="ri-star-fill"></i>
                            <i class="ri-star-fill"></i>
                            <i class="ri-star-fill"></i>
                          </div>
                        </div>
                        <div class="ms-auto text-muted small">2025-04-05</div>
                      </div>
                      <p class="mb-2">扫码看到整个种植过程，太安心了！给孩子吃水果就怕农残，这个产品全程可查，真放心！</p>
                    </div>
                  </div>
                  
                  <div class="card mb-3">
                    <div class="card-body">
                      <div class="d-flex align-items-center mb-3">
                        <img src="/src/assets/images/头像2.jpg" class="rounded-circle me-3" width="50" height="50" alt="用户头像">
                        <div>
                          <h5 class="m-0">王先生</h5>
                          <div class="text-warning">
                            <i class="ri-star-fill"></i>
                            <i class="ri-star-fill"></i>
                            <i class="ri-star-fill"></i>
                            <i class="ri-star-fill"></i>
                            <i class="ri-star-half-fill"></i>
                          </div>
                        </div>
                        <div class="ms-auto text-muted small">2025-04-28</div>
                      </div>
                      <p class="mb-2">从枝头到舌尖的鲜！冷链信息都能查到，难怪味道这么浓郁纯正，比普通超市买的新鲜太多了！</p>
                    </div>
                  </div>
                </div>
                
                <div class="d-flex justify-content-center mt-4">
                  <button class="btn btn-outline-secondary">查看更多评价</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 产品未找到 -->
    <div v-else class="container mt-5 text-center">
      <p>产品未找到</p>
    </div>

    <!-- 评价表单组件 -->
    <ReviewForm 
      :isVisible="showReviewForm"
      :product="product"
      :orderId="selectedOrderId"
      @close="closeReviewForm"
      @success="handleReviewSuccess"
    />
    </div>
  </template>
  
  <script>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useProductsStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'
import { useFavoritesStore } from '@/stores/favorites'
import axios from 'axios'
import ReviewForm from '@/components/Common/ReviewForm.vue'

  export default {
  name: 'ProductDetail',
  components: {
    ReviewForm
  },
  setup() {
    const route = useRoute()
    const productsStore = useProductsStore()
    const cartStore = useCartStore()
    const favoritesStore = useFavoritesStore()
    
    // 响应式数据
    const product = ref(null)
    const quantity = ref(1)
    const selectedSpec = ref('1.6') // 默认选择1.6斤
    const activeTab = ref('trace')
    const isFavorite = ref(false)
    const loading = ref(true)
    
    // 评价相关数据
    const reviews = ref([])
    const reviewsLoading = ref(false)
    const reviewStats = ref({
      totalReviews: 0,
      avgRating: 0,
      pages: 0
    })
    
    // 评价表单控制
    const showReviewForm = ref(false)
    const selectedOrderId = ref(null)

    // 规格价格映射
    const specPrices = {
      '1.6': 30.00,
      '3.2': 58.00,
      '4.8': 85.00
    }

    // 计算当前价格
    const currentPrice = computed(() => {
      return specPrices[selectedSpec.value] || 30.00
    })

    // 获取产品详情
    const fetchProduct = async () => {
      try {
        loading.value = true
        const productId = parseInt(route.params.id)
        
        console.log('🚀 开始从后端获取产品详情，ID:', productId)
        
        // 直接从后端API获取产品详情
        const response = await axios.get(`http://localhost:3001/api/products/${productId}`)
        
        if (response.data.success) {
          const baseProduct = response.data.data.product
          console.log('✅ 成功获取产品详情:', baseProduct)
          
          // 扩展产品信息
          product.value = {
            ...baseProduct,
            images: baseProduct.images || [
              baseProduct.image,
              baseProduct.image,
              baseProduct.image
            ],
            // 确保features被正确设置
            features: baseProduct.features || getProductFeatures(baseProduct),
            // 动态生成包装信息
            packaging: getPackagingInfo(baseProduct),
            afterSale: '48小时内，发现商品腐坏变质并提供有效凭证的，消费者可按变质比例申请仅退款或退货退款。'
          }
        } else {
          console.error('❌ 获取产品详情失败:', response.data.message)
        }
        
        loading.value = false
      } catch (error) {
        console.error('❌ 获取产品详情出错:', error)
        loading.value = false
      }
    }

    // 更新价格
    const updatePrice = () => {
      // 价格会通过computed属性自动更新
    }

    // 数量操作
    const increaseQuantity = () => {
      if (quantity.value < 99) {
        quantity.value++
      }
    }

    const decreaseQuantity = () => {
      if (quantity.value > 1) {
        quantity.value--
      }
    }

    // 切换主图
    const changeMainImage = (index) => {
      console.log('切换到图片', index)
    }

    // 添加到购物车
    const addToCart = () => {
      if (product.value) {
        cartStore.addItem({
          ...product.value,
          selectedSpec: selectedSpec.value,
          price: currentPrice.value
        }, quantity.value)

        alert(`已将 ${quantity.value} 个 ${product.value?.name || '商品'}(${selectedSpec.value}斤) 添加到购物车`)
      }
    }

    // 切换收藏状态
    const toggleFavorite = async () => {
      if (product.value) {
        const success = await favoritesStore.toggleFavorite(product.value)
        if (success) {
          // 重新检查收藏状态
          await checkFavoriteStatus()
        }
      }
    }

    // 检查商品是否已收藏
    const checkFavoriteStatus = async () => {
      if (product.value) {
        isFavorite.value = await favoritesStore.checkIsFavorited(product.value.id)
      }
    }

    // 获取商品评价
    const fetchReviews = async (productId) => {
      try {
        reviewsLoading.value = true
        console.log('🚀 开始获取商品评价，产品ID:', productId)
        
        const response = await axios.get(`http://localhost:3001/api/reviews/product/${productId}`)
        
        if (response.data.success) {
          reviews.value = response.data.data.reviews
          reviewStats.value = {
            totalReviews: response.data.data.pagination.total,
            avgRating: response.data.data.avgRating || 0,
            pages: response.data.data.pagination.pages
          }
          console.log('✅ 成功获取评价数据:', reviews.value.length + '条评价')
        } else {
          console.error('❌ 获取评价失败:', response.data.message)
        }
      } catch (error) {
        console.error('❌ 获取评价出错:', error)
      } finally {
        reviewsLoading.value = false
      }
    }

    // 格式化评价时间
    const formatReviewDate = (dateString) => {
      const date = new Date(dateString)
      return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    }

    // 生成星级显示
    const generateStars = (rating) => {
      const stars = []
      for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
          stars.push('ri-star-fill')
        } else {
          stars.push('ri-star-line')
        }
      }
      return stars
    }

    // 计算实际评分
    const calculateActualRating = () => {
      if (!reviews.value || reviews.value.length === 0) return 0
      const total = reviews.value.reduce((sum, review) => sum + review.rating, 0)
      return total / reviews.value.length
    }

    // 计算好评率
    const calculatePositiveRate = () => {
      if (!reviews.value || reviews.value.length === 0) return 100
      const positiveReviews = reviews.value.filter(review => review.rating >= 4).length
      return Math.round((positiveReviews / reviews.value.length) * 100)
    }

    // 打开评价表单
    const openReviewForm = async () => {
      try {
        console.log('🔍 获取用户订单用于评价...')
        
        // 获取用户token
        const userToken = localStorage.getItem('userToken');
        if (!userToken) {
          alert('请先登录后再评价');
          return;
        }
        
        // 获取用户的订单列表
        const response = await axios.get('http://localhost:3001/api/orders', {
          headers: {
            'Authorization': `Bearer ${userToken}`,
            'Content-Type': 'application/json'
          },
          params: {
            page: 1,
            limit: 10
          }
        })
        
        if (response.data.success && response.data.data.orders.length > 0) {
          // 显示所有订单状态，用于调试
          console.log('📋 用户订单列表:')
          response.data.data.orders.forEach((order, index) => {
            console.log(`  ${index + 1}. 订单号: ${order.orderNumber}, 状态: ${order.status}`)
            console.log(`     商品: ${order.items.map(item => `${item.name}(ID:${item.productId})`).join(', ')}`)
          })
          
          const productId = parseInt(route.params.id)
          console.log('🔍 查找包含商品ID的订单:', productId)
          
          // 查找包含当前商品且状态允许评价的订单
          const eligibleOrder = response.data.data.orders.find(order => {
            // 检查订单是否包含当前商品
            const hasProduct = order.items.some(item => item.productId === productId)
            // 检查订单状态是否允许评价（已支付及以上状态）
            const allowedStatuses = ['已支付', '待发货', '已发货', '待收货', '已完成']
            const statusAllowed = allowedStatuses.includes(order.status)
            
            console.log(`  检查订单 ${order.orderNumber}:`)
            console.log(`    - 包含商品: ${hasProduct}`)
            console.log(`    - 状态允许: ${statusAllowed} (${order.status})`)
            
            return hasProduct && statusAllowed
          })
          
          if (eligibleOrder) {
            selectedOrderId.value = eligibleOrder._id
            showReviewForm.value = true
            console.log('✅ 找到可评价订单:', {
              订单号: eligibleOrder.orderNumber,
              状态: eligibleOrder.status,
              订单ID: eligibleOrder._id,
              包含商品: eligibleOrder.items.filter(item => item.productId === productId).map(item => item.name)
            })
          } else {
            // 分别检查是否有订单和是否购买了此商品
            const hasAnyOrder = response.data.data.orders.length > 0
            const hasBoughtThisProduct = response.data.data.orders.some(order => 
              order.items.some(item => item.productId === productId)
            )
            
            if (!hasAnyOrder) {
              alert('您还没有任何订单，请先购买商品后再评价')
            } else if (!hasBoughtThisProduct) {
              alert('您还没有购买此商品，只有购买过的用户才能评价')
            } else {
              alert('您的订单状态还不允许评价，请等待订单状态更新')
            }
            
            console.log('❌ 未找到可评价订单:', {
              有订单: hasAnyOrder,
              购买过此商品: hasBoughtThisProduct
            })
          }
        } else {
          alert('您还没有任何订单，请先购买商品')
        }
      } catch (error) {
        console.error('❌ 获取订单失败:', error)
        alert('获取订单信息失败，请重试')
      }
    }

    // 关闭评价表单
    const closeReviewForm = () => {
      showReviewForm.value = false
      selectedOrderId.value = null
    }

    // 评价提交成功处理
    const handleReviewSuccess = (newReview) => {
      console.log('✅ 评价提交成功，刷新评价列表')
      // 重新获取评价数据
      const productId = parseInt(route.params.id)
      fetchReviews(productId)
      
      // 显示成功提示
      alert('评价发布成功！感谢您的反馈')
    }

    // 在setup函数中添加辅助函数
    const getProductOrigin = (product) => {
      const origins = {
        '水果': '海南三亚',
        '蔬菜': '山东寿光', 
        '粮食': '东北平原',
        '干果': '新疆阿克苏',
        '谷物': '河南周口'
      }
      return origins[product?.category] || '中国大陆'
    }

    const getProductFeatures = (product) => {
      const defaultFeatures = [
        '确保源自优质母本，品种纯正可靠',
        '种植全程农资可控，农残严控达标', 
        '采后冷链无缝追踪，锁住最佳风味',
        '一键扫码溯源全程，信息透明可查',
        '从种苗到舌尖，所有环节清晰可见'
      ]
      
      const categoryFeatures = {
        '水果': [
          '新鲜采摘，当日发货',
          '果肉饱满，酸甜可口',
          '富含维生素C和膳食纤维',
          '无农药残留，绿色健康',
          '区块链全程溯源保障'
        ],
        '蔬菜': [
          '有机种植，无农药污染',
          '新鲜采摘，营养丰富',
          '绿色健康，安全可靠',
          '冷链配送，保持新鲜',
          '区块链溯源，品质保证'
        ],
        '粮食': [
          '优质粮源，精选加工',
          '营养丰富，口感优良',
          '无添加剂，天然健康',
          '严格质检，安全可靠',
          '全程溯源，品质保障'
        ]
      }
      
      return categoryFeatures[product?.category] || defaultFeatures
    }

    const getPackagingInfo = (product) => {
      const packagingTypes = {
        '水果': '采用专业水果包装盒，内置防震泡沫。',
        '蔬菜': '采用保鲜包装，确保新鲜度。',
        '粮食': '采用真空密封包装。',
        '干果': '采用密封罐装包装。'
      }
      return packagingTypes[product?.category] || '采用礼盒包装。'
    }

    // 组件挂载时获取产品信息
    onMounted(async () => {
      await fetchProduct()
      // 获取产品信息后检查收藏状态
      await checkFavoriteStatus()
      // 获取评价数据
      const productId = parseInt(route.params.id)
      await fetchReviews(productId)
    })

    return {
      product,
      quantity,
      selectedSpec,
      activeTab,
      isFavorite,
      loading,
      currentPrice,
      updatePrice,
      increaseQuantity,
      decreaseQuantity,
      changeMainImage,
      addToCart,
      toggleFavorite,
      checkFavoriteStatus,
      getProductOrigin,
      getProductFeatures,
      getPackagingInfo,
      // 评价相关
      reviews,
      reviewsLoading,
      reviewStats,
      fetchReviews,
      formatReviewDate,
      generateStars,
      calculateActualRating,
      calculatePositiveRate,
      // 评价表单相关
      showReviewForm,
      selectedOrderId,
      openReviewForm,
      closeReviewForm,
      handleReviewSuccess
    }
  }
  }
  </script>

<style scoped>
/* 产品详情页样式 */
.product-detail {
  min-height: 100vh;
}

/* 产品主图 */
.product-main-image {
  height: 400px;
  object-fit: cover;
}

/* 缩略图 */
.thumbnail-image {
  cursor: pointer;
  height: 80px;
  object-fit: cover;
  transition: all 0.3s ease;
}

.thumbnail-image:hover {
  transform: scale(1.05);
  border-color: var(--primary-color);
}

/* 服务保障样式 */
.ltbyangshi1 {
  color: #666;
  font-size: 0.9rem;
}

.ltbyangshi1 i {
  color: var(--primary-color);
}

/* 区块链溯源样式 */
.blockchain-trace {
  position: relative;
}

.trace-item {
  display: flex;
  margin-bottom: 30px;
  position: relative;
}

.trace-item:not(:last-child)::after {
  content: '';
  position: absolute;
  left: 25px;
  top: 60px;
  width: 2px;
  height: calc(100% + 10px);
  background: linear-gradient(to bottom, #4CAF50, #E0E0E0);
}

.trace-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(45deg, #4CAF50, #8BC34A);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.3);
  font-size: 1.2rem;
}

.trace-content {
  flex: 1;
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border-left: 4px solid #4CAF50;
}

.trace-title {
  font-weight: 600;
  font-size: 1.1rem;
  color: #333;
  margin-bottom: 8px;
}

.trace-info {
  color: #666;
  line-height: 1.6;
  margin-bottom: 12px;
}

.trace-hash {
  font-family: 'Courier New', monospace;
  background: #F5F5F5;
  padding: 6px 10px;
  border-radius: 4px;
  font-size: 0.85rem;
  color: #666;
}

/* 标签页样式 */
.nav-tabs .nav-link {
  color: #666;
  border: 1px solid transparent;
  border-bottom: 2px solid transparent;
}

.nav-tabs .nav-link.active {
  color: var(--primary-color);
  border-bottom-color: var(--primary-color);
  background: transparent;
}

/* 规格表格样式 */
.table th {
  background-color: #F8F9FA;
  color: #495057;
  font-weight: 600;
}

/* 产品特色列表 */
.list-unstyled li {
  padding: 8px 0;
  border-bottom: 1px solid #F0F0F0;
}

.list-unstyled li:last-child {
  border-bottom: none;
}

/* 用户评价样式 - 现代化设计 */
.review-header {
  border-bottom: 2px solid #f8f9fa;
  padding-bottom: 1rem;
}

.review-count {
  font-size: 0.85rem;
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
}

.btn-gradient-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: white;
  border-radius: 25px;
  padding: 0.6rem 1.5rem;
  font-weight: 500;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.btn-gradient-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
  color: white;
}

/* 评价统计卡片 */
.review-stats-card {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.stats-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
}

.stat-item {
  text-align: center;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 15px;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
}

.stat-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  font-size: 1.5rem;
  color: white;
}

.stat-rating .stat-icon {
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
}

.stat-total .stat-icon {
  background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
}

.stat-positive .stat-icon {
  background: linear-gradient(135deg, #d299c2 0%, #fef9d7 100%);
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.stat-label {
  color: #7f8c8d;
  font-weight: 500;
  font-size: 0.9rem;
}

.star-display .star-icon {
  color: #ffc107;
  font-size: 1.2rem;
  margin: 0 2px;
}

/* 评价列表 */
.reviews-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.review-card {
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  border: 1px solid #f0f0f0;
  transition: all 0.3s ease;
  overflow: hidden;
}

.review-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.12);
}

.review-content {
  padding: 1.8rem;
}

.user-info {
  display: flex;
  align-items: flex-start;
  margin-bottom: 1.2rem;
}

.user-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  overflow: hidden;
  margin-right: 1rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-details {
  flex: 1;
}

.user-name {
  font-weight: 600;
  font-size: 1.1rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.verified-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  background: linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%);
  color: white;
  font-size: 0.75rem;
  padding: 0.25rem 0.6rem;
  border-radius: 12px;
  font-weight: 500;
}

.review-meta {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.rating-stars .star-icon {
  color: #ffc107;
  font-size: 1rem;
  margin-right: 2px;
}

.review-date {
  color: #95a5a6;
  font-size: 0.85rem;
}

.review-text {
  color: #34495e;
  line-height: 1.6;
  font-size: 1rem;
  margin-bottom: 1rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 10px;
  border-left: 4px solid #3498db;
}

.review-actions {
  padding-top: 1rem;
  border-top: 1px solid #ecf0f1;
}

.helpful-count {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #7f8c8d;
  font-size: 0.9rem;
}

.helpful-count i {
  color: #3498db;
}

/* 规格按钮活跃状态 */
.btn-outline-secondary.active {
  background-color: #6c757d;
  border-color: #6c757d;
  color: white;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .product-main-image {
    height: 300px;
  }

  .trace-content {
    padding: 15px;
  }

  .ltbyangshi1 {
    flex-direction: column;
    gap: 10px;
  }

  .ltbyangshi1>div {
    margin-right: 0 !important;
  }
}
</style>