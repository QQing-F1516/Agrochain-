<template>
  <!-- 页脚 -->
  <footer class="footer">
    <div class="container footer-container">
      <!-- 公司简介 -->
      <div class="footer-section">
        <h3>农产品交易</h3>
        <p>致力于通过区块链技术，为每一位消费者提供真实、透明的三亚特产农产品。</p>
        <div class="mt-3">
          <a href="#" 
             class="text-white me-3" 
             @click.prevent="openSocialLink('wechat')"
             title="微信">
            <i class="ri-wechat-line"></i>
          </a>
          <a href="#" 
             class="text-white me-3" 
             @click.prevent="openSocialLink('weibo')"
             title="微博">
            <i class="ri-weibo-line"></i>
          </a>
          <a href="#" 
             class="text-white me-3" 
             @click.prevent="openSocialLink('instagram')"
             title="Instagram">
            <i class="ri-instagram-line"></i>
          </a>
          <a href="#" 
             class="text-white" 
             @click.prevent="openSocialLink('twitter')"
             title="Twitter">
            <i class="ri-twitter-x-line"></i>
          </a>
        </div>
      </div>
      
      <!-- 快速链接 -->
      <div class="footer-section">
        <h3>快速链接</h3>
        <ul class="footer-links">
          <li><router-link to="/">首页</router-link></li>
          <li><router-link to="/products">产品展示</router-link></li>
          <li><router-link to="/blockchain-trace">溯源系统</router-link></li>
          <li><router-link to="/about">关于我们</router-link></li>
        </ul>
      </div>
      
      <!-- 客户服务 -->
      <div class="footer-section">
        <h3>客户服务</h3>
        <ul class="footer-links">
          <li><a href="#" @click.prevent="showServiceInfo('guide')">购买指南</a></li>
          <li><a href="#" @click.prevent="showServiceInfo('shipping')">配送方式</a></li>
          <li><a href="#" @click.prevent="showServiceInfo('payment')">支付方式</a></li>
          <li><a href="#" @click.prevent="showServiceInfo('service')">售后服务</a></li>
        </ul>
      </div>
      
      <!-- 联系我们 -->
      <div class="footer-section">
        <h3>联系我们</h3>
        <ul class="footer-links">
          <li>
            <i class="ri-map-pin-line me-2"></i> 
            <span>海南省三亚市</span>
          </li>
          <li>
            <a href="tel:400-123-4567" class="footer-contact-link">
              <i class="ri-phone-line me-2"></i> 
              <span>400-123-4567</span>
            </a>
          </li>
          <li>
            <a href="mailto:contact@agrochain.com" class="footer-contact-link">
              <i class="ri-mail-line me-2"></i> 
              <span>contact@agrochain.com</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
    
    <!-- 版权信息 -->
    <div class="container">
      <div class="copyright">
        <p>© {{ currentYear }} 农产品交易 版权所有 | 基于区块链技术的农产品交易平台</p>
      </div>
    </div>
  </footer>
</template>

<script>
import { computed } from 'vue'

export default {
  name: 'Footer',
  setup() {
    // 当前年份
    const currentYear = computed(() => new Date().getFullYear())
    
    // 打开社交媒体链接
    function openSocialLink(platform) {
      const socialLinks = {
        wechat: '#', // 可以换成微信二维码弹窗
        weibo: 'https://weibo.com',
        instagram: 'https://instagram.com',
        twitter: 'https://twitter.com'
      }
      
      if (platform === 'wechat') {
        // 可以在这里显示微信二维码弹窗
        alert('微信联系方式：请扫描二维码')
      } else {
        window.open(socialLinks[platform], '_blank')
      }
    }
    
    // 显示服务信息
    function showServiceInfo(type) {
      const serviceInfo = {
        guide: '购买指南：选择商品 → 查看溯源信息 → 添加购物车 → 结算支付',
        shipping: '配送方式：顺丰快递，全国包邮，1-3天到达',
        payment: '支付方式：支持微信支付、支付宝、银行卡及ZLT代币支付',
        service: '售后服务：7天无理由退货，质量问题免费换货'
      }
      
      alert(serviceInfo[type])
    }
    
    return {
      currentYear,
      openSocialLink,
      showServiceInfo
    }
  }
}
</script>

<style scoped>
/* 页脚特定样式 */
.footer-contact-link {
  color: var(--gray-light);
  text-decoration: none;
  transition: color 0.3s ease;
  display: flex;
  align-items: center;
}

.footer-contact-link:hover {
  color: var(--white);
}

.footer-links a {
  transition: color 0.3s ease;
}

.footer-links a:hover {
  color: var(--accent-color);
}

/* 社交媒体图标 */
.footer-section a[title] {
  display: inline-block;
  padding: 8px;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.footer-section a[title]:hover {
  background-color: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .footer-section {
    margin-bottom: 2rem;
  }
  
  .footer-section h3 {
    font-size: 1.2rem;
  }
  
  .footer-container {
    grid-template-columns: 1fr;
    gap: 0;
  }
}

/* Vue Router链接样式 */
.footer-links .router-link-active {
  color: var(--accent-color);
}
</style>
