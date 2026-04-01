import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

export const useAddressesStore = defineStore('addresses', () => {
  // 地址列表
  const addresses = ref([])
  
  // 测试用户token（和其他store使用相同的token）
  const testToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODU5Nzg5NGZlYTQ1Yjc3NGUzNTAwNzkiLCJpYXQiOjE3NTA2OTQzNTcsImV4cCI6MTc1MTI5OTE1NywiYXVkIjoiYWdyb2NoYWluLXVzZXJzIiwiaXNzIjoiYWdyb2NoYWluLXBsYXRmb3JtIn0.AaE-qmCXJvilIOv0sN8E9jNrAfcuSMrUQtCL3WrXDCA'

  // 计算地址数量
  const addressCount = computed(() => {
    return addresses.value.length
  })

  // 获取默认地址
  const defaultAddress = computed(() => {
    return addresses.value.find(address => address.isDefault) || null
  })

  // API基础配置
  const API_BASE = 'http://localhost:3001/api'
  const getAuthHeaders = () => ({
    'Authorization': `Bearer ${testToken}`,
    'Content-Type': 'application/json'
  })

  // 从后端获取地址列表
  async function fetchAddresses() {
    try {
      const response = await axios.get(`${API_BASE}/addresses`, {
        headers: getAuthHeaders()
      })
      
      console.log('📍 后端地址数据:', response.data)
      
      if (response.data.success) {
        console.log('🔄 更新前addresses.value长度:', addresses.value.length)
        addresses.value = response.data.data.addresses
        console.log('✅ 地址数据已更新:', addresses.value)
        console.log('🔄 更新后addresses.value长度:', addresses.value.length)
        console.log('🔄 addresses是否为响应式:', addresses.value.__v_isRef)
      } else {
        addresses.value = []
      }
    } catch (error) {
      console.error('❌ 获取地址列表失败:', error)
      addresses.value = []
    }
  }

  // 添加新地址
  async function addAddress(addressData) {
    try {
      const response = await axios.post(`${API_BASE}/addresses`, addressData, {
        headers: getAuthHeaders()
      })
      
      if (response.data.success) {
        console.log('✅ 地址添加成功')
        // 成功后刷新地址列表
        await fetchAddresses()
        return true
      }
    } catch (error) {
      console.error('❌ 添加地址失败:', error)
      // 返回具体的错误信息
      if (error.response?.data?.message) {
        throw new Error(error.response.data.message)
      }
      throw new Error('添加地址失败，请重试')
    }
  }

  // 更新地址
  async function updateAddress(addressId, addressData) {
    try {
      const response = await axios.put(`${API_BASE}/addresses/${addressId}`, addressData, {
        headers: getAuthHeaders()
      })
      
      if (response.data.success) {
        console.log('✅ 地址更新成功')
        // 成功后刷新地址列表
        await fetchAddresses()
        return true
      }
    } catch (error) {
      console.error('❌ 更新地址失败:', error)
      // 返回具体的错误信息
      if (error.response?.data?.message) {
        throw new Error(error.response.data.message)
      }
      throw new Error('更新地址失败，请重试')
    }
  }

  // 删除地址
  async function deleteAddress(addressId) {
    try {
      const response = await axios.delete(`${API_BASE}/addresses/${addressId}`, {
        headers: getAuthHeaders()
      })
      
      if (response.data.success) {
        console.log('✅ 地址删除成功')
        // 成功后刷新地址列表
        await fetchAddresses()
        return true
      }
    } catch (error) {
      console.error('❌ 删除地址失败:', error)
      throw new Error('删除地址失败，请重试')
    }
  }

  // 设为默认地址
  async function setDefaultAddress(addressId) {
    try {
      const response = await axios.put(`${API_BASE}/addresses/${addressId}/default`, {}, {
        headers: getAuthHeaders()
      })
      
      if (response.data.success) {
        console.log('✅ 默认地址设置成功')
        // 成功后刷新地址列表
        await fetchAddresses()
        return true
      }
    } catch (error) {
      console.error('❌ 设置默认地址失败:', error)
      throw new Error('设置默认地址失败，请重试')
    }
  }

  // 获取默认地址（从服务器）
  async function fetchDefaultAddress() {
    try {
      const response = await axios.get(`${API_BASE}/addresses/default`, {
        headers: getAuthHeaders()
      })
      
      if (response.data.success) {
        return response.data.data.address
      }
    } catch (error) {
      console.error('❌ 获取默认地址失败:', error)
      // 如果没有默认地址，返回null
      if (error.response?.status === 404) {
        return null
      }
      throw new Error('获取默认地址失败')
    }
    return null
  }

  // 根据ID查找地址
  function findAddressById(addressId) {
    return addresses.value.find(address => address._id === addressId) || null
  }

  // 验证地址数据
  function validateAddress(addressData) {
    const errors = []
    
    if (!addressData.name || !addressData.name.trim()) {
      errors.push('收货人姓名不能为空')
    }
    
    if (!addressData.phone || !addressData.phone.trim()) {
      errors.push('联系电话不能为空')
    } else if (!/^1[3-9]\d{9}$/.test(addressData.phone)) {
      errors.push('请输入有效的手机号码')
    }
    
    if (!addressData.fullAddress || !addressData.fullAddress.trim()) {
      errors.push('详细地址不能为空')
    }
    
    return errors
  }

  // 清空地址列表（用于退出登录等场景）
  function clearAddresses() {
    addresses.value = []
  }

  return {
    addresses,
    addressCount,
    defaultAddress,
    fetchAddresses,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    fetchDefaultAddress,
    findAddressById,
    validateAddress,
    clearAddresses
  }
})
