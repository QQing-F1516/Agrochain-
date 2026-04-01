import {
  defineStore
} from 'pinia'
import {
  ref,
  computed
} from 'vue'
import axios from 'axios'

// API基础URL
const API_BASE_URL = 'http://localhost:3001/api'

export const useProductsStore = defineStore('products', () => {
  // 初始化为空数组，将通过API加载数据
  const products = ref([])

  // 分类列表
  const categories = ref([{
      value: '',
      label: '全部分类'
    },
    {
      value: '水果',
      label: '水果'
    },
    {
      value: '蔬菜',
      label: '蔬菜'
    },
    {
      value: '粮食',
      label: '粮食'
    },
    {
      value: '干果',
      label: '干果'
    },
    {
      value: '谷物',
      label: '谷物'
    }
  ])

  // 获取精选产品
  const featuredProducts = computed(() => {
    return products.value.filter(product => product.featured)
  })

  // 搜索和筛选产品
  function searchProducts(filters = {}) {
    let result = [...products.value]

    // 按关键词搜索
    if (filters.keyword) {
      const keyword = filters.keyword.toLowerCase()
      result = result.filter(product =>
        product.name.toLowerCase().includes(keyword) ||
        product.description.toLowerCase().includes(keyword)
      )
    }

    // 按分类筛选
    if (filters.category && filters.category !== '') {
      result = result.filter(product => product.category === filters.category)
    }

    // 按价格范围筛选
    if (filters.minPrice !== undefined && filters.minPrice !== null) {
      result = result.filter(product => product.price >= filters.minPrice)
    }
    if (filters.maxPrice !== undefined && filters.maxPrice !== null) {
      result = result.filter(product => product.price <= filters.maxPrice)
    }

    // 按评分筛选
    if (filters.rating) {
      result = result.filter(product => product.rating >= filters.rating)
    }

    // 排序
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'price-asc':
          result.sort((a, b) => a.price - b.price)
          break
        case 'price-desc':
          result.sort((a, b) => b.price - a.price)
          break
        case 'sales':
          result.sort((a, b) => b.sales - a.sales)
          break
        case 'rating':
          result.sort((a, b) => b.rating - a.rating)
          break
        case 'newest':
          result.sort((a, b) => b.id - a.id)
          break
        default:
          break
      }
    }

    return result
  }

  // 根据ID获取产品
  function getProductById(id) {
    return products.value.find(product => product.id === parseInt(id))
  }

  // 根据分类获取产品
  function getProductsByCategory(category) {
    return products.value.filter(product => product.category === category)
  }

  // 从后端API获取产品数据
  async function fetchProductsFromAPI() {
    try {
      console.log('🚀 开始从后端获取产品数据...')
      const response = await axios.get(`${API_BASE_URL}/products`)
      
      if (response.data.success) {
        console.log('✅ 成功获取产品数据:', response.data.data.products)
        // 将后端数据赋值给products
        products.value = response.data.data.products
        return response.data.data.products
      }
    } catch (error) {
      console.error('❌ 获取产品数据失败:', error)
      return []
    }
  }

  return {
    products,
    categories,
    featuredProducts,
    searchProducts,
    getProductById,
    getProductsByCategory,
    fetchProductsFromAPI
  }
})