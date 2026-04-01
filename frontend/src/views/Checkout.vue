<template>
    <div class="checkout">
    <!-- 结算流程指示器 -->
    <div class="container mt-4">
      <div class="row justify-content-center">
        <div class="col-md-10">
          <div class="d-flex justify-content-between position-relative mb-5">
            <!-- 连接线 -->
            <div class="position-absolute"
              style="height: 2px; background-color: var(--gray-light); top: 25px; left: 15%; right: 15%; z-index: 0;">
            </div>

            <!-- 步骤1：购物车 -->
            <div class="d-flex flex-column align-items-center position-relative" style="z-index: 1;">
              <div class="bg-white d-flex align-items-center justify-content-center rounded-circle"
                style="width: 50px; height: 50px; border: 2px solid var(--primary-color);">
                <i class="ri-shopping-cart-2-line text-primary"></i>
              </div>
              <span class="mt-2 text-primary">购物车</span>
            </div>

            <!-- 步骤2：订单确认 -->
            <div class="d-flex flex-column align-items-center position-relative" style="z-index: 1;">
              <div class="bg-primary d-flex align-items-center justify-content-center rounded-circle"
                style="width: 50px; height: 50px; border: 2px solid var(--primary-color);">
                <i class="ri-file-list-3-line text-white"></i>
              </div>
              <span class="mt-2 text-primary fw-bold">订单确认</span>
            </div>

            <!-- 步骤3：支付 -->
            <div class="d-flex flex-column align-items-center position-relative" style="z-index: 1;">
              <div class="bg-white d-flex align-items-center justify-content-center rounded-circle"
                style="width: 50px; height: 50px; border: 2px solid var(--gray-light);">
                <i class="ri-secure-payment-line text-muted"></i>
              </div>
              <span class="mt-2 text-muted">支付</span>
            </div>

            <!-- 步骤4：完成 -->
            <div class="d-flex flex-column align-items-center position-relative" style="z-index: 1;">
              <div class="bg-white d-flex align-items-center justify-content-center rounded-circle"
                style="width: 50px; height: 50px; border: 2px solid var(--gray-light);">
                <i class="ri-checkbox-circle-line text-muted"></i>
              </div>
              <span class="mt-2 text-muted">完成</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 结算内容 -->
    <div class="container mb-5">
      <div class="row">
        <!-- 左侧：收货地址和支付方式 -->
        <div class="col-lg-8">
          <!-- 收货地址 -->
          <div class="card mb-4">
            <div class="card-body p-4">
              <h3 class="fw-bold mb-4">收货地址</h3>

              <!-- 已有地址选择 -->
              <div class="mb-4">
                <h5 class="mb-3">选择收货地址</h5>

                <!-- 动态地址列表（显示前2个） -->
                <div v-for="address in displayAddresses" :key="address._id" 
                     class="card mb-3" 
                     :class="{ 'border border-primary': selectedAddress === address._id }">
                  <div class="card-body p-3">
                    <div class="row align-items-center">
                      <div class="col-md-1">
                        <div class="form-check mb-0">
                          <input class="form-check-input" type="radio" 
                                 name="addressOption" 
                                 :id="address._id"
                                 :value="address._id" 
                                 v-model="selectedAddress">
                          <label class="form-check-label" :for="address._id"></label>
                        </div>
                      </div>
                      <div class="col-md-9">
                        <h6 class="mb-1">
                          {{ address.name }} 
                          <span v-if="address.isDefault" class="badge bg-primary ms-2">默认地址</span>
                        </h6>
                        <p class="mb-1 small">{{ address.phone }}</p>
                        <p class="mb-0 small text-muted">{{ address.fullAddress }}</p>
                      </div>
                      <div class="col-md-2 text-end">
                        <!-- 编辑和删除功能暂时不实现 -->
                        <!-- <button class="btn btn-sm btn-outline-primary mb-2-ltb" 
                                @click="editAddress(address._id)">编辑</button>
                        <button class="btn btn-sm btn-outline-danger" 
                                @click="deleteAddress(address._id)">删除</button> -->
                      </div>
                    </div>
                  </div>
                </div>

                <!-- 如果没有地址的提示 -->
                <div v-if="displayAddresses.length === 0" class="text-center py-4">
                  <p class="text-muted mb-3">暂无收货地址</p>
                </div>

                <button class="btn btn-outline-primary" @click="addNewAddress">
                  <i class="ri-add-line me-1"></i> 添加新地址
                </button>
              </div>
            </div>
          </div>

          <!-- 配送方式 -->
          <div class="card mb-4">
            <div class="card-body p-4">
              <h3 class="fw-bold mb-4">配送方式</h3>

              <div class="row">
                <div class="col-md-4 mb-3">
                  <div class="card h-100" :class="{ 'border-primary': selectedDelivery === 'standard' }">
                    <div class="card-body p-3">
                      <div class="form-check">
                        <input class="form-check-input" type="radio" name="deliveryOption" id="standardDelivery"
                          value="standard" v-model="selectedDelivery">
                        <label class="form-check-label" for="standardDelivery">
                          <h6 class="mb-1">标准配送</h6>
                          <p class="small text-muted mb-0">3-5个工作日送达</p>
                          <p class="text-primary fw-bold mb-0">¥{{ deliveryPrices.standard.toFixed(2) }}</p>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="col-md-4 mb-3">
                  <div class="card h-100" :class="{ 'border-primary': selectedDelivery === 'express' }">
                    <div class="card-body p-3">
                      <div class="form-check">
                        <input class="form-check-input" type="radio" name="deliveryOption" id="expressDelivery"
                          value="express" v-model="selectedDelivery">
                        <label class="form-check-label" for="expressDelivery">
                          <h6 class="mb-1">快速配送</h6>
                          <p class="small text-muted mb-0">1-2个工作日送达</p>
                          <p class="text-primary fw-bold mb-0">¥{{ deliveryPrices.express.toFixed(2) }}</p>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="col-md-4 mb-3">
                  <div class="card h-100" :class="{ 'border-primary': selectedDelivery === 'sameDay' }">
                    <div class="card-body p-3">
                      <div class="form-check">
                        <input class="form-check-input" type="radio" name="deliveryOption" id="sameDay" value="sameDay"
                          v-model="selectedDelivery">
                        <label class="form-check-label" for="sameDay">
                          <h6 class="mb-1">加急配送</h6>
                          <p class="small text-muted mb-0">部分城市当天送达</p>
                          <p class="text-primary fw-bold mb-0">¥{{ deliveryPrices.sameDay.toFixed(2) }}</p>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 支付方式 -->
          <div class="card mb-4">
            <div class="card-body p-4">
              <h3 class="fw-bold mb-4">支付方式</h3>

              <div class="row">
                <div class="col-md-4 mb-3">
                  <div class="card h-100" :class="{ 'border-primary': selectedPayment === 'zlt' }">
                    <div class="card-body p-3">
                      <div class="form-check">
                        <input class="form-check-input" type="radio" name="paymentMethod" id="zltToken" value="zlt"
                          v-model="selectedPayment">
                        <label class="form-check-label" for="zltToken">
                          <div class="d-flex align-items-center mb-2">
                            <h6 class="m-0">ZLT代币支付</h6>
                          </div>
                          <p class="small text-muted mb-1">使用平台代币支付</p>
                          <p class="small text-success mb-0">区块链支付，零手续费</p>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="col-md-4 mb-3">
                  <div class="card h-100" :class="{ 'border-primary': selectedPayment === 'eth' }">
                    <div class="card-body p-3">
                      <div class="form-check">
                        <input class="form-check-input" type="radio" name="paymentMethod" id="ethPay" value="eth"
                          v-model="selectedPayment">
                        <label class="form-check-label" for="ethPay">
                          <div class="d-flex align-items-center mb-2">
                            <h6 class="m-0">ETH支付</h6>
                          </div>
                          <p class="small text-muted mb-1">使用以太坊支付</p>
                          <p class="small text-warning mb-0">需支付Gas费用</p>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="col-md-4 mb-3">
                  <div class="card h-100" :class="{ 'border-primary': selectedPayment === 'alipay' }">
                    <div class="card-body p-3">
                      <div class="form-check">
                        <input class="form-check-input" type="radio" name="paymentMethod" id="alipayPay" value="alipay"
                          v-model="selectedPayment">
                        <label class="form-check-label" for="alipayPay">
                          <div class="d-flex align-items-center mb-2">
                            <h6 class="m-0">支付宝支付</h6>
                          </div>
                          <p class="small text-muted mb-1">使用支付宝支付</p>
                          <p class="small text-info mb-0">便捷支付，实时到账</p>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="alert alert-info mt-3" role="alert">
                <div class="d-flex align-items-center">
                  <i class="ri-information-line me-2" style="font-size: 24px;"></i>
                  <div>
                    <h6 class="alert-heading m-0">区块链支付提示</h6>
                    <p class="mb-0 small">使用ZLT代币或ETH支付时，交易将记录在区块链上，保证透明度和安全性。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 发票信息 -->
          <div class="card mb-4">
            <div class="card-body p-4">
              <h3 class="fw-bold mb-4">发票信息</h3>

              <div class="form-check mb-3">
                <input class="form-check-input" type="radio" name="invoiceOption" id="noInvoice" value="none"
                  v-model="selectedInvoice">
                <label class="form-check-label" for="noInvoice">
                  不需要发票
                </label>
              </div>

              <div class="form-check mb-3">
                <input class="form-check-input" type="radio" name="invoiceOption" id="personalInvoice" value="personal"
                  v-model="selectedInvoice">
                <label class="form-check-label" for="personalInvoice">
                  个人发票
                </label>
              </div>

              <div class="form-check">
                <input class="form-check-input" type="radio" name="invoiceOption" id="companyInvoice" value="company"
                  v-model="selectedInvoice">
                <label class="form-check-label" for="companyInvoice">
                  公司发票
                </label>
              </div>

              <div v-if="selectedInvoice === 'company'" class="mt-3">
                <div class="card card-body">
                  <div class="mb-3">
                    <label for="invoiceTitle" class="form-label">发票抬头</label>
                    <input type="text" class="form-control" id="invoiceTitle" v-model="invoiceInfo.title"
                      placeholder="请输入发票抬头">
                  </div>
                  <div class="mb-3">
                    <label for="taxNumber" class="form-label">税号</label>
                    <input type="text" class="form-control" id="taxNumber" v-model="invoiceInfo.taxNumber"
                      placeholder="请输入纳税人识别号">
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 订单备注 -->
          <div class="card mb-4">
            <div class="card-body p-4">
              <h3 class="fw-bold mb-4">订单备注</h3>
              <textarea class="form-control" rows="3" v-model="orderNote" placeholder="有什么特殊要求可以在这里告诉我们（选填）"></textarea>
            </div>
          </div>
        </div>

        <!-- 右侧：订单摘要 -->
        <div class="col-lg-4">
          <div class="card mb-4 sticky-top" style="top: 20px; z-index: 100;">
            <div class="card-body p-4">
              <h3 class="fw-bold mb-4">订单摘要</h3>

              <!-- 商品列表 -->
              <div class="mb-4">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <h6 class="m-0">商品信息</h6>
                  <router-link to="/cart" class="small text-decoration-none">修改</router-link>
                </div>

                <div class="card bg-light">
                  <div class="card-body p-3">
                    <div v-for="(item, index) in cartStore.items" :key="item.id" class="d-flex"
                      :class="{ 'mb-3': index < cartStore.items.length - 1 }">
                      <img :src="item.image" class="rounded" width="50" height="50" style="object-fit: cover;"
                        :alt="item.name">
                      <div class="ms-3 flex-grow-1">
                        <h6 class="mb-0 small">{{ item.name }}</h6>
                        <div class="d-flex justify-content-between">
                          <small class="text-muted">¥{{ item.price.toFixed(2) }} × {{ item.quantity }}</small>
                          <small class="text-primary fw-bold">¥{{ (item.price * item.quantity).toFixed(2) }}</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 费用明细 -->
              <div class="mb-3">
                <div class="d-flex justify-content-between mb-2">
                  <span>商品小计</span>
                  <span class="fw-bold">¥{{ cartStore.totalPrice.toFixed(2) }}</span>
                </div>

                <div class="d-flex justify-content-between mb-2">
                  <span>运费</span>
                  <span class="fw-bold">¥{{ currentDeliveryPrice.toFixed(2) }}</span>
                </div>

                <div class="d-flex justify-content-between mb-2">
                  <span>区块链交易费</span>
                  <span class="fw-bold text-primary">¥{{ blockchainFee.toFixed(2) }}</span>
                </div>

                <hr>

                <div class="d-flex justify-content-between align-items-center mb-4">
                  <span class="fw-bold">总计</span>
                  <span class="fw-bold text-primary fs-4">¥{{ totalAmount.toFixed(2) }}</span>
                </div>

                <div class="mb-4">
                  <div class="blockchain-badge w-100 text-center py-2">
                    <i class="ri-shield-check-line me-1"></i> 区块链保障，全程可追溯
                  </div>
                </div>

                <div class="d-grid">
                  <button type="button" class="btn btn-primary btn-lg py-3" @click="showPaymentModal"
                    :disabled="!canSubmitOrder">
                    <i class="ri-secure-payment-line me-2"></i> 确认订单并支付
                  </button>
                </div>

                <div class="form-check mt-3">
                  <input class="form-check-input" type="checkbox" id="termsCheck" v-model="agreeTerms">
                  <label class="form-check-label small" for="termsCheck">
                    我已阅读并同意<a href="#" class="text-decoration-none">《服务条款》</a>和<a href="#"
                      class="text-decoration-none">《隐私政策》</a>
                  </label>
                </div>
              </div>

              <!-- 客户服务 -->
              <div class="mt-4">
                <p class="small text-muted mb-1">有疑问？联系客服</p>
                <a href="tel:4001234567" class="small text-decoration-none">
                  <i class="ri-customer-service-line me-1"></i> 400-123-4567
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 支付确认弹窗 -->
    <div class="modal fade" id="paymentModal" tabindex="-1" aria-labelledby="paymentModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="paymentModalLabel">确认支付</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div class="text-center mb-4">
              <h4 class="mt-3 mb-0">订单金额：¥{{ totalAmount.toFixed(2) }}</h4>
              <p class="text-muted small">使用{{ paymentMethodText }}支付</p>
            </div>

            <div class="alert alert-info d-flex align-items-center" role="alert">
              <i class="ri-information-line me-2" style="font-size: 24px;"></i>
              <div>
                <p class="mb-0 small">确认支付后，系统将连接您的区块链钱包完成支付。支付成功后，交易将被记录在区块链上，确保交易的透明性和安全性。</p>
              </div>
            </div>

            <div class="form-floating mb-3">
              <input type="password" class="form-control" id="paymentPassword" v-model="paymentPassword"
                placeholder="支付密码">
              <label for="paymentPassword">请输入支付密码</label>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">取消</button>
            <button type="button" class="btn btn-primary" @click="confirmPayment">确认支付</button>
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
import { useUserStore } from '@/stores/user'
import { useAddressesStore } from '@/stores/addresses'
import axios from 'axios'

  export default {
  name: 'Checkout',
  setup() {
    const router = useRouter()
    const cartStore = useCartStore()
    const userStore = useUserStore()
    const addressesStore = useAddressesStore()

    // 响应式数据
    const selectedAddress = ref('')
    const selectedDelivery = ref('standard')
    const selectedPayment = ref('zlt')
    const selectedInvoice = ref('none')
    const agreeTerms = ref(true)
    const orderNote = ref('')
    const paymentPassword = ref('')

    // 发票信息
    const invoiceInfo = ref({
      title: '',
      taxNumber: ''
    })

    // 配送价格
    const deliveryPrices = ref({
      standard: 20.00,
      express: 35.00,
      sameDay: 50.00
    })

    // 计算属性 - 获取前2个地址用于显示
    const displayAddresses = computed(() => {
      return addressesStore.addresses.slice(0, 2)
    })

    // 计算属性
    const currentDeliveryPrice = computed(() => {
      return deliveryPrices.value[selectedDelivery.value] || 0
    })

    const blockchainFee = computed(() => {
      return selectedPayment.value === 'eth' ? 5.00 : 0.00
    })

    const totalAmount = computed(() => {
      return cartStore.totalPrice + currentDeliveryPrice.value + blockchainFee.value
    })

    const paymentMethodText = computed(() => {
      const methods = {
        'zlt': 'ZLT代币',
        'eth': 'ETH',
        'alipay': '支付宝'
      }
      return methods[selectedPayment.value] || 'ZLT代币'
    })

    const canSubmitOrder = computed(() => {
      return cartStore.items.length > 0 &&
        selectedAddress.value &&
        selectedDelivery.value &&
        selectedPayment.value &&
        agreeTerms.value
    })

    // 方法
    const editAddress = (addressId) => {
      // 编辑功能暂不实现
      console.log(`编辑地址: ${addressId}`)
    }

    const deleteAddress = (addressId) => {
      // 删除功能暂不实现
      console.log(`删除地址: ${addressId}`)
    }

    const addNewAddress = () => {
      // 跳转到用户页面的地址管理
      router.push('/user#shipping-address')
    }

    const showPaymentModal = () => {
      if (!canSubmitOrder.value) {
        alert('请完善订单信息')
        return
      }

      // 使用Bootstrap的模态框
      const modal = new bootstrap.Modal(document.getElementById('paymentModal'))
      modal.show()
    }

    const confirmPayment = async () => {
      if (!paymentPassword.value) {
        alert('请输入支付密码')
        return
      }
      
      try {
        // 获取选中的地址信息
        const selectedAddressData = addressesStore.addresses.find(addr => addr._id === selectedAddress.value)
        
        // 准备创建订单的数据
        const orderData = {
          items: cartStore.items.map(item => ({
            productId: item.id,
            quantity: item.quantity,
            selectedSpec: item.selectedSpec || '1.6斤'
          })),
          shippingAddress: selectedAddressData ? {
            name: selectedAddressData.name,
            phone: selectedAddressData.phone,
            address: selectedAddressData.fullAddress,
            isDefault: selectedAddressData.isDefault
          } : {
            name: '默认用户',
            phone: '13800138000',
            address: '默认地址',
            isDefault: true
          },
          deliveryMethod: selectedDelivery.value,
          paymentMethod: selectedPayment.value,
          orderNote: orderNote.value,
          clearCart: true, // 创建订单后清空购物车
          invoice: selectedInvoice.value === 'needed' ? {
            needed: true,
            type: 'personal',
            title: invoiceInfo.value.title,
            email: invoiceInfo.value.email
          } : { needed: false }
        }

        console.log('📤 创建订单请求数据:', orderData)

        // 调用后端创建订单API
        const response = await axios.post('http://localhost:3001/api/orders/create', orderData, {
          headers: {
            'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODU5Nzg5NGZlYTQ1Yjc3NGUzNTAwNzkiLCJpYXQiOjE3NTA2OTQzNTcsImV4cCI6MTc1MTI5OTE1NywiYXVkIjoiYWdyb2NoYWluLXVzZXJzIiwiaXNzIjoiYWdyb2NoYWluLXBsYXRmb3JtIn0.AaE-qmCXJvilIOv0sN8E9jNrAfcuSMrUQtCL3WrXDCA`,
            'Content-Type': 'application/json'
          }
        })

        if (response.data.success) {
          console.log('✅ 订单创建成功:', response.data.data.order)
          
          // 立即更新订单状态为已支付
          await axios.put(`http://localhost:3001/api/orders/${response.data.data.order._id}/status`, {
            status: '已支付'
          }, {
            headers: {
              'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODU5Nzg5NGZlYTQ1Yjc3NGUzNTAwNzkiLCJpYXQiOjE3NTA2OTQzNTcsImV4cCI6MTc1MTI5OTE1NywiYXVkIjoiYWdyb2NoYWluLXVzZXJzIiwiaXNzIjoiYWdyb2NoYWluLXBsYXRmb3JtIn0.AaE-qmCXJvilIOv0sN8E9jNrAfcuSMrUQtCL3WrXDCA`,
              'Content-Type': 'application/json'
            }
          })
          console.log('✅ 订单状态已更新为已支付')
          
          // 保存订单数据到localStorage，供支付成功页面使用
          const lastOrderData = {
            items: cartStore.items.map(item => ({
              ...item,
              selectedSpec: item.selectedSpec || '1.6'
            })),
            subtotal: cartStore.totalPrice,
            shippingFee: currentDeliveryPrice.value,
            blockchainFee: blockchainFee.value,
            totalAmount: totalAmount.value,
            payment: selectedPayment.value,
            delivery: selectedDelivery.value,
            address: selectedAddress.value,
            note: orderNote.value,
            orderNumber: response.data.data.order.orderNumber,
            orderTime: new Date(response.data.data.order.orderTime).toLocaleString('zh-CN')
          }
          
          localStorage.setItem('lastOrderData', JSON.stringify(lastOrderData))
          
          // 模拟支付处理
          alert('支付处理中...')
          
          // 清空购物车（前端同步）
          cartStore.clearCart()
          
          // 关闭弹窗
          const modal = bootstrap.Modal.getInstance(document.getElementById('paymentModal'))
          if (modal) {
            modal.hide()
          }
          
          // 跳转到支付成功页面，携带订单ID
          setTimeout(() => {
            router.push(`/payment-success?orderId=${response.data.data.order._id}`)
          }, 1000)
          
        } else {
          alert('创建订单失败：' + response.data.message)
        }
        
      } catch (error) {
        console.error('❌ 创建订单失败:', error)
        alert('创建订单失败，请稍后重试')
      }
    }

    // 组件挂载时检查购物车和加载地址
    onMounted(async () => {
      if (cartStore.items.length === 0) {
        alert('购物车为空，请先添加商品')
        router.push('/products')
        return
      }
      
      // 加载地址数据
      await addressesStore.fetchAddresses()
      
      // 如果有地址，默认选中第一个或默认地址
      if (addressesStore.addresses.length > 0) {
        const defaultAddr = addressesStore.addresses.find(addr => addr.isDefault)
        selectedAddress.value = defaultAddr ? defaultAddr._id : addressesStore.addresses[0]._id
      }
    })

    return {
      cartStore,
      addressesStore,
      displayAddresses,
      selectedAddress,
      selectedDelivery,
      selectedPayment,
      selectedInvoice,
      agreeTerms,
      orderNote,
      paymentPassword,
      invoiceInfo,
      deliveryPrices,
      currentDeliveryPrice,
      blockchainFee,
      totalAmount,
      paymentMethodText,
      canSubmitOrder,
      editAddress,
      deleteAddress,
      addNewAddress,
      showPaymentModal,
      confirmPayment
    }
  }
  }
  </script>

