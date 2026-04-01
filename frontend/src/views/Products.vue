<template>
    <div class="products">
    <!-- 页面标题 -->
    <div class="container mt-4">
      <div class="row">
        <div class="col-12">
          <h1 class="fw-bold mb-0">链源臻品</h1>
          <p class="text-muted">溯源科技见证品质</p>
        </div>
      </div>
    </div>

    <!-- 筛选器和搜索 -->
    <div class="container mt-4">
      <div class="card p-3">
        <div class="row g-3">
          <div class="col-md-4">
            <div class="input-group">
              <span class="input-group-text bg-white">
                <i class="ri-search-line"></i>
              </span>
              <input type="text" class="form-control border-start-0" placeholder="搜索产品..." v-model="filters.keyword"
                @input="handleSearch">
            </div>
          </div>
          <div class="col-md-3">
            <select class="form-select" v-model="filters.category" @change="handleSearch">
              <option v-for="category in categories" :key="category.value" :value="category.value">
                {{ category.label }}
              </option>
            </select>
          </div>
          <div class="col-md-3">
            <select class="form-select" v-model="filters.sortBy" @change="handleSearch">
              <option value="">默认排序</option>
              <option value="price-asc">价格从低到高</option>
              <option value="price-desc">价格从高到低</option>
              <option value="newest">最新上架</option>
              <option value="sales">销量优先</option>
              <option value="rating">评分最高</option>
            </select>
          </div>
          <div class="col-md-2">
            <button class="btn btn-primary w-100" @click="handleSearch">
              筛选
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 产品展示区域 -->
    <div class="container mt-4">
      <div class="row">
        <!-- 左侧筛选栏 -->
        <div class="col-md-3">
          <!-- 价格区间筛选 -->
          <div class="card p-3 mb-4-ltb">
            <h5 class="fw-bold mb-3">价格区间</h5>
            <div class="mb-3">
              <div class="d-flex justify-content-between mb-2">
                <span>¥0</span>
                <span>¥100+</span>
              </div>
              <input type="range" class="form-range" min="0" max="100" step="10" v-model="filters.maxPrice"
                @input="handleSearch">
            </div>
            <div class="row g-2">
              <div class="col-6">
                <input type="number" class="form-control" placeholder="最低价" v-model.number="filters.minPrice"
                  @input="debounceSearch">
              </div>
              <div class="col-6">
                <input type="number" class="form-control" placeholder="最高价" v-model.number="filters.maxPrice"
                  @input="debounceSearch">
              </div>
            </div>
          </div>

          <!-- 溯源认证筛选 -->
          <div class="card p-3 mb-4">
            <h5 class="fw-bold mb-3">溯源认证</h5>
            <div class="form-check mb-2">
              <input class="form-check-input" type="checkbox" id="blockchain-verified"
                v-model="filters.blockchainVerified" @change="handleSearch">
              <label class="form-check-label" for="blockchain-verified">
                区块链认证
              </label>
            </div>
            <div class="form-check mb-2">
              <input class="form-check-input" type="checkbox" id="official-verified" v-model="filters.officialVerified"
                @change="handleSearch">
              <label class="form-check-label" for="official-verified">
                官方认证
              </label>
            </div>
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="limited-edition" v-model="filters.limitedEdition">
              <label class="form-check-label" for="limited-edition">
                限量版
              </label>
            </div>
          </div>

          <!-- 产品评分筛选 -->
          <div class="card p-3 mb-4">
            <h5 class="fw-bold mb-3">产品评分</h5>
            <div class="form-check mb-2">
              <input class="form-check-input" type="radio" name="rating" id="five-star" value="5"
                v-model="filters.rating" @change="handleSearch">
              <label class="form-check-label" for="five-star">
                <div class="text-warning">
                  <i v-for="i in 5" :key="i" class="ri-star-fill"></i>
                </div>
              </label>
            </div>
            <div class="form-check mb-2">
              <input class="form-check-input" type="radio" name="rating" id="four-star" value="4"
                v-model="filters.rating" @change="handleSearch">
              <label class="form-check-label" for="four-star">
                <div class="text-warning">
                  <i v-for="i in 4" :key="i" class="ri-star-fill"></i>
                  <i class="ri-star-line"></i>
                </div>
                及以上
              </label>
            </div>
            <div class="form-check">
              <input class="form-check-input" type="radio" name="rating" id="all-ratings" value=""
                v-model="filters.rating" @change="handleSearch">
              <label class="form-check-label" for="all-ratings">
                显示所有评分
              </label>
            </div>
          </div>

          <!-- 热销商品轮播 -->
          <div class="card p-3 mb-4">
            <h5 class="fw-bold mb-3">热销商品</h5>
            <div class="hot-products-carousel" v-if="hotProducts.length > 0">
              <div v-for="(product, index) in hotProducts" :key="product.id" class="carousel-item"
                :class="{ active: index === currentCarouselIndex }">
                <img :src="product.image" :alt="product.name" @error="handleImageError">
                <div class="mt-2">
                  <h6 class="fw-bold mb-1">{{ product.name }}</h6>
                  <p class="text-primary fw-bold mb-1">¥{{ product.price.toFixed(2) }}</p>
                  <small class="text-muted">销量: {{ product.sales }}</small>
                </div>
              </div>

              <!-- 轮播指示器 -->
              <div class="carousel-controls" v-if="hotProducts.length > 1">
                <span v-for="(product, index) in hotProducts" :key="index" class="carousel-dot"
                  :class="{ active: index === currentCarouselIndex }" @click="setCarouselIndex(index)">
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧产品列表 -->
        <div class="col-md-9">
          <!-- 搜索结果信息 -->
          <!-- <div class="d-flex justify-content-between align-items-center mb-3">
            <p class="text-muted mb-0">
              共找到 {{ filteredProducts.length }} 件商品
            </p>
            <div class="d-flex align-items-center">
              <span class="me-2">每页显示：</span>
              <select class="form-select form-select-sm" style="width: auto;" v-model="pagination.perPage"
                @change="changePage(1)">
                <option :value="9">9</option>
                <option :value="18">18</option>
                <option :value="36">36</option>
              </select>
            </div>
          </div> -->

          <!-- 产品网格 -->
          <div class="product-grid" v-if="paginatedProducts.length > 0">
            <div v-for="product in paginatedProducts" :key="product.id" class="card product-card">
              <div style="position: relative;">
                <span class="blockchain-badge"
                  style="position: absolute; top: 10px; left: 10px;">
                  <i class="ri-link-m"></i> 区块链认证
                </span>
                <img :src="product.image" :alt="product.name" class="card-img" @error="handleImageError">
              </div>
              <div class="card-body">
                <h5 class="card-title">{{ product.name }}</h5>
                <p class="card-text">{{ product.description }}</p>
                <div class="mb-2">
                  <div class="text-warning">
                    <i v-for="i in Math.floor(product.rating)" :key="i" class="ri-star-fill"></i>
                    <i v-if="product.rating % 1 !== 0" class="ri-star-half-fill"></i>
                  </div>
                  <small class="text-muted">销量: {{ product.sales }}</small>
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <span class="fw-bold text-primary">¥{{ product.price.toFixed(2) }}</span>
                  <div>
                    <button class="btn btn-sm btn-outline-primary me-2" @click="addToCart(product)">
                      <i class="ri-shopping-cart-add-line"></i>
                    </button>
                    <router-link :to="`/product/${product.id}`" class="btn btn-sm btn-outline">
                      查看详情
                    </router-link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 空状态 -->
          <div v-else class="text-center py-5">
            <i class="ri-shopping-bag-line" style="font-size: 4rem; color: #ccc;"></i>
            <h4 class="mt-3 text-muted">没有找到相关商品</h4>
            <p class="text-muted">试试调整筛选条件或搜索关键词</p>
            <button class="btn btn-primary" @click="clearFilters">
              清除筛选条件
            </button>
          </div>

          <!-- 分页 -->
          <div class="d-flex justify-content-center mt-5" v-if="totalPages > 1">
            <nav aria-label="产品分页">
              <ul class="pagination">
                <li class="page-item" :class="{ disabled: pagination.currentPage === 1 }">
                  <button class="page-link" @click="changePage(pagination.currentPage - 1)"
                    :disabled="pagination.currentPage === 1">
                    <span aria-hidden="true">&laquo;</span>
                  </button>
                </li>
                <li v-for="page in visiblePages" :key="page" class="page-item"
                  :class="{ active: page === pagination.currentPage }">
                  <button class="page-link" @click="changePage(page)">
                    {{ page }}
                  </button>
                </li>
                <li class="page-item" :class="{ disabled: pagination.currentPage === totalPages }">
                  <button class="page-link" @click="changePage(pagination.currentPage + 1)"
                    :disabled="pagination.currentPage === totalPages">
                    <span aria-hidden="true">&raquo;</span>
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </div>
    </div>
  </template>
  
  <script>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useProductsStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'

  export default {
  name: 'Products',
  setup() {
    const productsStore = useProductsStore()
    const cartStore = useCartStore()

    // 筛选条件
    const filters = ref({
      keyword: '',
      category: '',
      minPrice: null,
      maxPrice: 100,
      rating: '',
      sortBy: '',
      blockchainVerified: true,
      officialVerified: true,
      limitedEdition: false
    })

    // 分页参数
    const pagination = ref({
      currentPage: 1,
      perPage: 9
    })

    // 轮播相关
    const currentCarouselIndex = ref(0)
    let carouselTimer = null

    // 搜索防抖定时器
    let searchTimer = null

    // 分类数据
    const categories = computed(() => productsStore.categories)

    // 筛选后的产品
    const filteredProducts = ref([])

    // 热销产品（销量前3）
    const hotProducts = computed(() => {
      return [...productsStore.products]
        .sort((a, b) => b.sales - a.sales)
        .slice(0, 3)
    })

    // 分页相关计算
    const totalPages = computed(() => {
      return Math.ceil(filteredProducts.value.length / pagination.value.perPage)
    })

    const paginatedProducts = computed(() => {
      const start = (pagination.value.currentPage - 1) * pagination.value.perPage
      const end = start + pagination.value.perPage
      return filteredProducts.value.slice(start, end)
    })

    const visiblePages = computed(() => {
      const current = pagination.value.currentPage
      const total = totalPages.value
      const pages = []

      let start = Math.max(1, current - 2)
      let end = Math.min(total, current + 2)

      if (end - start < 4) {
        if (start === 1) {
          end = Math.min(total, start + 4)
        } else {
          start = Math.max(1, end - 4)
        }
      }

      for (let i = start; i <= end; i++) {
        pages.push(i)
      }

      return pages
    })

    // 搜索功能
    function handleSearch() {
      const searchFilters = {
        keyword: filters.value.keyword,
        category: filters.value.category,
        minPrice: filters.value.minPrice,
        maxPrice: filters.value.maxPrice,
        rating: filters.value.rating ? parseFloat(filters.value.rating) : null,
        sortBy: filters.value.sortBy
      }

      filteredProducts.value = productsStore.searchProducts(searchFilters)
      pagination.value.currentPage = 1 // 重置到第一页
    }

    // 防抖搜索
    function debounceSearch() {
      clearTimeout(searchTimer)
      searchTimer = setTimeout(handleSearch, 500)
    }

    // 清除筛选条件
    function clearFilters() {
      filters.value = {
        keyword: '',
        category: '',
        minPrice: null,
        maxPrice: 100,
        rating: '',
        sortBy: '',
        blockchainVerified: true,
        officialVerified: true,
        limitedEdition: false
      }
      handleSearch()
    }

    // 分页功能
    function changePage(page) {
      if (page >= 1 && page <= totalPages.value) {
        pagination.value.currentPage = page
        // 滚动到顶部
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }

    // 添加到购物车
    function addToCart(product) {
      cartStore.addItem(product)
      // 简单的提示
      alert(`${product.name} 已添加到购物车！`)
    }

    // 图片错误处理
    function handleImageError(event) {
      // 使用本地占位符图片，避免网络请求错误
      event.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPuWbvueJh+WKoOi9veS4rTwvdGV4dD4KICA8L3N2Zz4K'
    }

    // 轮播相关方法
    function setCarouselIndex(index) {
      currentCarouselIndex.value = index
      resetCarouselTimer()
    }

    function nextCarouselItem() {
      currentCarouselIndex.value = (currentCarouselIndex.value + 1) % hotProducts.value.length
    }

    function startCarouselTimer() {
      carouselTimer = setInterval(nextCarouselItem, 4000) // 4秒切换一次
    }

    function resetCarouselTimer() {
      if (carouselTimer) {
        clearInterval(carouselTimer)
      }
      startCarouselTimer()
    }

    function stopCarouselTimer() {
      if (carouselTimer) {
        clearInterval(carouselTimer)
        carouselTimer = null
      }
    }

    // 初始化
    onMounted(async () => {
      // 从后端加载产品数据
      await productsStore.fetchProductsFromAPI()
      
      handleSearch()
      if (hotProducts.value.length > 1) {
        startCarouselTimer()
      }
    })

    // 组件销毁时清理定时器
    onUnmounted(() => {
      stopCarouselTimer()
      if (searchTimer) {
        clearTimeout(searchTimer)
      }
    })

    return {
      filters,
      pagination,
      categories,
      filteredProducts,
      hotProducts,
      totalPages,
      paginatedProducts,
      visiblePages,
      currentCarouselIndex,
      handleSearch,
      debounceSearch,
      clearFilters,
      changePage,
      addToCart,
      handleImageError,
      setCarouselIndex
    }
  }
  }
  </script>

<style scoped>
/* 产品页面特定样式 */
.products {
  min-height: 100vh;
}

/* 产品网格样式 */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 25px;
  margin-top: 0;
}

