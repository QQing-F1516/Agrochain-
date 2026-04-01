<template>
    <div class="home">
        <!-- 主横幅 -->
        <div class="container mt-4">
            <div class="card" style="border-radius: 15px; overflow: hidden;">
                <div style="position: relative;">
                    <img src="/src/assets/images/首页图.jpg" class="w-100" style="height: 400px; object-fit: cover;"
                        alt="三亚农产品" @error="handleImageError">
                    <div
                        style="position: absolute; bottom: 0; left: 0; right: 0; padding: 30px; background: linear-gradient(to top, rgba(0,0,0,0.7), transparent);">
                        <h1 class="text-white fw-bold">三亚农产品 - 大自然的馈赠</h1>
                        <p class="text-white mb-4">每一颗农产品，都有独特的区块链身份标识，从种植到收获，全程可追溯</p>
                        <div class="d-flex gap-3">
                            <router-link to="/products" class="btn btn-primary">立即选购</router-link>
                            <router-link to="/blockchain-trace" class="btn btn-outline"
                                style="background: rgba(255,255,255,0.2); color: white; border-color: white;">
                                了解溯源系统
                            </router-link>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 区块链溯源系统介绍 -->
        <div class="container mt-5">
            <div class="row">
                <div class="col">
                    <h2 class="fw-bold mb-4 text-center">区块链溯源 - 保证正品</h2>
                    <p class="text-muted text-center mb-5">通过区块链技术，我们为每一颗农产品提供独一无二的身份标识，您可以追踪整个生命周期:</p>
                </div>
            </div>

            <div class="row row-cols-1 row-cols-md-4 g-4">
                <div v-for="(stage, index) in blockchainStages" :key="index" class="col-custom"
                    :style="{ width: stage.width }">
                    <div class="card h-100 bg-light position-relative">
                        <img :src="stage.image" class="card-img-top" style="object-fit: cover; height: 100%;"
                            :alt="stage.title" @error="handleImageError">
                        <div class="card-body d-flex flex-column justify-content-center align-items-center position-absolute top-0 start-0 w-100 h-100 text-white"
                            style="background: rgba(0, 0, 0, 0.3);">
                            <h5 class="card-title mb-3">{{ stage.title }}</h5>
                            <p class="card-text small text-center" style="color: white;">{{ stage.description }}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row justify-content-center mt-5">
                <router-link to="/blockchain-trace" class="btn btn-primary">探索溯源系统</router-link>
            </div>
        </div>

        <!-- 精选产品 -->
        <div class="container mt-5 pt-3">
            <h2 class="text-center fw-bold mb-1">精选特产</h2>
            <p class="text-center text-muted mb-5">每一个产品都经过精心挑选，区块链技术保证品质</p>

            <div class="product-grid">
                <div v-for="product in featuredProducts.slice(0, 4)" :key="product.id" class="card">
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
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="fw-bold text-primary">¥{{ product.price.toFixed(2) }}</span>
                            <router-link :to="`/product/${product.id}`"
                                class="btn btn-sm btn-outline">查看详情</router-link>
                        </div>
                    </div>
                </div>
            </div>

            <div class="text-center mt-4">
                <router-link to="/products" class="btn btn-primary">查看全部产品</router-link>
            </div>
        </div>

        <!-- 购买流程 -->
        <div class="container mt-5 py-3">
            <h2 class="text-center fw-bold mb-5">购买流程</h2>

            <div class="row">
                <div v-for="(step, index) in purchaseSteps" :key="index" class="col-md-3 text-center mb-4">
                    <div class="bg-light p-4 rounded-circle mx-auto"
                        style="width: 100px; height: 100px; display: flex; align-items: center; justify-content: center;">
                        <i :class="step.icon" style="font-size: 36px; color: var(--primary-color);"></i>
                    </div>
                    <h5 class="mt-3">{{ step.title }}</h5>
                    <p class="text-muted small">{{ step.description }}</p>
                </div>
            </div>
        </div>

        <!-- 用户评价 -->
        <div class="container mt-5 pt-2 pb-5">
            <h2 class="text-center fw-bold mb-1">用户评价</h2>
            <p class="text-center text-muted mb-5">来自真实用户的购买体验</p>

            <div class="row">
                <div v-for="(review, index) in userReviews" :key="index" class="col-md-4 mb-4">
                    <div class="card h-100 p-4">
                        <div class="d-flex align-items-center mb-3">
                            <img :src="review.avatar" class="rounded-circle me-3" width="50" height="50"
                                :alt="review.name" @error="handleImageError">
                            <div>
                                <h5 class="m-0">{{ review.name }}</h5>
                                <div class="text-warning">
                                    <i v-for="i in Math.floor(review.rating)" :key="i" class="ri-star-fill"></i>
                                    <i v-if="review.rating % 1 !== 0" class="ri-star-half-fill"></i>
                                </div>
                            </div>
                        </div>
                        <p class="mb-2">{{ review.content }}</p>
                        <p class="text-muted small m-0">购买了: {{ review.product }}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { computed, onMounted } from 'vue'
