<template>
    <div class="payment-success">
        <!-- 结算流程指示器 -->
        <div class="container mt-4">
            <div class="row justify-content-center">
                <div class="col-md-10">
                    <div class="d-flex justify-content-between position-relative mb-5">
                        <!-- 连接线 -->
                        <div class="position-absolute"
                            style="height: 2px; background-color: var(--primary-color); top: 25px; left: 15%; right: 15%; z-index: 0;">
                        </div>

                        <!-- 步骤1：购物车 -->
                        <div class="d-flex flex-column align-items-center position-relative" style="z-index: 1;">
                            <div class="bg-primary d-flex align-items-center justify-content-center rounded-circle"
                                style="width: 50px; height: 50px; border: 2px solid var(--primary-color);">
                                <i class="ri-shopping-cart-2-line text-white"></i>
                            </div>
                            <span class="mt-2 text-primary">购物车</span>
                        </div>

                        <!-- 步骤2：订单确认 -->
                        <div class="d-flex flex-column align-items-center position-relative" style="z-index: 1;">
                            <div class="bg-primary d-flex align-items-center justify-content-center rounded-circle"
                                style="width: 50px; height: 50px; border: 2px solid var(--primary-color);">
                                <i class="ri-file-list-3-line text-white"></i>
                            </div>
                            <span class="mt-2 text-primary">订单确认</span>
                        </div>

                        <!-- 步骤3：支付 -->
                        <div class="d-flex flex-column align-items-center position-relative" style="z-index: 1;">
                            <div class="bg-primary d-flex align-items-center justify-content-center rounded-circle"
                                style="width: 50px; height: 50px; border: 2px solid var(--primary-color);">
                                <i class="ri-secure-payment-line text-white"></i>
                            </div>
                            <span class="mt-2 text-primary">支付</span>
                        </div>

                        <!-- 步骤4：完成 -->
                        <div class="d-flex flex-column align-items-center position-relative" style="z-index: 1;">
                            <div class="bg-primary d-flex align-items-center justify-content-center rounded-circle"
                                style="width: 50px; height: 50px; border: 2px solid var(--primary-color);">
                                <i class="ri-checkbox-circle-line text-white"></i>
                            </div>
                            <span class="mt-2 text-primary fw-bold">完成</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 支付成功内容 -->
        <div class="container mb-5">
            <div class="row justify-content-center">
                <div class="col-lg-8">
                    <!-- 支付成功提示卡片 -->
                    <div class="card mb-4">
                        <div class="card-body p-5 text-center">
                            <div class="mb-4">
                                <div class="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 rounded-circle mb-3"
                                    style="width: 80px; height: 80px;">
                                    <i class="ri-checkbox-circle-line text-success" style="font-size: 40px;"></i>
                                </div>
                                <h2 class="fw-bold mt-3 mb-2-zfcg">支付成功</h2>
                                <p class="text-muted mb-4">感谢您的购买，您的订单已成功支付！</p>

                                <div class="d-flex justify-content-center gap-3">
                                    <router-link to="/" class="btn btn-outline-primary px-4">
                                        <i class="ri-shopping-bag-line me-2"></i> 继续购物
                                    </router-link>
                                    <router-link to="/user#my-orders" class="btn btn-success px-4">
                                        <i class="ri-file-list-3-line me-2"></i> 查看订单
                                    </router-link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- 订单信息卡片 -->
                    <div class="card mb-4">
                        <div class="card-body p-4">
                            <h4 class="fw-bold mb-4">订单信息</h4>

                            <!-- 订单基本信息 -->
                            <div class="row mb-4">
                                <div class="col-md-4 mb-3">
                                    <p class="text-muted mb-1 small">订单编号：</p>
                                    <p class="fw-bold mb-0">{{ orderInfo.orderNumber }}</p>
                                </div>
                                <div class="col-md-4 mb-3">
                                    <p class="text-muted mb-1 small">下单时间：</p>
                                    <p class="fw-bold mb-0">{{ orderInfo.orderTime }}</p>
                                </div>
                                <div class="col-md-4 mb-3">
                                    <p class="text-muted mb-1 small">支付方式：</p>
                                    <p class="fw-bold mb-0">{{ orderInfo.paymentMethod }}</p>
                                </div>
                            </div>

                            <div class="row mb-4">
                                <div class="col-md-4 mb-3">
                                    <p class="text-muted mb-1 small">订单金额：</p>
                                    <p class="fw-bold text-primary mb-0">¥{{ orderInfo.totalAmount }}</p>
                                </div>
                                <div class="col-md-8 mb-3">
                                    <p class="text-muted mb-1 small">收货地址：</p>
                                    <p class="fw-bold mb-0">{{ orderInfo.shippingAddress }}</p>
                                </div>
                            </div>

                            <!-- 区块链保障提示 -->
                            <div class="alert alert-success bg-success bg-opacity-10 border-success mb-4" role="alert">
                                <div class="d-flex align-items-center">
                                    <i class="ri-shield-check-line text-success me-2"></i>
                                    <span class="text-success fw-bold">区块链交易已确认，全程可追溯</span>
                                </div>
                            </div>

                            <!-- 商品列表表格 -->
                            <div class="table-responsive table-responsive-splb">
                                <table class="table table-borderless">
                                    <thead>
                                        <tr class="border-bottom">
                                            <th class="fw-bold text-muted">商品</th>
                                            <th class="fw-bold text-muted text-center">单价</th>
                                            <th class="fw-bold text-muted text-center">数量</th>
                                            <th class="fw-bold text-muted text-end">小计</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="(item, index) in orderInfo.items" :key="item.id"
                                            :class="{ 'border-bottom': index < orderInfo.items.length - 1 }">
                                            <td class="py-3">
                                                <div class="d-flex align-items-center">
                                                    <img :src="item.image" class="rounded me-3" width="50" height="50"
                                                        style="object-fit: cover;" :alt="item.name">
                                                    <div>
                                                        <h6 class="mb-1">{{ item.name }}</h6>
                                                        <small class="text-muted">规格：{{ getSpecText(item.selectedSpec)
                                                            }}</small>
                                                    </div>
                                                </div>
                                            </td>
                                            <td class="py-3 text-center">¥{{ item.price.toFixed(2) }}</td>
                                            <td class="py-3 text-center">{{ item.quantity }}</td>
                                            <td class="py-3 text-end fw-bold">¥{{ (item.price *
                                                item.quantity).toFixed(2) }}</td>
                                        </tr>
                                    </tbody>
                                </table>

                                <!-- 费用汇总 -->
                                <div class="border-top pt-3 mt-3">
                                    <div class="row">
                                        <div class="col-md-8"></div>
                                        <div class="col-md-4">
                                            <div class="d-flex justify-content-between mb-2">
                                                <span class="text-muted">商品小计：</span>
                                                <span class="fw-bold">¥{{ orderInfo.subtotal }}</span>
                                            </div>
                                            <div class="d-flex justify-content-between mb-2">
                                                <span class="text-muted">运费：</span>
                                                <span class="fw-bold">¥{{ orderInfo.shippingFee }}</span>
                                            </div>
                                            <div class="d-flex justify-content-between mb-3">
                                                <span class="text-muted">区块链交易费：</span>
                                                <span class="fw-bold text-primary">¥{{ orderInfo.blockchainFee }}</span>
                                            </div>
                                            <div class="d-flex justify-content-between border-top pt-2">
                                                <span class="fw-bold">订单总计：</span>
                                                <span class="fw-bold text-primary fs-5">¥{{ orderInfo.totalAmount
                                                    }}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- 区块链交易记录 -->
                    <div class="card mb-4">
                        <div class="card-body p-4">
                            <h4 class="fw-bold mb-4">区块链交易记录</h4>

                            <div class="alert alert-success bg-success bg-opacity-10 border-success mb-4" role="alert">
                                <div class="d-flex align-items-center">
                                    <i class="ri-shield-check-line text-success me-3" style="font-size: 24px;"></i>
                                    <div>
                                        <h6 class="alert-heading mb-1 text-success fw-bold">交易已上链</h6>
                                        <p class="mb-0 text-success small">该交易已被记录在区块链上，任何人都可以验证交易的真实性。</p>
                                    </div>
                                </div>
                            </div>

                            <div class="row mb-4">
                                <div class="col-md-6 mb-3">
                                    <p class="text-muted mb-1 small">交易哈希：</p>
                                    <div class="d-flex align-items-center">
                                        <code
                                            class="me-2 small text-primary">{{ blockchainInfo.transactionHash }}</code>
                                        <!-- <button class="btn btn-sm btn-outline-secondary"
                                            @click="copyToClipboard(blockchainInfo.transactionHash)" title="复制交易哈希">
                                            <i class="ri-file-copy-line"></i>
                                        </button> -->
                                    </div>
                                </div>
                                <div class="col-md-6 mb-3">
                                    <p class="text-muted mb-1 small">区块：</p>
                                    <p class="fw-bold mb-0">#{{ blockchainInfo.blockNumber }}</p>
                                </div>
                                <div class="col-md-6 mb-3">
                                    <p class="text-muted mb-1 small">确认时间：</p>
                                    <p class="fw-bold mb-0">{{ blockchainInfo.confirmTime }}</p>
                                </div>
                                <div class="col-md-6 mb-3">
                                    <p class="text-muted mb-1 small">状态：</p>
                                    <p class="text-success fw-bold mb-0">
                                        <i class="ri-checkbox-circle-line me-1"></i> 已确认
                                    </p>
                                </div>
                            </div>

                            <div class="d-flex justify-content-start gap-3">
                                <button class="btn btn-outline-primary btn-sm" @click="viewOnBlockchain">
                                    <i class="ri-external-link-line me-1"></i> 在区块浏览器中查看
                                </button>
                                <button class="btn btn-outline-primary btn-sm" @click="downloadProof">
                                    <i class="ri-download-line me-1"></i> 下载交易证明
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- 配送信息 -->
                    <div class="card mb-4">
                        <div class="card-body p-4">
                            <h4 class="fw-bold mb-4">配送信息</h4>

                            <div class="row mb-4">
                                <div class="col-md-6">
                                    <p class="text-muted mb-1 small">配送方式：</p>
                                    <p class="fw-bold mb-0">{{ deliveryInfo.method }}</p>
                                </div>
                                <div class="col-md-6">
                                    <p class="text-muted mb-1 small">预计送达时间：</p>
                                    <p class="fw-bold mb-0">{{ deliveryInfo.estimatedDelivery }}</p>
                                </div>
                            </div>

                            <!-- 配送时间线 -->
                            <div class="delivery-timeline">
                                <div v-for="(step, index) in deliverySteps" :key="index"
                                    class="timeline-item d-flex align-items-start mb-3-ltb">
                                    <div class="timeline-icon me-3">
                                        <div class="rounded-circle d-flex align-items-center justify-content-center"
                                            :class="step.iconClass" style="width: 40px; height: 40px;">
                                            <i :class="[step.icon, step.completed ? 'text-white' : 'text-muted']"></i>
                                        </div>
                                    </div>
                                    <div class="timeline-content">
                                        <h6 class="mb-1" :class="step.completed ? 'text-dark' : 'text-muted'">{{
                                            step.title }}</h6>
                                        <p class="text-muted small mb-0">{{ step.description }}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- 温馨提示 -->
                    <div class="card">
                        <div class="card-body p-4">
                            <h4 class="fw-bold mb-4">温馨提示</h4>

                            <ul class="list-unstyled mb-4">
                                <li class="mb-3 d-flex align-items-start">
                                    <i class="ri-arrow-right-s-line text-primary me-2 mt-1"></i>
                                    <span>商品配送过程中，您可以通过"我的订单"页面随时查看物流状态。</span>
                                </li>
                                <li class="mb-3 d-flex align-items-start">
                                    <i class="ri-arrow-right-s-line text-primary me-2 mt-1"></i>
                                    <span>商品全程区块链溯源，您可以通过扫描商品包装上的二维码，了解产品的详细溯源信息。</span>
                                </li>
                                <li class="mb-3 d-flex align-items-start">
                                    <i class="ri-arrow-right-s-line text-primary me-2 mt-1"></i>
                                    <span>如果您对订单有任何疑问，可以通过客服电话 400-123-4567 联系我们。</span>
                                </li>
                                <li class="d-flex align-items-start">
                                    <i class="ri-arrow-right-s-line text-primary me-2 mt-1"></i>
                                    <span>收到商品后，请确认商品完好后再签收。如有问题，请在签收后7天内联系客服。</span>
                                </li>
                            </ul>

                            <div class="text-center">
                                <router-link to="/" class="btn btn-success px-5 py-2">
                                    <i class="ri-home-line me-2"></i> 返回首页
                                </router-link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'