.product-card {
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.product-card .card-img {
  height: 200px;
  object-fit: cover;
  width: 100%;
}

.product-card .card-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 15px;
}

.product-card .card-title {
  font-size: 16px;
  height: 24px;
  overflow: hidden;
  margin-bottom: 10px;
}

.product-card .card-text {
  flex-grow: 1;
  margin-bottom: 10px;
  font-size: 14px;
  color: #666;
  line-height: 1.4;
  height: 40px;
  overflow: hidden;
}

/* 热销商品轮播样式 */
.hot-products-carousel {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  /* height: 300px; */
}

.carousel-item {
  display: none;
  animation: fadeIn 0.5s ease-in-out;
}

.carousel-item.active {
  display: block;
}

.carousel-item img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
}

.carousel-controls {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 5px;
}

.carousel-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.carousel-dot.active {
  background-color: #007bff;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

/* 筛选区域样式 */
.card {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* 修复分页样式 - 蓝色主题 */
.pagination {
  margin-bottom: 0;
}

.pagination .page-link {
  color: #007bff;
  background-color: #fff;
  border: 1px solid #dee2e6;
  padding: 8px 12px;
  margin: 0 2px;
  border-radius: 4px;
  text-decoration: none;
  transition: all 0.3s ease;
}

.pagination .page-item.active .page-link {
  background-color: #007bff;
  border-color: #007bff;
  color: #fff;
  font-weight: 600;
}

.pagination .page-item.disabled .page-link {
  color: #6c757d;
  background-color: #fff;
  border-color: #dee2e6;
  cursor: not-allowed;
}

.pagination .page-link:hover:not(.disabled) {
  background-color: #e9ecef;
  border-color: #007bff;
  color: #007bff;
}

.pagination .page-item.active .page-link:hover {
  background-color: #0056b3;
  border-color: #0056b3;
  color: #fff;
}

#five-star,
#four-star,
#official-verified,
#blockchain-verified {
  margin-right: 8px;
}

.mb-4-ltb {
  margin-bottom: 2rem !important;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .product-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 15px;
  }

  .card p-3 {
    padding: 1rem !important;
  }

  .pagination .page-link {
    padding: 6px 10px;
    font-size: 14px;
  }
}
</style>