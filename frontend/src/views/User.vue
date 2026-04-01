<template>
  <div>
    <!-- 页面主体 -->
    <div class="container mt-5-ltb">
      <div class="row">
        <!-- 左侧用户菜单 -->
        <div class="col-md-3 mb-4">
          <div class="card">
            <div class="card-body">
              <div class="text-center mb-4">
                <img :src="userInfo.avatar" class="rounded-circle" width="80" height="80" alt="用户头像">
                <h5 class="mt-3 mb-0">{{ userInfo.username }}</h5>
                <p class="text-muted small">{{ userInfo.memberType }}</p>
                <div class="blockchain-badge mt-2">
                  <i class="ri-link-m"></i> 区块链认证用户
                </div>
              </div>

              <div class="list-group list-group-flush">
                <a href="#personal-info" class="list-group-item list-group-item-action d-flex align-items-center"
                  :class="{ active: activeTab === 'personal-info' }" @click="setActiveTab('personal-info')">
                  <i class="ri-user-3-line me-3 me-3-new"></i> 个人信息
                </a>
                <a href="#my-orders" class="list-group-item list-group-item-action d-flex align-items-center"
                  :class="{ active: activeTab === 'my-orders' }" @click="setActiveTab('my-orders')">
                  <i class="ri-file-list-3-line me-3 me-3-new"></i> 我的订单
                </a>
                <a href="#my-favorites" class="list-group-item list-group-item-action d-flex align-items-center"
                  :class="{ active: activeTab === 'my-favorites' }" @click="setActiveTab('my-favorites')">
                  <i class="ri-heart-3-line me-3 me-3-new"></i> 我的收藏
                </a>
                <a href="#shipping-address" class="list-group-item list-group-item-action d-flex align-items-center"
                  :class="{ active: activeTab === 'shipping-address' }" @click="setActiveTab('shipping-address')">
                  <i class="ri-map-pin-line me-3 me-3-new"></i> 收货地址
                </a>
                <a href="#account-security" class="list-group-item list-group-item-action d-flex align-items-center"
                  :class="{ active: activeTab === 'account-security' }" @click="setActiveTab('account-security')">
                  <i class="ri-shield-keyhole-line me-3 me-3-new"></i> 账户安全
                </a>
                <a href="#blockchain-assets" class="list-group-item list-group-item-action d-flex align-items-center"
                  :class="{ active: activeTab === 'blockchain-assets' }" @click="setActiveTab('blockchain-assets')">
                  <i class="ri-copper-coin-line me-3 me-3-new"></i> 区块链资产
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧内容区域 -->
        <div class="col-md-9">
          <!-- 个人信息 -->
          <div v-show="activeTab === 'personal-info'" class="tab-content-panel">
            <div class="card mb-4">
              <div class="card-header bg-white">
                <h4 class="mb-0">个人信息</h4>
              </div>
              <div class="card-body">
                <form @submit.prevent="updatePersonalInfo">
                  <div class="row mb-3">
                    <label for="username" class="col-sm-3 col-form-label">用户名</label>
                    <div class="col-sm-9">
                      <input type="text" class="form-control" id="username" v-model="userInfo.username">
                    </div>
                  </div>
                  <div class="row mb-3">
                    <label for="phone" class="col-sm-3 col-form-label">手机号</label>
                    <div class="col-sm-9">
                      <input type="tel" class="form-control" id="phone" v-model="userInfo.phone">
                    </div>
                  </div>
                  <div class="row mb-3">
                    <label for="email" class="col-sm-3 col-form-label">邮箱</label>
                    <div class="col-sm-9">
                      <input type="email" class="form-control" id="email" v-model="userInfo.email">
                    </div>
                  </div>
                  <div class="row mb-3">
                    <label for="gender" class="col-sm-3 col-form-label">性别</label>
                    <div class="col-sm-9">
                      <select class="form-select" id="gender" v-model="userInfo.gender">
                        <option value="male">男</option>
                        <option value="female">女</option>
                        <option value="other">其他</option>
                      </select>
                    </div>
                  </div>
                  <div class="row mb-3">
                    <label for="birth" class="col-sm-3 col-form-label">出生日期</label>
                    <div class="col-sm-9">
                      <input type="date" class="form-control" id="birth" v-model="userInfo.birthDate">
                    </div>
                  </div>
                  <div class="row mb-3">
                    <label for="bio" class="col-sm-3 col-form-label">个人简介</label>
                    <div class="col-sm-9">
                      <textarea class="form-control" id="bio" rows="3" v-model="userInfo.bio"></textarea>
                    </div>
                  </div>

                  <!-- 区块链相关字段 -->
                  <div class="row mb-3">
                    <label for="wallet-address" class="col-sm-3 col-form-label">钱包地址</label>
                    <div class="col-sm-9">
                      <div class="input-group">
                        <input type="text" class="form-control" id="wallet-address" :value="userInfo.walletAddress"
                          readonly>
                        <button class="btn btn-outline-secondary" type="button" @click="copyWalletAddress" title="复制地址">
                          <i class="ri-file-copy-line"></i>
                        </button>
                      </div>
                      <div class="form-text">您的区块链钱包地址，用于接收代币和参与区块链交易</div>
                    </div>
                  </div>

                  <div class="row mb-3">
                    <label for="blockchain-level" class="col-sm-3 col-form-label">区块链等级</label>
                    <div class="col-sm-9">
                      <div class="d-flex align-items-center">
                        <div class="blockchain-badge me-3">
                          <i class="ri-vip-crown-line me-1"></i> 认证用户 {{ userInfo.blockchainLevel }}
                        </div>
                        <div class="progress flex-grow-1 me-3" style="height: 8px;">
                          <div class="progress-bar bg-primary" role="progressbar"
                            :style="{ width: userInfo.levelProgress + '%' }"></div>
                        </div>
                        <small class="text-muted">{{ userInfo.currentPoints }}/{{ userInfo.nextLevelPoints }} 积分</small>
                      </div>
                      <div class="form-text">通过购买农产品、参与区块链活动获得积分提升等级</div>
                    </div>
                  </div>

                  <div class="row mb-3">
                    <label for="join-time" class="col-sm-3 col-form-label">加入区块链时间</label>
                    <div class="col-sm-9">
                      <input type="text" class="form-control" id="join-time" :value="userInfo.joinTime" readonly>
                      <div class="form-text">您首次参与平台区块链生态的时间</div>
                    </div>
                  </div>

                  <div class="row mb-3">
                    <label for="node-status" class="col-sm-3 col-form-label">节点状态</label>
                    <div class="col-sm-9">
                      <div class="d-flex align-items-center gap-3">
                        <div class="blockchain-badge bg-success bg-opacity-10"
                          v-if="userInfo.nodeStatus.includes('共识节点参与者')">
                          <i class="ri-checkbox-circle-line text-success"></i> 共识节点参与者
                        </div>
                        <div class="blockchain-badge bg-warning bg-opacity-10"
                          v-if="userInfo.nodeStatus.includes('治理代币持有者')">
                          <i class="ri-star-line text-warning"></i> 治理代币持有者
                        </div>
                      </div>
                      <div class="form-text">您当前参与的区块链网络角色和权限</div>
                    </div>
                  </div>

                  <div class="row mb-3">
                    <label for="trust-score" class="col-sm-3 col-form-label">信任评分</label>
                    <div class="col-sm-9">
                      <div class="d-flex align-items-center">
                        <div class="trust-score-display me-3">
                          <span class="score-number">{{ userInfo.trustScore }}</span>
                          <span class="score-total">/100</span>
                        </div>
                        <div class="trust-level">
                          <span class="badge bg-success">{{ userInfo.trustLevel }}</span>
                        </div>
                        <small class="text-muted ms-auto">基于历史交易和社区贡献</small>
                      </div>
                    </div>
                  </div>

                  <div class="row mb-3">
                    <label for="achievements" class="col-sm-3 col-form-label">区块链成就</label>
                    <div class="col-sm-9">
                      <div class="d-flex flex-wrap gap-2">
                        <span v-for="achievement in userInfo.achievements" :key="achievement.id" class="badge"
                          :class="achievement.class">
                          <i :class="achievement.icon"></i> {{ achievement.name }}
                        </span>
                      </div>
                      <div class="form-text">您在平台获得的区块链相关荣誉和成就</div>
                    </div>
                  </div>

                  <div class="alert alert-success" role="alert">
                    <i class="ri-shield-check-line me-2"></i>
                    您的个人信息受区块链保护，仅您本人可以接收修改
                  </div>

                  <div class="text-end">
                    <button type="submit" class="btn btn-success" :disabled="userUpdateLoading">
                      <i v-if="userUpdateLoading" class="ri-loader-line me-1"></i>
                      <i v-else class="ri-save-line me-1"></i> 
                      {{ userUpdateLoading ? '保存中...' : '保存修改' }}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <!-- 我的订单 -->
          <div v-show="activeTab === 'my-orders'" class="tab-content-panel">
            <div class="card">
              <div class="card-header bg-white d-flex justify-content-between align-items-center">
                <h4 class="mb-0">我的订单</h4>
                <div class="d-flex gap-2">
                  <input type="text" class="form-control" placeholder="订单号/商品名称" v-model="orderSearchText"
                    style="width: 200px;">
                  <select class="form-select" v-model="orderStatusFilter" style="width: 120px;">
                    <option value="">订单状态</option>
                    <option value="已支付">已支付</option>
                    <option value="已完成">已完成</option>
                    <option value="已取消">已取消</option>
                  </select>
                </div>
              </div>
              <div class="card-body">
                <div v-if="filteredOrders.length === 0" class="text-center py-5 text-muted">
                  <i class="ri-file-list-line" style="font-size: 3rem;"></i>
                  <p class="mt-3">暂无订单记录</p>
                </div>
                <div v-else>
                  <div v-for="order in filteredOrders" :key="order.id" class="order-item mb-4 p-3 border rounded">
                    <div class="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <strong>订单号：{{ order.orderNumber }}</strong>
                        <span class="text-muted ms-3">{{ order.createTime }}</span>
                      </div>
                      <span class="badge" :class="getOrderStatusClass(order.status)">{{ order.status }}</span>
                    </div>

                    <div v-for="item in order.items" :key="item.id" class="d-flex align-items-center mb-3">
                      <img :src="item.image" class="rounded" width="80" height="80" style="object-fit: cover;">
                      <div class="ms-3 flex-grow-1">
                        <h6 class="mb-1">{{ item.name }}</h6>
                        <p class="text-muted small mb-1">规格：{{ item.spec }}</p>
                        <div class="blockchain-badge small">
                          <i class="ri-link-m"></i> 区块链认证
                        </div>
                      </div>
                      <div class="text-end">
                        <div>数量：{{ item.quantity }}</div>
                        <div class="text-primary fw-bold">金额：¥{{ item.totalPrice.toFixed(2) }}</div>
                      </div>
                    </div>

                    <div class="d-flex justify-content-between align-items-center pt-3 border-top">
                      <div>
                        <strong>共{{ order.totalItems }}件商品 订单总额：¥{{ order.totalAmount.toFixed(2) }}</strong>
                        <span class="text-muted">(含运费：¥{{ (order.shippingFee || 0).toFixed(2) }})</span>
                      </div>
                      <div class="d-flex gap-2">
                        <button class="btn btn-outline-primary btn-sm">
                          <i class="ri-truck-line me-1"></i> 查看物流
                        </button>
                        <button class="btn btn-outline-secondary btn-sm">
                          <i class="ri-file-text-line me-1"></i> 订单详情
                        </button>
                        <button class="btn btn-success btn-sm">
                          <i class="ri-links-line me-1"></i> 区块链溯源
                        </button>
                      </div>
                    </div>
                  </div>

                  <!-- 分页 -->
                  <nav aria-label="订单分页">
                    <ul class="pagination justify-content-center">
                      <li class="page-item">
                        <a class="page-link" href="#" aria-label="Previous">
                          <span aria-hidden="true">上一页</span>
                        </a>
                      </li>
                      <li class="page-item active"><a class="page-link" href="#">1</a></li>
                      <li class="page-item"><a class="page-link" href="#">2</a></li>
                      <li class="page-item"><a class="page-link" href="#">3</a></li>
                      <li class="page-item">
                        <a class="page-link" href="#" aria-label="Next">
                          <span aria-hidden="true">下一页</span>
                        </a>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
          </div>

          <!-- 我的收藏 -->
          <div v-show="activeTab === 'my-favorites'" class="tab-content-panel">
            <div class="card">
              <div class="card-header bg-white d-flex justify-content-between align-items-center">
                <h4 class="mb-0">我的收藏</h4>
                <select class="form-select" v-model="favoriteSortBy" style="width: 120px;">
                  <option value="time">默认排序</option>
                  <option value="price">按价格</option>
                  <option value="name">按名称</option>
                </select>
              </div>
              <div class="card-body">
                <div v-if="sortedFavorites.length === 0" class="text-center py-5 text-muted">
                  <i class="ri-heart-line" style="font-size: 3rem;"></i>
                  <p class="mt-3">暂无收藏商品</p>
                </div>
                <div v-else class="row">
                  <div v-for="product in sortedFavorites" :key="product.id" class="col-md-4 mb-4">
                    <div class="card product-card h-100">
                      <div class="position-relative">
                        <img :src="product.image" class="card-img-top" style="height: 200px; object-fit: cover;">
                        <div class="position-absolute top-0 left-ltb-0 p-2">
                          <div class="blockchain-badge small">
                            <i class="ri-link-m"></i> 区块链认证
                          </div>
                        </div>
                      </div>
                      <div class="card-body d-flex flex-column">
                        <h6 class="card-title">{{ product.name }}</h6>
                        <p class="card-text text-muted small flex-grow-1">{{ product.description }}</p>
                        <div class="d-flex justify-content-between align-items-center">
                          <div class="price">
                            <span class="text-primary fw-bold">¥{{ product.price.toFixed(2) }}</span>
                          </div>
                          <div class="d-flex gap-1">
                            <button class="btn btn-outline-primary btn-sm" @click="viewProduct(product.id)">
                              <i class="ri-eye-line"></i>
                            </button>
                            <button class="btn btn-danger btn-sm" @click="removeFavorite(product.id)">
                              <i class="ri-heart-fill"></i>
                            </button>
                            <button class="btn btn-success btn-sm" @click="addToCart(product)">
                              <i class="ri-shopping-cart-line"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- 分页 -->
                <nav aria-label="收藏分页" v-if="sortedFavorites.length > 0">
                  <ul class="pagination justify-content-center">
                    <li class="page-item">
                      <a class="page-link" href="#" aria-label="Previous">
                        <span aria-hidden="true">上一页</span>
                      </a>
                    </li>
                    <li class="page-item active"><a class="page-link" href="#">1</a></li>
                    <li class="page-item"><a class="page-link" href="#">2</a></li>
                    <li class="page-item">
                      <a class="page-link" href="#" aria-label="Next">
                        <span aria-hidden="true">下一页</span>
                      </a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>

          <!-- 收货地址 -->
          <div v-show="activeTab === 'shipping-address'" class="tab-content-panel">
            <div class="card">
              <div class="card-header bg-white d-flex justify-content-between align-items-center">
                <h4 class="mb-0">我的收货地址 ({{ addressCount }})</h4>
                <div>
                  <button class="btn btn-info btn-sm me-2" @click="debugAddresses">调试地址</button>
                  <button class="btn btn-success" data-bs-toggle="modal" data-bs-target="#addAddressModal">
                    <i class="ri-add-line me-1"></i> 新增地址
                  </button>
                </div>
              </div>
              <div class="card-body">
                <div v-if="!addresses || addresses.length === 0" class="text-center py-5 text-muted">
                  <i class="ri-map-pin-line" style="font-size: 3rem;"></i>
                  <p class="mt-3">暂无收货地址</p>
                </div>
                <div v-else class="row">
                  <div v-for="address in addresses" :key="address._id" class="col-md-6 mb-4">
                    <div class="card address-card h-100">
                      <div class="card-body-ltb">
                        <div class="d-flex justify-content-between align-items-start mb-3">
                          <div class="ltb-address">
                            <h6 class="mb-1">{{ address.name }} {{ address.tag ? `(${address.tag})` : '' }}</h6>
                            <span class="badge bg-primary ltb-mrdz" v-if="address.isDefault">默认地址</span>
                          </div>
                          <div class="dropdown">
                            <button class="btn btn-outline-secondary btn-sm" type="button" data-bs-toggle="dropdown">
                              <i class="ri-more-line"></i>
                            </button>
                            <ul class="dropdown-menu">
                              <li><a class="dropdown-item" href="#" @click="editAddress(address)">编辑</a></li>
                              <li><a class="dropdown-item" href="#" @click="setDefaultAddress(address._id)"
                                  v-if="!address.isDefault">设为默认</a></li>
                              <li><a class="dropdown-item text-danger" href="#"
                                  @click="deleteAddress(address._id)">删除</a></li>
                            </ul>
                          </div>
                        </div>
                        <div class="address-info">
                          <p class="mb-1-ltb"><strong>联系电话：</strong>{{ address.phone }}</p>
                          <p class="mb-0"><strong>收货地址：</strong>{{ address.fullAddress }}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 账户安全 -->
          <div v-show="activeTab === 'account-security'" class="tab-content-panel">
            <div class="card">
              <div class="card-header bg-white">
                <h4 class="mb-0">账户安全</h4>
              </div>
              <div class="card-body">
                <div class="alert alert-success" role="alert">
                  <i class="ri-shield-check-line me-2 me-2-ltb"></i>
                  您的账户已通过区块链技术加密保护，安全级别较高
                </div>

                <div class="security-item d-flex justify-content-between align-items-center py-3 border-bottom">
                  <div>
                    <h6 class="mb-1">登录密码</h6>
                    <p class="text-muted small mb-0">用于登录账户，建议定期修改</p>
                  </div>
                  <button class="btn btn-outline-primary btn-sm">修改</button>
                </div>

                <div class="security-item d-flex justify-content-between align-items-center py-3 border-bottom">
                  <div>
                    <h6 class="mb-1">支付密码</h6>
                    <p class="text-muted small mb-0">用于区块链交易和支付确认，请妥善保管</p>
                  </div>
                  <button class="btn btn-outline-primary btn-sm">修改</button>
                </div>

                <div class="security-item d-flex justify-content-between align-items-center py-3 border-bottom">
                  <div>
                    <h6 class="mb-1">手机绑定</h6>
                    <p class="text-muted small mb-0">已绑定：{{ userInfo.phone }}</p>
                  </div>
                  <button class="btn btn-outline-primary btn-sm">修改</button>
                </div>

                <div class="security-item d-flex justify-content-between align-items-center py-3 border-bottom">
                  <div>
                    <h6 class="mb-1">邮箱绑定</h6>
                    <p class="text-muted small mb-0">已绑定：{{ userInfo.email }}</p>
                  </div>
                  <button class="btn btn-outline-primary btn-sm">修改</button>
                </div>

                <div class="security-item d-flex justify-content-between align-items-center py-3 border-bottom">
                  <div>
                    <h6 class="mb-1">实名认证</h6>
                    <p class="text-muted small mb-0">已认证：{{ userInfo.realName }} (身份信息已加密保存)</p>
                  </div>
                  <span class="badge bg-success">已认证</span>
                </div>

                <div class="security-item d-flex justify-content-between align-items-center py-3">
                  <div>
                    <h6 class="mb-1">区块链钱包管理</h6>
                    <p class="text-muted small mb-0">钱包地址：{{ userInfo.walletAddress.slice(0, 10) }}... (已备份私钥)</p>
                  </div>
                  <button class="btn btn-success btn-sm">管理</button>
                </div>

                <div class="alert alert-warning mt-4" role="alert">
                  <i class="ri-information-line me-2"></i>
                  <strong>安全提示</strong><br>
                  请勿将账户密码、支付密码和私钥泄露给他人。平台工作人员不会以任何理由向您索要密码和私钥。
                </div>
              </div>
            </div>
          </div>

          <!-- 区块链资产 -->
          <div v-show="activeTab === 'blockchain-assets'" class="tab-content-panel">
            <div class="card">
              <div class="card-header bg-white d-flex justify-content-between align-items-center">
                <h4 class="mb-0">区块链资产</h4>
                <button class="btn btn-success">
                  <i class="ri-wallet-line me-1"></i> 前往钱包管理
                </button>
              </div>
              <div class="card-body">
                <!-- 代币余额 -->
                <div class="row mb-4">
                  <div class="col-md-6 mb-3">
                    <div class="card bg-primary text-white">
                      <div class="card-body">
                        <h5 class="card-title">ZLT代币余额</h5>
                        <h2 class="mb-0">{{ blockchainAssets.zltBalance.toFixed(2) }} ZLT</h2>
                        <div class="d-flex justify-content-between mt-2">
                          <small>约合：¥{{ (blockchainAssets.zltBalance * blockchainAssets.zltPrice).toFixed(2) }}</small>
                          <small>1 ZLT = ¥{{ blockchainAssets.zltPrice.toFixed(2) }}</small>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="col-md-6 mb-3">
                    <div class="card bg-secondary text-white">
                      <div class="card-body">
                        <h5 class="card-title">ETH余额</h5>
                        <h2 class="mb-0">{{ blockchainAssets.ethBalance.toFixed(3) }} ETH</h2>
                        <div class="d-flex justify-content-between mt-2">
                          <small>约合：¥{{ (blockchainAssets.ethBalance * blockchainAssets.ethPrice).toFixed(2) }}</small>
                          <small>1 ETH = ¥{{ blockchainAssets.ethPrice.toFixed(2) }}</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- 代币收益 -->
                <div class="card mb-4">
                  <div class="card-header bg-light">
                    <h6 class="mb-0">代币收益</h6>
                  </div>
                  <div class="card-body">
                    <div class="table-responsive">
                      <table class="table table-hover">
                        <thead>
                          <tr>
                            <th>收益来源</th>
                            <th>金额</th>
                            <th>时间</th>
                            <th>状态</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr v-for="income in blockchainAssets.incomeHistory" :key="income.id">
                            <td>{{ income.source }}</td>
                            <td class="text-success">+{{ income.amount.toFixed(2) }} ZLT</td>
                            <td>{{ income.date }}</td>
                            <td><span class="badge bg-success">已到账</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <!-- NFT资产 -->
                <div class="card mb-4">
                  <div class="card-header bg-light">
                    <h6 class="mb-0">NFT资产</h6>
                  </div>
                  <div class="card-body">
                    <div class="row">
                      <div v-for="nft in blockchainAssets.nftAssets" :key="nft.id" class="col-md-6 mb-3">
                        <div class="card">
                          <img :src="nft.image" class="card-img-top" style="height: 200px; object-fit: cover;">
                          <div class="card-body">
                            <h6 class="card-title">{{ nft.name }}</h6>
                            <p class="text-muted small">编号：{{ nft.tokenId }}</p>
                            <div class="d-flex justify-content-between align-items-center">
                              <div>
                                <span class="badge bg-success">已验证</span>
                              </div>
                              <div>
                                <span class="text-muted small">数量：{{ nft.quantity }}</span>
                                <button class="btn btn-outline-primary btn-sm ms-2">查看</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- 区块链活动 -->
                <div class="card">
                  <div class="card-header bg-light d-flex justify-content-between align-items-center">
                    <h6 class="mb-0">区块链活动</h6>
                    <button class="btn btn-primary btn-sm">点击参与</button>
                  </div>
                  <div class="card-body">
                    <div class="activity-item">
                      <h6>农产品共识节点计划</h6>
                      <p class="text-muted small">参与三亚农产品区块链网络的共识节点运行，获得网络奖励和治理权。</p>
                      <div class="progress mb-2">
                        <div class="progress-bar" role="progressbar" style="width: 35%"></div>
                      </div>
                      <div class="d-flex justify-content-between">
                        <small class="text-muted">已质押：{{ blockchainAssets.stakedAmount.toFixed(0) }} ZLT</small>
                        <button class="btn btn-success btn-sm">参与质押</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 新增地址模态框 -->
    <div class="modal fade" id="addAddressModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ editingAddress ? '编辑地址' : '新增收货地址' }}</h5>
            <button type="button" class="btn-close" @click="closeAddressModal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="saveAddress">
              <div class="mb-3">
                <label for="addressName" class="form-label">收货人姓名</label>
                <input type="text" class="form-control" id="addressName" v-model="currentAddress.name" required>
              </div>
              <div class="mb-3">
                <label for="addressPhone" class="form-label">联系电话</label>
                <input type="tel" class="form-control" id="addressPhone" v-model="currentAddress.phone" required>
              </div>
              <div class="mb-3">
                <label for="addressDetail" class="form-label">详细地址</label>
                <textarea class="form-control" id="addressDetail" rows="3" v-model="currentAddress.fullAddress"
                  required></textarea>
              </div>
              <div class="mb-3">
                <label for="addressTag" class="form-label">地址标签（可选）</label>
                <input type="text" class="form-control" id="addressTag" v-model="currentAddress.tag"
                  placeholder="如：家、公司、学校">
              </div>
              <div class="form-check">
                <input class="form-check-input" type="checkbox" id="setDefault" v-model="currentAddress.isDefault">
                <label class="form-check-label" for="setDefault">
                  设为默认地址
                </label>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="closeAddressModal">取消</button>
            <button type="button" class="btn btn-primary" @click="saveAddress">保存</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProductsStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import { useFavoritesStore } from '@/stores/favorites'