<style scoped>
/* 结账页面样式 */
.checkout {
  min-height: 100vh;
}

/* 步骤指示器样式 */
.position-relative {
  --gray-light: #e9ecef;
}

/* 卡片选中状态 */
.card.border-primary {
  border-color: var(--primary-color) !important;
  box-shadow: 0 0 0 0.2rem rgba(var(--primary-color-rgb), 0.25);
}

/* 区块链徽章 */
.blockchain-badge {
  /* display: inline-flex; */
  align-items: center;
  background-color: rgba(76, 175, 80, 0.1);
  color: #4CAF50;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.9rem;
  font-weight: 400;
  margin-bottom: 4px;
  gap: 2px;
}

/* 订单摘要固定定位 */
.sticky-top {
  position: sticky;
}

/* 支付按钮禁用状态 */
.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* 模态框样式优化 */
.modal-content {
  border-radius: 12px;
  border: none;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
}

.modal-header {
  border-bottom: 1px solid #f0f0f0;
  padding: 1.5rem;
}

.modal-body {
  padding: 1.5rem;
}

.modal-footer {
  border-top: 1px solid #f0f0f0;
  padding: 1.5rem;
}

/* 表单优化 */
.form-check-input:checked {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
}

.form-floating>.form-control {
  border-radius: 8px;
}

.mb-2-ltb {
  margin-bottom: 0.5rem !important;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .sticky-top {
    position: relative !important;
    top: auto !important;
  }

  .container .row>div {
    margin-bottom: 20px;
  }
}
</style>