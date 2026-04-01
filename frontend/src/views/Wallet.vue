<template>
  <div class="wallet-container">
    <div class="container mt-5">
      <div class="row">
        <!-- 左侧用户菜单 -->
        <div class="col-md-3 mb-4">
          <div class="card">
            <div class="card-body-ltb">
              <div class="text-center mb-4">
                <img src="@/assets/images/用户2.jpg" class="rounded-circle" width="80" height="80" alt="用户头像">
                <h5 class="mt-3 mb-0">{{ userInfo.username || '加载中...' }}</h5>
                <p class="text-muted small">{{ userInfo.memberType || '普通会员' }}</p>
              </div>
              
              <div class="list-group list-group-flush">
                <router-link to="/user" class="list-group-item list-group-item-action d-flex align-items-center">
                  <i class="ri-user-3-line me-3"></i> 个人中心
                </router-link>
                <router-link to="/wallet" class="list-group-item list-group-item-action d-flex align-items-center active">
                  <i class="ri-wallet-3-line me-3"></i> 我的钱包
                </router-link>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 右侧钱包内容 -->
        <div class="col-md-9">
          <div class="card mb-4">
            <div class="card-body p-4">
              <h2 class="fw-bold mb-4"><i class="ri-wallet-3-line me-2"></i> 我的区块链钱包</h2>
              
              <!-- 钱包概览 -->
              <div class="row">
                <div class="col-md-6">
                  <div class="d-flex align-items-center mb-3">
                    <h5 class="m-0 me-3">钱包地址:</h5>
                    <div class="d-flex align-items-center">
                      <code class="me-2 me-2-address">0x7F9...4d70A</code>
                      <button class="btn btn-sm btn-outline-secondary" title="复制地址" @click="copyAddress">
                        <i class="ri-file-copy-line"></i>
                      </button>
                    </div>
                  </div>
                  <p class="text-muted small">完整地址: 0x7F9d8Fb3bf6c0ea52ca5c5B87c3D3268E6A4d70A</p>
                </div>
                <div class="col-md-6 text-md-end">
                  <button class="btn btn-outline-primary">
                    <i class="ri-download-line me-1"></i> 导出私钥
                  </button>
                  <button class="btn btn-primary ms-2">
                    <i class="ri-refresh-line me-1"></i> 刷新余额
                  </button>
                </div>
              </div>
              
              <!-- 余额卡片 -->
              <div class="row mt-4">
                <div class="col-md-6 mb-4">
                  <div class="card bg-primary text-white">
                    <div class="card-body p-4">
                      <div class="d-flex justify-content-between align-items-center mb-3">
                        <h5 class="m-0">我的ZLT代币</h5>
                      </div>
                      <h2 class="fw-bold mb-3">2,458.36 ZLT</h2>
                      <div class="d-flex justify-content-between">
                        <span>约合: ¥2,458.36</span>
                        <span>1 ZLT = ¥1.00</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div class="col-md-6 mb-4">
                  <div class="card bg-secondary text-white">
                    <div class="card-body p-4">
                      <div class="d-flex justify-content-between align-items-center mb-3">
                        <h5 class="m-0">我的ETH</h5>
                      </div>
                      <h2 class="fw-bold mb-3">0.085 ETH</h2>
                      <div class="d-flex justify-content-between">
                        <span>约合: ¥1,190.00</span>
                        <span>1 ETH = ¥14,000.00</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- 操作按钮 -->
              <div class="row mt-2 mb-4">
                <div class="col-12">
                  <div class="d-flex flex-wrap gap-2">
                    <button class="btn btn-outline-primary">
                      <i class="ri-arrow-down-line me-1"></i> 充值
                    </button>
                    <button class="btn btn-outline-primary">
                      <i class="ri-arrow-up-line me-1"></i> 提现
                    </button>
                    <button class="btn btn-outline-primary">
                      <i class="ri-exchange-line me-1"></i> 转账
                    </button>
                    <button class="btn btn-outline-primary">
                      <i class="ri-swap-line me-1"></i> 兑换
                    </button>
                    <button class="btn btn-outline-primary">
                      <i class="ri-wallet-3-line me-1"></i> 连接外部钱包
                    </button>
                  </div>
                </div>
              </div>
              
              <!-- 钱包使用说明 -->
              <div class="alert alert-info" role="alert">
                <h5 class="alert-heading"><i class="ri-information-line me-2"></i> 钱包使用提示</h5>
                <p>ZLT代币是我们平台内的通证，可用于购买商品、参与活动和获取奖励。</p>
                <hr>
                <p class="mb-0">请妥善保管您的私钥和助记词，我们不会以任何理由向您索要这些信息。</p>
              </div>
            </div>
          </div>
          
          <!-- 交易记录 -->
          <div class="card">
            <div class="card-body p-4">
              <div class="d-flex justify-content-between align-items-center mb-4">
                <h3 class="fw-bold m-0">交易记录</h3>
                <div class="dropdown">
                  <button class="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
                    所有交易
                  </button>
                  <ul class="dropdown-menu">
                    <li><a class="dropdown-item" href="#">所有交易</a></li>
                    <li><a class="dropdown-item" href="#">充值记录</a></li>
                    <li><a class="dropdown-item" href="#">提现记录</a></li>
                    <li><a class="dropdown-item" href="#">转账记录</a></li>
                    <li><a class="dropdown-item" href="#">购物消费</a></li>
                  </ul>
                </div>
              </div>
              
              <div class="table-responsive">
                <table class="table table-hover">
                  <thead>
                    <tr class="align-middle">
                      <th scope="col">交易类型</th>
                      <th scope="col">金额</th>
                      <th scope="col">状态</th>
                      <th scope="col">交易时间</th>
                      <th scope="col">交易哈希</th>
                      <th class="caozuo" scope="col">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="align-middle" v-for="transaction in transactions" :key="transaction.id">
                      <td>
                        <div class="d-flex align-items-center">
                          <div :class="getTransactionIconClass(transaction.type)" class="p-2 rounded-circle me-2">
                          </div>
                          <span>{{ transaction.typeName }}</span>
                        </div>
                      </td>
                      <td :class="getAmountClass(transaction.type)">{{ transaction.amount }}</td>
                      <td><span class="badge bg-success">成功</span></td>
                      <td>{{ transaction.time }}</td>
                      <td>
                        <span class="d-inline-block text-truncate" style="max-width: 120px;">
                          {{ transaction.hash }}
                        </span>
                      </td>
                      <td><a href="#" class="btn btn-sm btn-outline-secondary">查看</a></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <!-- 分页 -->
              <nav aria-label="交易记录分页" class="mt-4">
                <ul class="pagination justify-content-center">
                  <li class="page-item disabled">
                    <a class="page-link" href="#" tabindex="-1" aria-disabled="true">上一页</a>
                  </li>
                  <li class="page-item active"><a class="page-link" href="#">1</a></li>
                  <li class="page-item"><a class="page-link" href="#">2</a></li>
                  <li class="page-item"><a class="page-link" href="#">3</a></li>
                  <li class="page-item">
                    <a class="page-link" href="#">下一页</a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import axios from 'axios'

