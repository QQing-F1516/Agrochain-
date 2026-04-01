import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

export const useFavoritesStore = defineStore('favorites', () => {
  // 收藏商品列表
  const favorites = ref([])
  
  // 测试用户token（和购物车使用相同的token）
  const testToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODU5Nzg5NGZlYTQ1Yjc3NGUzNTAwNzkiLCJpYXQiOjE3NTA2OTQzNTcsImV4cCI6MTc1MTI5OTE1NywiYXVkIjoiYWdyb2NoYWluLXVzZXJzIiwiaXNzIjoiYWdyb2NoYWluLXBsYXRmb3JtIn0.AaE-qmCXJvilIOv0sN8E9jNrAfcuSMrUQtCL3WrXDCA'

  // 计算收藏商品数量
  const favoriteCount = computed(() => {
    return favorites.value.length
  })

  // API基础配置
  const API_BASE = 'http://localhost:3001/api'
  const getAuthHeaders = () => ({
    'Authorization': `Bearer ${testToken}`,
    'Content-Type': 'application/json'
  })

  // 从后端获取收藏列表
  async function fetchFavorites() {
    try {
      const response = await axios.get(`${API_BASE}/favorites`, {
        headers: getAuthHeaders()
      })
      
      console.log('❤️ 后端收藏数据:', response.data)
      
      if (response.data.success) {
        const favoritesData = response.data.data.favorites
        if (favoritesData) {
          // 转换后端数据格式为前端格式
          favorites.value = favoritesData.map(favorite => ({
            id: favorite.productId.id,
            name: favorite.productId.name,
            price: favorite.productId.price,
            image: favorite.productId.image,
            description: favorite.productId.description,
            category: favorite.productId.category,
            createdAt: favorite.createdAt
          }))
          console.log('✅ 收藏数据已更新:', favorites.value)
        } else {
          favorites.value = []
        }
      }
    } catch (error) {
      console.error('❌ 获取收藏列表失败:', error)
      favorites.value = []
    }
  }

  // 添加商品到收藏夹
  async function addToFavorites(product) {
    try {
      const response = await axios.post(`${API_BASE}/favorites`, {
        productId: product.id
      }, {
        headers: getAuthHeaders()
      })
      
      if (response.data.success) {
        console.log('✅ 商品已添加到收藏夹')
        // 成功后刷新收藏列表
        await fetchFavorites()
        return true
      }
    } catch (error) {
      console.error('❌ 添加到收藏夹失败:', error)
      if (error.response?.data?.code === 'ALREADY_FAVORITED') {
        console.log('⚠️ 商品已在收藏夹中')
        return false
      }
      return false
    }
  }

  // 从收藏夹移除商品
  async function removeFromFavorites(productId) {
    try {
      const response = await axios.delete(`${API_BASE}/favorites/${productId}`, {
        headers: getAuthHeaders()
      })
      
      if (response.data.success) {
        console.log('✅ 商品已从收藏夹移除')
        // 成功后刷新收藏列表
        await fetchFavorites()
        return true
      }
    } catch (error) {
      console.error('❌ 从收藏夹移除失败:', error)
      return false
    }
  }

  // 检查商品是否已收藏
  async function checkIsFavorited(productId) {
    try {
      const response = await axios.get(`${API_BASE}/favorites/check/${productId}`, {
        headers: getAuthHeaders()
      })
      
      if (response.data.success) {
        return response.data.data.isFavorited
      }
    } catch (error) {
      console.error('❌ 检查收藏状态失败:', error)
      // 降级处理：检查本地数据
      return favorites.value.some(item => item.id === productId)
    }
    return false
  }

  // 切换收藏状态（收藏/取消收藏）
  async function toggleFavorite(product) {
    const isFavorited = await checkIsFavorited(product.id)
    
    if (isFavorited) {
      return await removeFromFavorites(product.id)
    } else {
      return await addToFavorites(product)
    }
  }

  // 清空收藏夹（批量删除）
  async function clearFavorites() {
    try {
      // 遍历所有收藏商品，逐个删除
      const deletePromises = favorites.value.map(item => 
        removeFromFavorites(item.id)
      )
      
      await Promise.all(deletePromises)
      favorites.value = []
      console.log('✅ 收藏夹已清空')
    } catch (error) {
      console.error('❌ 清空收藏夹失败:', error)
    }
  }

  return {
    favorites,
    favoriteCount,
    fetchFavorites,
    addToFavorites,
    removeFromFavorites,
    checkIsFavorited,
    toggleFavorite,
    clearFavorites
  }
})
