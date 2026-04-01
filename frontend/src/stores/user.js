import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { isAuthenticated, getCurrentUser, clearAuth } from '@/utils/auth'

export const useUserStore = defineStore('user', () => {
  // 用户基本信息
  const userInfo = ref({
    id: 1,
    username: '王小明',
    memberType: '普通会员',
    phone: '138****8000',
    email: 'wang****@example.com',
    gender: '男',
    birthDate: '1990-01-01',
    bio: '喜欢健康有机的特产，关注区块链技术发展，期待更多区块链应用。',
    avatar: '/src/assets/images/用户2.jpg',
    walletAddress: '0x7F9d8Fb3bf6c0ea52ca5c5B87c3D3268E6A4d70A',
    blockchainLevel: 'Lv.3',
    levelProgress: 75,
    currentPoints: 750,
    nextLevelPoints: 1000,
    joinTime: '2023年3月15日',
    nodeStatus: ['共识节点参与者', '治理代币持有者'],
    trustScore: 92.5,
    trustLevel: '优秀',
    realName: '王小明',
    achievements: [
      { id: 1, name: '首单达成', icon: 'ri-trophy-line', class: 'bg-primary' },
      { id: 2, name: '溯源达人', icon: 'ri-links-line', class: 'bg-success' },
      { id: 3, name: '社区贡献者', icon: 'ri-community-line', class: 'bg-info' },
      { id: 4, name: '代币收藏者', icon: 'ri-coin-line', class: 'bg-warning' },
      { id: 5, name: '早期用户', icon: 'ri-user-star-line', class: 'bg-secondary' }
    ]
  })

  // 用户订单
  const orders = ref([])

  // 收藏商品
  const favoriteProducts = ref([
    {
      id: 1,
      name: '山竹',
      description: '"热带果后"山竹，清甜多汁的盛夏佳果，消暑解腻的首选',
      price: 28.00,
      image: '/src/assets/images/山竹.jpg',
      addTime: '2023-09-10'
    },
    {
      id: 2,
      name: '西瓜',
      description: '甘甜多汁的盛夏佳果，消暑解腻的首选',
      price: 18.00,
      image: '/src/assets/images/西瓜.jpg',
      addTime: '2023-09-08'
    },
    {
      id: 3,
      name: '橙子',
      description: '多汁味甜营养丰富，柑橘家族的明星产品',
      price: 12.00,
      image: '/src/assets/images/橙子.jpg',
      addTime: '2023-09-05'
    },
    {
      id: 4,
      name: '椰子',
      description: '纯绿色，无污染，无添加，原生态椰子',
      price: 35.00,
      image: '/src/assets/images/椰子.jpg',
      addTime: '2023-09-03'
    },
    {
      id: 5,
      name: '芒果',
      description: '天然有机种植，果肉饱满香甜',
      price: 35.00,
      image: '/src/assets/images/芒果.jpg',
      addTime: '2023-09-01'
    }
  ])

  // 收货地址
  const addresses = ref([
    {
      id: 1,
      name: '王小明',
      phone: '138****8000',
      fullAddress: '海南省三亚市中心广场附近三亚小区3栋2单元501室',
      tag: '',
      isDefault: true
    },
    {
      id: 2,
      name: '王小明(公司)',
      phone: '138****8000',
      fullAddress: '海南省三亚市吉利集团',
      tag: '公司',
      isDefault: false
    },
    {
      id: 3,
      name: '王小明(学校)',
      phone: '138****8000',
      fullAddress: '海南省三亚市三亚学院盛学学院',
      tag: '学校',
      isDefault: false
    },
    {
      id: 4,
      name: '李晓',
      phone: '152****7888',
      fullAddress: '海南省海口市秀英区南海大道C栋145-21室',
      tag: '',
      isDefault: false
    },
    {
      id: 5,
      name: '张作霖',
      phone: '165****1452',
      fullAddress: '吉林省四平市英雄大路辞放大街101-236号楼',
      tag: '',
      isDefault: false
    }
  ])

  // 区块链资产
  const blockchainAssets = ref({
    zltBalance: 2458.36,
    zltPrice: 1.00,
    ethBalance: 0.085,
    ethPrice: 14000.00,
    stakedAmount: 1000,
    incomeHistory: [
      {
        id: 1,
        source: '商品购买返现',
        amount: 12.80,
        date: '2023-09-15',
        status: '已到账'
      },
      {
        id: 2,
        source: '区块链任务奖励',
        amount: 50.00,
        date: '2023-09-10',
        status: '已到账'
      },
      {
        id: 3,
        source: '生态贡献奖励',
        amount: 20.00,
        date: '2023-09-01',
        status: '已到账'
      }
    ],
    nftAssets: [
      {
        id: 1,
        name: '种植认证NFT',
        tokenId: '#203001',
        image: '/src/assets/images/nft1.jpg',
        quantity: 1,
        verified: true
      },
      {
        id: 2,
        name: '溯源卫士NFT',
        tokenId: '#L20212A',
        image: '/src/assets/images/nft2.jpg',
        quantity: 1,
        verified: true
      }
    ]
  })

  // 计算属性
  const isLoggedIn = computed(() => {
    return isAuthenticated()
  })

  const currentUser = computed(() => {
    return getCurrentUser()
  })

  const totalOrderAmount = computed(() => {
    return orders.value.reduce((total, order) => total + order.totalAmount, 0)
  })

  const totalFavorites = computed(() => {
    return favoriteProducts.value.length
  })

  const defaultAddress = computed(() => {
    return addresses.value.find(addr => addr.isDefault)
  })

  const totalAssetValue = computed(() => {
    const zltValue = blockchainAssets.value.zltBalance * blockchainAssets.value.zltPrice
    const ethValue = blockchainAssets.value.ethBalance * blockchainAssets.value.ethPrice
    return zltValue + ethValue
  })

  // 方法
  function updateUserInfo(newInfo) {
    userInfo.value = { ...userInfo.value, ...newInfo }
  }

  function addOrder(order) {
    orders.value.unshift({
      ...order,
      id: Date.now(),
      createTime: new Date().toLocaleString('zh-CN')
    })
  }

  function updateOrderStatus(orderId, status) {
    const order = orders.value.find(o => o.id === orderId)
    if (order) {
      order.status = status
    }
  }

  function addToFavorites(product) {
    const exists = favoriteProducts.value.find(p => p.id === product.id)
    if (!exists) {
      favoriteProducts.value.unshift({
        ...product,
        addTime: new Date().toLocaleDateString('zh-CN')
      })
      return true
    }
    return false
  }

  function removeFromFavorites(productId) {
    const index = favoriteProducts.value.findIndex(p => p.id === productId)
    if (index > -1) {
      favoriteProducts.value.splice(index, 1)
      return true
    }
    return false
  }

  function addAddress(address) {
    const newAddress = {
      ...address,
      id: Date.now()
    }
    
    // 如果设为默认地址，取消其他地址的默认状态
    if (newAddress.isDefault) {
      addresses.value.forEach(addr => {
        addr.isDefault = false
      })
    }
    
    addresses.value.push(newAddress)
    return newAddress
  }

  function updateAddress(addressId, updatedAddress) {
    const index = addresses.value.findIndex(addr => addr.id === addressId)
    if (index > -1) {
      // 如果设为默认地址，取消其他地址的默认状态
      if (updatedAddress.isDefault) {
        addresses.value.forEach(addr => {
          if (addr.id !== addressId) {
            addr.isDefault = false
          }
        })
      }
      
      addresses.value[index] = { ...addresses.value[index], ...updatedAddress }
      return true
    }
    return false
  }

  function deleteAddress(addressId) {
    const index = addresses.value.findIndex(addr => addr.id === addressId)
    if (index > -1) {
      addresses.value.splice(index, 1)
      return true
    }
    return false
  }

  function setDefaultAddress(addressId) {
    addresses.value.forEach(addr => {
      addr.isDefault = addr.id === addressId
    })
  }

  function updateBlockchainAssets(assets) {
    blockchainAssets.value = { ...blockchainAssets.value, ...assets }
  }

  function addIncomeRecord(record) {
    blockchainAssets.value.incomeHistory.unshift({
      ...record,
      id: Date.now(),
      date: new Date().toLocaleDateString('zh-CN')
    })
  }

  function login(loginInfo) {
    userInfo.value = { ...userInfo.value, ...loginInfo, isLoggedIn: true }
  }

  function logout() {
    clearAuth() // 清除localStorage中的登录信息
  }

  function isProductFavorited(productId) {
    return favoriteProducts.value.some(p => p.id === productId)
  }

  return {
    // 状态
    userInfo,
    orders,
    favoriteProducts,
    addresses,
    blockchainAssets,
    
    // 计算属性
    totalOrderAmount,
    totalFavorites,
    defaultAddress,
    totalAssetValue,
    
    // 方法
    updateUserInfo,
    addOrder,
    updateOrderStatus,
    addToFavorites,
    removeFromFavorites,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    updateBlockchainAssets,
    addIncomeRecord,
    login,
    logout,
    isProductFavorited
  }
})