export default {
    name: 'PaymentSuccess',
    setup() {
        const route = useRoute()
        
        // 响应式数据
        const orderInfo = ref({
            orderNumber: '',
            orderTime: '',
            paymentMethod: '',
            totalAmount: '0.00',
            shippingAddress: '',
            items: [],
            subtotal: '0.00',
            shippingFee: '0.00',
            blockchainFee: '0.00'
        })

        const blockchainInfo = ref({
            transactionHash: '0x742d35Cc6032C0532dfe4a1b3c2B5Ff8B0bFb6f8',
            blockNumber: '16,234,567',
            gasUsed: '21,000',
            confirmations: 18,
            confirmTime: '',
            networkFee: '0.00085 ETH'
        })

        const deliveryInfo = ref({
            method: '',
            estimatedDelivery: ''
        })

        const deliverySteps = ref([
            {
                title: '订单已支付',
                description: '订单确认中',
                icon: 'ri-checkbox-circle-line',
                iconClass: 'bg-success',
                completed: true
            },
            {
                title: '订单处理中',
                description: '商家正在处理您的订单',
                icon: 'ri-time-line',
                iconClass: 'bg-primary',
                completed: true
            },
            {
                title: '商品出库',
                description: '等待商品出库',
                icon: 'ri-inbox-line',
                iconClass: 'bg-light border',
                completed: false
            },
            {
                title: '等待配送',
                description: '商品配送中',
                icon: 'ri-truck-line',
                iconClass: 'bg-light border',
                completed: false
            }
        ])

        // API配置
        const API_BASE = 'http://localhost:3001/api'
        const testToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODU5Nzg5NGZlYTQ1Yjc3NGUzNTAwNzkiLCJpYXQiOjE3NTA2OTQzNTcsImV4cCI6MTc1MTI5OTE1NywiYXVkIjoiYWdyb2NoYWluLXVzZXJzIiwiaXNzIjoiYWdyb2NoYWluLXBsYXRmb3JtIn0.AaE-qmCXJvilIOv0sN8E9jNrAfcuSMrUQtCL3WrXDCA'

        const getAuthHeaders = () => ({
            'Authorization': `Bearer ${testToken}`,
            'Content-Type': 'application/json'
        })

        // 从后端获取订单详情
        const fetchOrderDetail = async (orderId) => {
            try {
                console.log('🔍 获取订单详情:', orderId)
                const response = await axios.get(`${API_BASE}/orders/${orderId}`, {
                    headers: getAuthHeaders()
                })

                if (response.data.success) {
                    const order = response.data.data.order
                    console.log('✅ 订单详情获取成功:', order)

                    // 更新订单信息
                    orderInfo.value = {
                        orderNumber: order.orderNumber,
                        orderTime: formatDateTime(new Date(order.orderTime)),
                        paymentMethod: order.paymentMethodText,
                        totalAmount: order.totalAmount.toFixed(2),
                        shippingAddress: `${order.shippingAddress.name}，${order.shippingAddress.phone}，${order.shippingAddress.address}`,
                        items: order.items.map(item => ({
                            id: item.productId,
                            name: item.name,
                            price: item.price,
                            quantity: item.quantity,
                            image: item.image,
                            selectedSpec: item.selectedSpec
                        })),
                        subtotal: order.subtotal.toFixed(2),
                        shippingFee: order.shippingFee.toFixed(2),
                        blockchainFee: order.blockchainFee.toFixed(2)
                    }

                    // 更新配送信息
                    deliveryInfo.value = {
                        method: order.deliveryMethodText,
                        estimatedDelivery: calculateDeliveryTime(order.deliveryMethod)
                    }

                    // 更新配送步骤
                    updateDeliverySteps(order)

                    // 更新区块链确认时间
                    if (order.paymentTime) {
                        const confirmTime = new Date(new Date(order.paymentTime).getTime() + 2 * 60 * 1000)
                        blockchainInfo.value.confirmTime = formatDateTime(confirmTime)
                    } else {
                        const confirmTime = new Date(new Date(order.orderTime).getTime() + 2 * 60 * 1000)
                        blockchainInfo.value.confirmTime = formatDateTime(confirmTime)
                    }

                    return true
                } else {
                    console.error('❌ 获取订单详情失败:', response.data.message)
                    return false
                }
            } catch (error) {
                console.error('❌ 获取订单详情错误:', error)
                return false
            }
        }

        // 更新配送步骤
        const updateDeliverySteps = (order) => {
            const orderTime = new Date(order.orderTime)
            
            // 根据订单状态动态更新配送步骤
            const steps = [
                {
                    title: '订单已支付',
                    description: formatDateTime(orderTime),
                    icon: 'ri-checkbox-circle-line',
                    iconClass: 'bg-success',
                    completed: true
                },
                {
                    title: '订单处理中',
                    description: order.status === '待支付' ? '等待支付确认' : '商家正在处理您的订单',
                    icon: 'ri-time-line',
                    iconClass: order.status === '待支付' ? 'bg-warning' : 'bg-primary',
                    completed: order.status !== '待支付'
                },
                {
                    title: '商品出库',
                    description: order.status === '已发货' || order.status === '待收货' || order.status === '已完成' 
                        ? (order.shippedTime ? formatDateTime(new Date(order.shippedTime)) : '商品已出库') 
                        : '等待商品出库',
                    icon: 'ri-inbox-line',
                    iconClass: (order.status === '已发货' || order.status === '待收货' || order.status === '已完成') 
                        ? 'bg-success' : 'bg-light border',
                    completed: order.status === '已发货' || order.status === '待收货' || order.status === '已完成'
                },
                {
                    title: '等待配送',
                    description: order.status === '待收货' || order.status === '已完成' 
                        ? '商品配送中' 
                        : '等待配送',
                    icon: 'ri-truck-line',
                    iconClass: (order.status === '待收货' || order.status === '已完成') 
                        ? 'bg-primary' : 'bg-light border',
                    completed: order.status === '待收货' || order.status === '已完成'
                }
            ]

            // 如果订单已完成，添加签收步骤
            if (order.status === '已完成') {
                steps.push({
                    title: '已签收',
                    description: order.deliveredTime ? formatDateTime(new Date(order.deliveredTime)) : '订单已完成',
                    icon: 'ri-checkbox-circle-line',
                    iconClass: 'bg-success',
                    completed: true
                })
            }

            deliverySteps.value = steps
        }

        // 格式化日期时间
        const formatDateTime = (date) => {
            if (!date) return ''
            return date.toLocaleString('zh-CN', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            })
        }

        // 计算配送时间
        const calculateDeliveryTime = (deliveryType) => {
            const now = new Date()
            let startDate = new Date(now)
            let endDate = new Date(now)

            switch (deliveryType) {
                case 'standard':
                    startDate.setDate(now.getDate() + 3)
                    endDate.setDate(now.getDate() + 5)
                    break
                case 'express':
                    startDate.setDate(now.getDate() + 1)
                    endDate.setDate(now.getDate() + 2)
                    break
                case 'sameDay':
                    return '今日送达'
                default:
                    startDate.setDate(now.getDate() + 3)
                    endDate.setDate(now.getDate() + 5)
            }

            const formatDate = (date) => {
                const year = date.getFullYear()
                const month = String(date.getMonth() + 1).padStart(2, '0')
                const day = String(date.getDate()).padStart(2, '0')
                return `${year}-${month}-${day}`
            }

            return `${formatDate(startDate)} ~ ${formatDate(endDate)}`
        }

        // 获取规格文本
        const getSpecText = (spec) => {
            if (!spec) return '1kg、3kg、5kg...'
            return `${spec}`
        }

        // 初始化订单数据
        const initializeOrderData = async () => {
            // 优先从路由参数获取订单ID
            const orderId = route.query.orderId || route.params.orderId
            
            if (orderId) {
                console.log('📋 从路由参数获取订单ID:', orderId)
                const success = await fetchOrderDetail(orderId)
                if (success) {
                    // 清除localStorage中的临时数据
                    localStorage.removeItem('lastOrderData')
                    return
                }
            }

            // 如果路由没有订单ID，尝试从localStorage获取
            const savedOrderData = localStorage.getItem('lastOrderData')
            if (savedOrderData) {
                console.log('📋 从localStorage获取订单数据')
                const data = JSON.parse(savedOrderData)
                
                if (data.orderNumber) {
                    // 如果有订单号，尝试从后端获取
                    const success = await fetchOrderDetail(data.orderNumber)
                    if (success) {
                        localStorage.removeItem('lastOrderData')
                        return
                    }
                }

                // 如果后端获取失败，使用localStorage数据
                console.log('⚠️ 使用localStorage临时数据')
                const now = new Date()

                orderInfo.value = {
                    orderNumber: data.orderNumber || 'TMP' + Date.now(),
                    orderTime: data.orderTime || formatDateTime(now),
                    paymentMethod: getPaymentMethodText(data.payment || 'zlt'),
                    totalAmount: (data.totalAmount || 0).toFixed(2),
                    shippingAddress: data.shippingAddress || '地址信息缺失',
                    items: data.items || [],
                    subtotal: (data.subtotal || 0).toFixed(2),
                    shippingFee: (data.shippingFee || 0).toFixed(2),
                    blockchainFee: (data.blockchainFee || 0).toFixed(2)
                }

                deliveryInfo.value = {
                    method: getDeliveryMethodText(data.delivery || 'standard'),
                    estimatedDelivery: calculateDeliveryTime(data.delivery || 'standard')
                }

                const confirmTime = new Date(now.getTime() + 2 * 60 * 1000)
                blockchainInfo.value.confirmTime = formatDateTime(confirmTime)

                localStorage.removeItem('lastOrderData')
            } else {
                // 没有任何订单数据，显示错误提示
                console.log('⚠️ 没有找到订单数据')
                alert('未找到订单信息，请从订单列表查看')
                // 可以重定向到订单列表页面
                // router.push('/user#my-orders')
            }
        }

        // 获取支付方式文本
        const getPaymentMethodText = (method) => {
            const methods = {
                'zlt': 'ZLT代币支付',
                'eth': 'ETH支付',
                'alipay': '支付宝支付'
            }
            return methods[method] || 'ZLT代币支付'
        }

        // 获取配送方式文本
        const getDeliveryMethodText = (method) => {
            const methods = {
                'standard': '标准配送（3-5个工作日）',
                'express': '快速配送（1-2个工作日）',
                'sameDay': '加急配送（当天送达）'
            }
            return methods[method] || '标准配送（3-5个工作日）'
        }

        // 复制到剪贴板
        const copyToClipboard = async (text) => {
            try {
                await navigator.clipboard.writeText(text)
                alert('交易哈希已复制到剪贴板')
            } catch (err) {
                const textArea = document.createElement('textarea')
                textArea.value = text
                document.body.appendChild(textArea)
                textArea.select()
                document.execCommand('copy')
                document.body.removeChild(textArea)
                alert('交易哈希已复制到剪贴板')
            }
        }

        // 在区块浏览器中查看
        const viewOnBlockchain = () => {
            const url = `https://etherscan.io/tx/${blockchainInfo.value.transactionHash}`
            window.open(url, '_blank')
        }

        // 下载交易证明
        const downloadProof = () => {
            alert('交易证明下载功能即将上线！')
        }

        // 组件挂载时初始化数据
        onMounted(() => {
            initializeOrderData()
        })

        return {
            orderInfo,
            blockchainInfo,
            deliveryInfo,
            deliverySteps,
            getSpecText,
            copyToClipboard,
            viewOnBlockchain,
            downloadProof
        }
    }
}
</script>

