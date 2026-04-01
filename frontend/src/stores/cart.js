import {
  defineStore
} from 'pinia'
import {
  ref,
  computed
} from 'vue'
import axios from 'axios'

export const useCartStore = defineStore('cart', () => {
  // 购物车商品列表
  const items = ref([])

  // 测试用户token
  const testToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODU5Nzg5NGZlYTQ1Yjc3NGUzNTAwNzkiLCJpYXQiOjE3NTA2OTQzNTcsImV4cCI6MTc1MTI5OTE1NywiYXVkIjoiYWdyb2NoYWluLXVzZXJzIiwiaXNzIjoiYWdyb2NoYWluLXBsYXRmb3JtIn0.AaE-qmCXJvilIOv0sN8E9jNrAfcuSMrUQtCL3WrXDCA'

  // 计算购物车总数量
  const itemCount = computed(() => {
    return items.value.reduce((total, item) => total + item.quantity, 0)
  })

  // 计算购物车总价格
  const totalPrice = computed(() => {
    return items.value.reduce((total, item) => total + (item.price * item.quantity), 0)
  })

    // API基础配置
  const API_BASE = 'http://localhost:3001/api'
  const getAuthHeaders = () => ({
    'Authorization': `Bearer ${testToken}`,
    'Content-Type': 'application/json'
  })

  // 从后端获取购物车
  async function fetchCart() {
    try {
      const response = await axios.get(`${API_BASE}/cart`, {
        headers: getAuthHeaders()
      })
      
      console.log('🛒 后端购物车数据:', response.data)
      
      if (response.data.success) {
        const cart = response.data.data.cart
        if (cart && cart.items) {
          // 转换后端数据格式为前端格式
          items.value = cart.items.map(item => ({
            id: item.productId,
            name: item.product?.name || '未知商品',
            price: item.price,
            image: item.product?.image || '/src/assets/images/default-product.svg',
            quantity: item.quantity,
            selectedSpec: item.selectedSpec
          }))
          console.log('✅ 购物车数据已更新:', items.value)
        } else {
          items.value = []
        }
      }
    } catch (error) {
      console.error('❌ 获取购物车失败:', error)
      // 如果API失败，使用本地数据
    }
  }

  // 添加商品到购物车
  async function addItem(product, quantity = 1) {
    try {
      const response = await axios.post(`${API_BASE}/cart/add`, {
        productId: product.id,
        quantity: quantity,
        specifications: {} // 可以后续扩展规格选择
      }, {
        headers: getAuthHeaders()
      })
      
      if (response.data.success) {
        console.log('✅ 商品已添加到购物车')
        // 成功后刷新购物车
        await fetchCart()
      }
    } catch (error) {
      console.error('❌ 添加到购物车失败:', error)
      // 降级处理：使用本地存储
      const existingItem = items.value.find(item => item.id === product.id)
      
      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        items.value.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: quantity
        })
      }
    }
  }

  // 移除商品
  async function removeItem(productId) {
    try {
      const response = await axios.delete(`${API_BASE}/cart/remove`, {
        headers: getAuthHeaders(),
        data: { productId: productId }
      })
      
      if (response.data.success) {
        await fetchCart()
        console.log('✅ 商品已从购物车移除')
      }
    } catch (error) {
      console.error('❌ 移除商品失败:', error)
      // 降级处理：本地移除
      const index = items.value.findIndex(item => item.id === productId)
      if (index > -1) {
        items.value.splice(index, 1)
      }
    }
  }

  // 更新数量
  async function updateQuantity(productId, quantity) {
    try {
      if (quantity <= 0) {
        await removeItem(productId)
        return
      }
      
      const response = await axios.put(`${API_BASE}/cart/update`, {
        productId: productId,
        quantity: quantity
      }, {
        headers: getAuthHeaders()
      })
      
      if (response.data.success) {
        await fetchCart()
        console.log('✅ 商品数量已更新')
      }
    } catch (error) {
      console.error('❌ 更新数量失败:', error)
      // 降级处理：本地更新
      const item = items.value.find(item => item.id === productId)
      if (item) {
        if (quantity <= 0) {
          removeItem(productId)
        } else {
          item.quantity = quantity
        }
      }
    }
  }

  // 清空购物车
  async function clearCart() {
    try {
      const response = await axios.delete(`${API_BASE}/cart/clear`, {
        headers: getAuthHeaders()
      })
      
      if (response.data.success) {
        items.value = []
        console.log('✅ 购物车已清空')
      }
    } catch (error) {
      console.error('❌ 清空购物车失败:', error)
      // 降级处理：本地清空
      items.value = []
    }
  }

  return {
    items,
    itemCount,
    totalPrice,
    fetchCart,
    addItem,
    removeItem,
    updateQuantity,
    clearCart
  }
})