export default {
  name: 'Wallet',
  setup() {
    // API配置
    const API_BASE = 'http://localhost:3001/api'
    const testToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODU5Nzg5NGZlYTQ1Yjc3NGUzNTAwNzkiLCJpYXQiOjE3NTA2OTQzNTcsImV4cCI6MTc1MTI5OTE1NywiYXVkIjoiYWdyb2NoYWluLXVzZXJzIiwiaXNzIjoiYWdyb2NoYWluLXBsYXRmb3JtIn0.AaE-qmCXJvilIOv0sN8E9jNrAfcuSMrUQtCL3WrXDCA'

    // 用户信息
    const userInfo = ref({
      username: '',
      memberType: ''
    })

    // 钱包数据
    const walletAddress = ref('0x7F9d8Fb3bf6c0ea52ca5c5B87c3D3268E6A4d70A')
    const transactions = ref([
        {
          id: 1,
          type: 'recharge',
          typeName: '充值',
          amount: '+500 ZLT',
          time: '2023-09-15 14:30:22',
          hash: '0x7a9d...5e21'
        },
        {
          id: 2,
          type: 'purchase',
          typeName: '购物消费',
          amount: '-128 ZLT',
          time: '2023-09-12 10:15:45',
          hash: '0x3b5c...8f19'
        },
        {
          id: 3,
          type: 'recharge',
          typeName: '充值',
          amount: '+0.05 ETH',
          time: '2023-09-08 09:45:12',
          hash: '0x4e2a...7b32'
        },
        {
          id: 4,
          type: 'exchange',
          typeName: '兑换',
          amount: '0.02 ETH → 280 ZLT',
          time: '2023-09-05 16:20:33',
          hash: '0x9f1d...3c45'
        },
        {
          id: 5,
          type: 'transfer',
          typeName: '转账',
          amount: '-200 ZLT',
          time: '2023-08-29 11:10:18',
          hash: '0x2d7b...9a54'
        }
      ])

    // 获取用户信息
    const fetchUserProfile = async () => {
      try {
        console.log('🔄 获取用户信息...')
        
        const response = await axios.get(`${API_BASE}/users/profile`, {
          headers: {
            'Authorization': `Bearer ${testToken}`,
            'Content-Type': 'application/json'
          }
        })

        if (response.data.success) {
          const user = response.data.data.user
          console.log('✅ 用户信息获取成功:', user)
          
          // 更新用户信息
          userInfo.value = {
            username: user.username || '',
            memberType: user.level || '普通会员'
          }
        } else {
          console.error('❌ 获取用户信息失败:', response.data.message)
        }
      } catch (error) {
        console.error('❌ 获取用户信息错误:', error)
      }
    }

    // 方法
    const copyAddress = () => {
      navigator.clipboard.writeText(walletAddress.value)
        .then(() => {
          alert('钱包地址已复制到剪贴板')
        })
        .catch(err => {
          console.error('复制失败:', err)
        })
    }

    const getTransactionIconClass = (type) => {
      switch(type) {
        case 'recharge':
          return 'bg-success-subtle'
        case 'purchase':
          return 'bg-danger-subtle'
        case 'exchange':
          return 'bg-info-subtle'
        case 'transfer':
          return 'bg-warning-subtle'
        default:
          return 'bg-secondary-subtle'
      }
    }

    const getAmountClass = (type) => {
      if (type === 'recharge') {
        return 'text-success'
      } else if (type === 'purchase' || type === 'transfer') {
        return 'text-danger'
      }
      return ''
    }

    // 组件挂载时获取用户信息
    onMounted(() => {
      fetchUserProfile()
    })

    return {
      userInfo,
      walletAddress,
      transactions,
      copyAddress,
      getTransactionIconClass,
      getAmountClass
    }
  }
}
</script>