import { useProductsStore } from '@/stores/products'

export default {
    name: 'Home',
    setup() {
        const productsStore = useProductsStore()

        // 获取精选产品
        const featuredProducts = computed(() => {
            console.log('Featured products:', productsStore.featuredProducts)
            return productsStore.featuredProducts
        })

        // 图片错误处理
        function handleImageError(event) {
            console.error('图片加载失败:', event.target.src)
            event.target.src = 'https://via.placeholder.com/400x200?text=图片加载中'
        }

        // 区块链溯源阶段
        const blockchainStages = [
            {
                title: '种植环境记录',
                description: '海拔3000米以上，无污染环境',
                image: '/src/assets/images/图1.jpg',
                width: '20%'
            },
            {
                title: '生长过程监控',
                description: '真实记录生长环境和天气数据',
                image: '/src/assets/images/图2.jpg',
                width: '40%'
            },
            {
                title: '采摘与加工',
                description: '传统工艺与现代科技的结合',
                image: '/src/assets/images/图3.jpg',
                width: '20%'
            },
            {
                title: '物流与配送',
                description: '每一步流转都记录在区块链上',
                image: '/src/assets/images/图4.jpg',
                width: '20%'
            }
        ]

        // 购买流程
        const purchaseSteps = [
            {
                icon: 'ri-user-add-line',
                title: '注册/登录账户',
                description: '创建您的区块链钱包身份'
            },
            {
                icon: 'ri-shopping-basket-2-line',
                title: '选择心仪商品',
                description: '查看产品详情和溯源信息'
            },
            {
                icon: 'ri-secure-payment-line',
                title: '区块链支付',
                description: '安全、透明的交易记录'
            },
            {
                icon: 'ri-truck-line',
                title: '物流跟踪',
                description: '全程区块链记录配送过程'
            }
        ]

        // 用户评价
        const userReviews = [
            {
                name: '张女士',
                avatar: '/src/assets/images/用户1.jpg',
                rating: 5,
                content: '农产品的品质非常好，口感甜脆，而且通过区块链可以查到整个生产过程，让人很放心。包装也很精美，送人自用两相宜。',
                product: '有机农产品'
            },
            {
                name: '赵先生',
                avatar: '/src/assets/images/用户2.jpg',
                rating: 4.5,
                content: '第一次用区块链购物，整个过程很流畅。农产品冻特别好吃，和市面上买其他果冻的完全不同，回购了好几次。',
                product: '农产品冻礼盒'
            },
            {
                name: '李女士',
                avatar: '/src/assets/images/用户3.jpg',
                rating: 5,
                content: '农产品真的很特别，口感醇厚，清喉润嗓。最喜欢的是可以通过区块链查看整个制作过程，这种透明度很难得。',
                product: '农产品礼盒'
            }
        ]

        onMounted(async () => {
            console.log('Home component mounted')
            console.log('Products store:', productsStore)
            await productsStore.fetchProductsFromAPI()
        })

        return {
            featuredProducts,
            blockchainStages,
            purchaseSteps,
            userReviews,
            handleImageError
        }
    }
}
</script>

<style scoped>
/* 首页特定样式 */
.home {
    min-height: 100vh;
}

/* 产品卡片动画 */
.product-grid .card {
    transition: all 0.3s ease;
}

.product-grid .card:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

/* 响应式调整 */
@media (max-width: 768px) {
    .hero-content h1 {
        font-size: 1.8rem;
    }

    .hero-content p {
        font-size: 0.9rem;
    }

    .d-flex.gap-3 {
        flex-direction: column;
        gap: 10px !important;
    }
}
</style>