import { useAddressesStore } from '@/stores/addresses'
import axios from 'axios'
// import MainLayout from '@/components/Layout/MainLayout.vue'

export default {
  name: 'User',
  components: {
    // MainLayout
  },
  setup() {
    const router = useRouter()
    const productsStore = useProductsStore()
    const cartStore = useCartStore()
    const userStore = useUserStore()
    const favoritesStore = useFavoritesStore()
    const addressesStore = useAddressesStore()

    // 确保addresses数组初始化
    if (!addressesStore.addresses) {
      addressesStore.addresses = []
    }

    // API配置
    const API_BASE = 'http://localhost:3001/api'
    const testToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODU5Nzg5NGZlYTQ1Yjc3NGUzNTAwNzkiLCJpYXQiOjE3NTA2OTQzNTcsImV4cCI6MTc1MTI5OTE1NywiYXVkIjoiYWdyb2NoYWluLXVzZXJzIiwiaXNzIjoiYWdyb2NoYWluLXBsYXRmb3JtIn0.AaE-qmCXJvilIOv0sN8E9jNrAfcuSMrUQtCL3WrXDCA'
    
    // 真实订单数据
    const realOrders = ref([])
    const orderLoading = ref(false)

    // 当前活动标签
    const activeTab = ref('personal-info')

    // 用户信息 - 从后端获取的真实数据
    const userInfo = ref({
      username: '',
      memberType: '普通会员',
      phone: '',
      email: '',
      gender: 'other',
      birthDate: '',
      bio: '',
      avatar: '/src/assets/images/用户2.jpg',
      // 区块链相关字段 - 暂时保留显示但不启用功能
      walletAddress: '0x7F9d8Fb3bf6c0ea52ca5c5B87c3D3268E6A4d70A',
      blockchainLevel: 'Lv.3',
      levelProgress: 75,
      currentPoints: 750,
      nextLevelPoints: 1000,
      joinTime: '2023年3月15日',
      nodeStatus: ['共识节点参与者', '治理代币持有者'],
      trustScore: 92.5,
      trustLevel: '优秀',
      realName: '',
      achievements: [
        { id: 1, name: '首单达成', icon: 'ri-trophy-line', class: 'bg-primary' },
        { id: 2, name: '溯源达人', icon: 'ri-links-line', class: 'bg-success' },
        { id: 3, name: '社区贡献者', icon: 'ri-community-line', class: 'bg-info' },
        { id: 4, name: '代币收藏者', icon: 'ri-coin-line', class: 'bg-warning' },
        { id: 5, name: '早期用户', icon: 'ri-user-star-line', class: 'bg-secondary' }
      ]
    })

    // 用户信息加载状态
    const userLoading = ref(false)
    const userUpdateLoading = ref(false)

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
          image: '/src/assets/images/认证1.jpg',
          quantity: 1,
          verified: true
        },
        {
          id: 2,
          name: '溯源卫士NFT',
          tokenId: '#L20212A',
          image: '/src/assets/images/认证2.jpg',
          quantity: 1,
          verified: true
        }
      ]
    })

    // 搜索和筛选
    const orderSearchText = ref('')
    const orderStatusFilter = ref('')
    const favoriteSortBy = ref('time')

    // 地址管理
    const showAddAddressModal = ref(false)
    const editingAddress = ref(null)
    const currentAddress = ref({
      name: '',
      phone: '',
      fullAddress: '',
      tag: '',
      isDefault: false
    })

    // 计算属性
    const filteredOrders = computed(() => {
      return realOrders.value.filter(order => {
        const matchesSearch = !orderSearchText.value ||
          order.orderNumber.includes(orderSearchText.value) ||
          order.items.some(item => item.name.includes(orderSearchText.value))
        const matchesStatus = !orderStatusFilter.value || order.status === orderStatusFilter.value
        return matchesSearch && matchesStatus
      })
    })

    const sortedFavorites = computed(() => {
      const sorted = [...favoritesStore.favorites]
      switch (favoriteSortBy.value) {
        case 'price':
          return sorted.sort((a, b) => a.price - b.price)
        case 'name':
          return sorted.sort((a, b) => a.name.localeCompare(b.name))
        default:
          return sorted
      }
    })

    // 地址相关计算属性
    const addresses = computed(() => {
      return addressesStore.addresses || []
    })
    
    const addressCount = computed(() => {
      return addressesStore.addresses ? addressesStore.addresses.length : 0
    })

    // 方法
    const setActiveTab = (tab) => {
      activeTab.value = tab
      // 如果切换到个人信息页面，获取最新用户数据
      if (tab === 'personal-info') {
        fetchUserProfile()
      }
      // 如果切换到收藏页面，获取最新收藏数据
      if (tab === 'my-favorites') {
        fetchFavorites()
      }
      // 如果切换到收货地址页面，获取最新地址数据
      if (tab === 'shipping-address') {
        fetchAddresses()
      }
    }

    // 获取收藏列表
    const fetchFavorites = async () => {
      try {
        await favoritesStore.fetchFavorites()
        console.log('✅ 收藏列表已更新')
      } catch (error) {
        console.error('❌ 获取收藏列表失败:', error)
      }
    }

    // 获取地址列表
    const fetchAddresses = async () => {
      try {
        await addressesStore.fetchAddresses()
        console.log('✅ 地址列表已更新')
        console.log('📍 当前地址数量:', addressesStore.addresses.length)
        console.log('📍 地址数据:', addressesStore.addresses)
      } catch (error) {
        console.error('❌ 获取地址列表失败:', error)
      }
    }

    // 获取用户个人信息
    const fetchUserProfile = async () => {
      try {
        userLoading.value = true
        console.log('🔄 获取用户个人信息...')
        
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
            ...userInfo.value, // 保留区块链相关的静态数据
            username: user.username || '',
            email: user.email || '',
            phone: user.profile?.phone || '',
            gender: user.profile?.gender || 'other',
            birthDate: user.profile?.birthday ? user.profile.birthday.split('T')[0] : '',
            bio: user.profile?.bio || '',
            memberType: user.level || '普通会员',
            realName: user.profile?.nickname || user.username || ''
          }
          
          console.log('✅ 用户信息已更新到界面')
        } else {
          console.error('❌ 获取用户信息失败:', response.data.message)
          alert('获取用户信息失败: ' + response.data.message)
        }
      } catch (error) {
        console.error('❌ 获取用户信息错误:', error)
        alert('获取用户信息失败，请稍后重试')
      } finally {
        userLoading.value = false
      }
    }

    // 更新用户个人信息
    const updatePersonalInfo = async () => {
      try {
        userUpdateLoading.value = true
        console.log('🔄 更新用户个人信息...')
        
        // 准备更新数据
        const updateData = {
          username: userInfo.value.username,
          nickname: userInfo.value.realName || userInfo.value.username,
          phone: userInfo.value.phone,
          gender: userInfo.value.gender,
          birthday: userInfo.value.birthDate,
          bio: userInfo.value.bio
        }
        
        console.log('📝 准备更新的数据:', updateData)
        
        const response = await axios.put(`${API_BASE}/users/profile`, updateData, {
          headers: {
            'Authorization': `Bearer ${testToken}`,
            'Content-Type': 'application/json'
          }
        })

        if (response.data.success) {
          console.log('✅ 用户信息更新成功:', response.data.data.user)
          alert('个人信息更新成功！')
          
          // 可选：重新获取最新数据
          await fetchUserProfile()
        } else {
          console.error('❌ 更新用户信息失败:', response.data.message)
          alert('更新失败: ' + response.data.message)
        }
      } catch (error) {
        console.error('❌ 更新用户信息错误:', error)
        
        if (error.response?.data?.message) {
          alert('更新失败: ' + error.response.data.message)
        } else {
          alert('更新个人信息失败，请稍后重试')
        }
      } finally {
        userUpdateLoading.value = false
      }
    }

    const copyWalletAddress = async () => {
      try {
        await navigator.clipboard.writeText(userInfo.value.walletAddress)
        alert('钱包地址已复制到剪贴板')
      } catch (err) {
        console.error('复制失败:', err)
        alert('复制失败，请手动复制')
      }
    }

    // 获取用户订单
    const fetchUserOrders = async () => {
      try {
        orderLoading.value = true
        console.log('🔄 获取用户订单...')
        
        const response = await axios.get(`${API_BASE}/orders`, {
          headers: {
            'Authorization': `Bearer ${testToken}`,
            'Content-Type': 'application/json'
          },
          params: {
            page: 1,
            limit: 20,
            sort: 'orderTime_desc'
          }
        })

        if (response.data.success) {
          // 转换后端数据为前端格式
          realOrders.value = response.data.data.orders.map(order => ({
            id: order._id,
            orderNumber: order.orderNumber,
            createTime: new Date(order.orderTime).toLocaleString('zh-CN', {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
              hour: '2-digit',
              minute: '2-digit'
            }),
            status: order.status,
            totalItems: order.totalItems,
            totalAmount: order.totalAmount,
            shippingFee: order.shippingFee || 0,
            items: order.items.map(item => ({
              id: item.productId,
              name: item.name,
              image: item.image || '/src/assets/images/default-product.svg',
              spec: item.selectedSpec || '1.6斤',
              quantity: item.quantity,
              totalPrice: item.totalPrice
            }))
          }))
          console.log('✅ 订单数据获取成功:', realOrders.value)
        }
      } catch (error) {
        console.error('❌ 获取订单失败:', error)
        // 降级使用模拟数据
        realOrders.value = userStore.orders
      } finally {
        orderLoading.value = false
      }
    }

    const getOrderStatusClass = (status) => {
      switch (status) {
        case '待支付':
          return 'bg-warning'
        case '已支付':
          return 'bg-primary'
        case '待发货':
          return 'bg-info'
        case '已发货':
          return 'bg-primary'
        case '待收货':
          return 'bg-info'
        case '已完成':
          return 'bg-success'
        case '已取消':
          return 'bg-danger'
        case '已退款':
          return 'bg-secondary'
        default:
          return 'bg-secondary'
      }
    }

    const viewProduct = (productId) => {
      router.push(`/product/${productId}`)
    }

    const removeFavorite = async (productId) => {
      try {
        const success = await favoritesStore.removeFromFavorites(productId)
        if (success) {
          console.log('✅ 商品已从收藏夹移除')
        } else {
          alert('取消收藏失败，请重试')
        }
      } catch (error) {
        console.error('❌ 取消收藏失败:', error)
        alert('取消收藏失败，请重试')
      }
    }

    const addToCart = (product) => {
      cartStore.addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      })
      alert('已添加到购物车')
    }

    const closeAddressModal = () => {
      // 使用Bootstrap方式关闭模态框
      const modal = bootstrap.Modal.getInstance(document.getElementById('addAddressModal'))
      if (modal) {
        modal.hide()
      }
      
      showAddAddressModal.value = false
      editingAddress.value = null
      currentAddress.value = {
        name: '',
        phone: '',
        fullAddress: '',
        tag: '',
        isDefault: false
      }
    }

    const editAddress = (address) => {
      editingAddress.value = address
      currentAddress.value = { ...address }
      
      // 使用Bootstrap方式打开模态框
      const modal = new bootstrap.Modal(document.getElementById('addAddressModal'))
      modal.show()
    }

    const saveAddress = async () => {
      if (!currentAddress.value.name || !currentAddress.value.phone || !currentAddress.value.fullAddress) {
        alert('请填写完整的地址信息')
        return
      }

      try {
        if (editingAddress.value) {
          // 编辑地址
          await addressesStore.updateAddress(editingAddress.value._id, currentAddress.value)
          alert('地址更新成功')
        } else {
          // 新增地址
          await addressesStore.addAddress(currentAddress.value)
          alert('地址添加成功')
        }
        
        // 手动刷新地址列表，确保界面更新
        await fetchAddresses()
        
        closeAddressModal()
        
        // 强制更新组件
        console.log('🔄 保存完成，当前地址数量:', addressesStore.addresses.length)
      } catch (error) {
        console.error('❌ 保存地址失败:', error)
        alert('保存地址失败，请重试')
      }
    }

    const setDefaultAddress = async (addressId) => {
      try {
        await addressesStore.setDefaultAddress(addressId)
        alert('默认地址设置成功')
      } catch (error) {
        console.error('❌ 设置默认地址失败:', error)
        alert('设置默认地址失败，请重试')
      }
    }

    const deleteAddress = async (addressId) => {
      if (confirm('确定要删除这个地址吗？')) {
        try {
          await addressesStore.deleteAddress(addressId)
          alert('地址删除成功')
        } catch (error) {
          console.error('❌ 删除地址失败:', error)
          alert('删除地址失败，请重试')
        }
      }
    }

    const debugAddresses = () => {
      console.log('📍 调试地址信息:')
      console.log('  - Store中的地址数据:', addressesStore.addresses)
      console.log('  - Store地址数量:', addressesStore.addresses ? addressesStore.addresses.length : 0)
      console.log('  - 计算属性addresses.value:', addresses.value)
      console.log('  - 计算属性addressCount.value:', addressCount.value)
      console.log('  - Store响应式状态:', addressesStore.$state)
    }

    onMounted(() => {
      // 检查URL中的hash，自动切换到对应标签页
      const hash = window.location.hash.replace('#', '')
      const validTabs = ['personal-info', 'my-orders', 'my-favorites', 'shipping-address', 'account-security', 'blockchain-assets']
      
      if (hash && validTabs.includes(hash)) {
        activeTab.value = hash
      }

      // 获取用户个人信息
      fetchUserProfile()

      // 获取用户订单数据
      fetchUserOrders()
      
      // 获取收藏数据
      fetchFavorites()
      
      // 获取地址数据
      fetchAddresses()
    })

    return {
      activeTab,
      userInfo,
      userLoading,
      userUpdateLoading,
      orders: realOrders, // 使用真实订单数据
      favoriteProducts: favoritesStore.favorites, // 使用真实收藏数据
      addresses, // 使用计算属性确保响应式
      blockchainAssets,
      orderSearchText,
      orderStatusFilter,
      favoriteSortBy,
      showAddAddressModal,
      editingAddress,
      currentAddress,
      filteredOrders,
      sortedFavorites,
      orderLoading,
      setActiveTab,
      updatePersonalInfo,
      fetchUserProfile,
      copyWalletAddress,
      fetchUserOrders,
      fetchFavorites,
      fetchAddresses, // 添加新方法
      getOrderStatusClass,
      viewProduct,
      removeFavorite,
      addToCart,
      closeAddressModal,
      editAddress,
      saveAddress,
      setDefaultAddress,
      deleteAddress,
      debugAddresses,
      addressCount
    }
  }
}
</script>