<style scoped>
.wallet-container {
  min-height: 100vh;
  background-color: #f8f9fa;
}

.caozuo {
  width: 84px;
  text-align: center;
}

/* .list-group-item.active {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
} */

.card-body {
  padding: 1.5rem;
}

.bg-success-subtle {
  background-color: rgba(25, 135, 84, 0.1);
}

.bg-danger-subtle {
  background-color: rgba(220, 53, 69, 0.1);
}

.bg-info-subtle {
  background-color: rgba(13, 202, 240, 0.1);
}

.bg-warning-subtle {
  background-color: rgba(255, 193, 7, 0.1);
}

.text-success {
  color: #198754 !important;
}

.text-danger {
  color: #dc3545 !important;
}

.dropdown-toggle::after {
  margin-left: 0.5em;
}

.table th {
  border-top: none;
  font-weight: 600;
  color: #495057;
}

.pagination .page-link {
  color: var(--primary-color);
  border-color: #dee2e6;
}

/* .pagination .page-item.active .page-link {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
} */

.router-link-active {
  color: white !important;
}

.me-2-address {
  height: 15px;
  line-height: 17px;
}

.card-body-ltb {
  padding: 15px !important;
}

@media (max-width: 768px) {
  .d-flex.flex-wrap.gap-2 {
    flex-direction: column;
  }
  
  .d-flex.flex-wrap.gap-2 .btn {
    margin-bottom: 0.5rem;
  }
}
</style>