<style scoped>
/* 支付成功页面样式 */
.payment-success {
    min-height: 100vh;
    background-color: #f8f9fa;
}

/* 卡片样式 */
.card {
    border: 1px solid #e9ecef;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    background-color: white;
}

/* 表格样式 */
.table {
    margin-bottom: 0;
}

.table th {
    font-weight: 600;
    color: #6c757d;
    font-size: 0.875rem;
    padding: 12px 8px;
    border-bottom: 2px solid #e9ecef;
}

.table td {
    padding: 12px 8px;
    vertical-align: middle;
    border-bottom: 1px solid #f0f0f0;
}

/* 代码块样式 */
code {
    background-color: #f8f9fa;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 0.75rem;
    color: #495057;
    border: 1px solid #e9ecef;
    word-break: break-all;
}

/* 配送时间线样式 */
.delivery-timeline .timeline-item {
    position: relative;
}

.delivery-timeline .timeline-item:not(:last-child)::after {
    content: '';
    position: absolute;
    left: 19px;
    top: 40px;
    width: 2px;
    height: calc(100% + 12px);
    background-color: #e9ecef;
}

/* 成功图标动画 */
.ri-checkbox-circle-line {
    animation: successPulse 2s ease-in-out infinite;
}

@keyframes successPulse {
    0% {
        transform: scale(1);
    }

    50% {
        transform: scale(1.05);
    }

    100% {
        transform: scale(1);
    }
}

/* 按钮样式 */
.btn {
    border-radius: 8px;
    font-weight: 500;
    padding: 8px 16px;
}

.btn-success {
    background-color: #28a745;
    border-color: #28a745;
}

.btn-success:hover {
    background-color: #218838;
    border-color: #1e7e34;
}

/* 警告框样式 */
.alert {
    border-radius: 8px;
    border-width: 1px;
}

/* 列表样式 */
.list-unstyled li {
    line-height: 1.6;
}

.mb-2-zfcg {
    margin-bottom: 1.2rem !important;
}

.table-responsive-splb {
    overflow-x: hidden !important;
}

.mb-3-ltb {
    margin-bottom: 2rem !important;
}

/* 响应式设计 */
@media (max-width: 768px) {
    .container .row>div {
        margin-bottom: 20px;
    }

    .d-flex.justify-content-start {
        flex-direction: column;
        gap: 10px;
    }

    .table-responsive {
        font-size: 0.875rem;
    }

    .delivery-timeline .timeline-item {
        margin-bottom: 20px;
    }
}
</style>