<style scoped>
.bg-primary-add {
  line-height: 20px !important;
}

.bg-success-new {
  line-height: 20px !important;
  margin-right: 10px !important;
}

.me-3-new {
  padding-top: 2px !important;
}

.text-center-new {
  padding: 13px 0 13px 0 !important;
}

.blockchain-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.45rem 0.7rem;
  font-size: 0.75rem;
  font-weight: 500;
  color: #198754;
  background-color: rgba(25, 135, 84, 0.1);
  border: 1px solid rgba(25, 135, 84, 0.2);
  border-radius: 0.375rem;
}

.blockchain-badge i {
  margin-right: 0.25rem;
}

.tab-content-panel {
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.order-item {
  transition: all 0.3s ease;
}

.order-item:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.product-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.address-card {
  transition: all 0.3s ease;
  border: 1px solid #dee2e6 !important;
}

.address-card:hover {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
}

.security-item {
  transition: background-color 0.3s ease;
}

.security-item:hover {
  background-color: rgba(0, 0, 0, 0.02);
}

.trust-score-display .score-number {
  font-size: 1.5rem;
  font-weight: bold;
  color: #198754;
}

.trust-score-display .score-total {
  font-size: 1rem;
  color: #6c757d;
}

.activity-item {
  padding: 1rem;
  border: 1px solid #dee2e6;
  border-radius: 0.375rem;
  background-color: #f8f9fa;
}

.list-group-item.active {
  background-color: #0d6efd;
  border-color: #0d6efd;
}

.card-header {
  border-bottom: 1px solid #dee2e6;
}

.price {
  font-size: 1.1rem;
}

.btn-sm {
  /* padding: 0.25rem 0.5rem; */
  font-size: 0.875rem;
}

.mt-5-ltb {
  margin-top: 2.9rem !important;
}

.ltb-address {
  display: flex;
  align-items: normal;
}

.ltb-mrdz {
  margin-left: 10px !important;
}

.mb-1-ltb {
  margin-bottom: 1rem !important;
}

.me-2-ltb {
  height: 15px !important;
  line-height: 12px !important;
}

.left-ltb-0 {
  left: 0 !important;
}

.card-body-ltb {
  padding: 30px 15px 30px 15px !important;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .container {
    padding: 0 15px;
  }

  .col-md-3 {
    margin-bottom: 2rem;
  }

  .card-body {
    padding: 1rem;
  }

  .row.mb-3 {
    margin-bottom: 1rem !important;
  }

  .col-sm-3 {
    margin-bottom: 0.5rem;
  }

  .trust-score-display .score-number {
    font-size: 1.25rem;
  }

  .order-item .d-flex {
    flex-direction: column;
    align-items: flex-start !important;
  }

  .order-item .text-end {
    text-align: left !important;
    margin-top: 0.5rem;
  }
}

@media (max-width: 576px) {
  .navbar-actions {
    flex-direction: column;
    gap: 0.5rem;
  }

  .card-header .d-flex {
    flex-direction: column;
    align-items: flex-start !important;
    gap: 1rem;
  }

  .card-header .d-flex>div {
    width: 100%;
  }

  .card-header select,
  .card-header input {
    width: 100% !important;
  }

  .order-item .d-flex.gap-2 {
    flex-wrap: wrap;
    gap: 0.25rem !important;
  }

  .order-item .btn-sm {
    font-size: 0.75rem;
    padding: 0.2rem 0.4rem;
  }
}
</style>