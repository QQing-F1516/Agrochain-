<template>
  <div>
    <!-- 页面标题 -->
    <div class="container mt-4">
      <div class="row">
        <div class="col-12 text-center">
          <h1 class="fw-bold mb-0">区块链溯源系统</h1>
          <p class="text-muted mb-5">利用区块链技术，确保每一颗农产品的真实性和可追溯性</p>
        </div>
      </div>
    </div>

    <!-- 溯源系统介绍 -->
    <div class="container mt-3">
      <div class="row align-items-center mb-5">
        <div class="col-md-6">
          <h2 class="fw-bold mb-4">什么是区块链溯源</h2>
          <p>区块链溯源是利用区块链技术的不可篡改、分布式存储等特性，为每一个产品建立唯一的身份标识和全生命周期的数据记录。</p>
          <p>在我们的三亚农产品交易系统中，从种植、生长、采摘、包装到运输的每一个环节都被记录在区块链上，确保信息的真实性和可验证性。</p>
          <p>通过扫描产品上的二维码，消费者可以查看完整的产品溯源信息，了解产品的来源和品质保证。</p>
        </div>
        <div class="col-md-6">
          <video class="navbar-video" autoplay muted loop style="height: 600px;width: 600px;">
            <source src="@/assets/images/block chain.mp4" type="video/mp4">
          </video>
        </div>
      </div>

      <!-- 区块链溯源的优势 -->
      <div class="row mb-5">
        <div class="col-12">
          <h2 class="fw-bold mb-4 text-center">区块链溯源的优势</h2>
        </div>

        <div class="col-md-4 mb-4">
          <div class="card h-100">
            <div class="card-body">
              <div class="d-flex align-items-center mb-3">
                <div class="trace-icon me-3">
                  <i class="ri-shield-check-fill"></i>
                </div>
                <h4 class="card-title m-0">真实性保证</h4>
              </div>
              <p class="card-text">区块链的不可篡改特性确保所有记录的真实可靠，从源头杜绝假冒伪劣产品。</p>
            </div>
          </div>
        </div>

        <div class="col-md-4 mb-4">
          <div class="card h-100">
            <div class="card-body">
              <div class="d-flex align-items-center mb-3">
                <div class="trace-icon me-3">
                  <i class="ri-eye-fill"></i>
                </div>
                <h4 class="card-title m-0">透明度</h4>
              </div>
              <p class="card-text">所有产品信息公开透明，消费者可以查看完整的产品生命周期，增强购买信心。</p>
            </div>
          </div>
        </div>

        <div class="col-md-4 mb-4">
          <div class="card h-100">
            <div class="card-body">
              <div class="d-flex align-items-center mb-3">
                <div class="trace-icon me-3">
                  <i class="ri-link-m"></i>
                </div>
                <h4 class="card-title m-0">不可篡改</h4>
              </div>
              <p class="card-text">一旦信息被记录在区块链上，就无法被更改，确保数据永久保存且真实可靠。</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 溯源流程 -->
      <div class="row mb-5">
        <div class="col-12 text-center mb-4">
          <h2 class="fw-bold">溯源流程</h2>
          <p class="text-muted">从种植到餐桌，全程可追溯</p>
        </div>

        <div class="col-12">
          <div class="position-relative">
            <!-- 流程线 -->
            <div class="position-absolute start-50 translate-middle-x"
              style="height: 100%; width: 2px; background-color: var(--primary-color); top: 0; z-index: -1;"></div>

            <!-- 流程步骤 -->
            <div class="row mb-5">
              <div class="col-md-5 text-end pe-5">
                <h4 class="fw-bold">种植环境</h4>
                <p>记录种植地区、海拔、土壤环境等基础信息</p>
              </div>
              <div class="col-md-2 text-center">
                <div class="trace-icon mx-auto mb-2" style="width: 60px; height: 60px;">
                  <i class="ri-plant-line" style="font-size: 24px;"></i>
                </div>
                <div class="trace-hash">上链时间: 种植初期</div>
              </div>
              <div class="col-md-5"></div>
            </div>

            <div class="row mb-5">
              <div class="col-md-5"></div>
              <div class="col-md-2 text-center">
                <div class="trace-icon mx-auto mb-2" style="width: 60px; height: 60px;">
                  <i class="ri-sun-line" style="font-size: 24px;"></i>
                </div>
                <div class="trace-hash">上链时间: 生长期间</div>
              </div>
              <div class="col-md-5 ps-5">
                <h4 class="fw-bold">生长周期</h4>
                <p>记录气候条件、生长状态、农事活动、肥料使用等</p>
              </div>
            </div>

            <div class="row mb-5">
              <div class="col-md-5 text-end pe-5">
                <h4 class="fw-bold">采摘与加工</h4>
                <p>记录采摘时间、加工方式、质量检测等信息</p>
              </div>
              <div class="col-md-2 text-center">
                <div class="trace-icon mx-auto mb-2" style="width: 60px; height: 60px;">
                  <i class="ri-hand-heart-line" style="font-size: 24px;"></i>
                </div>
                <div class="trace-hash">上链时间: 采摘后</div>
              </div>
              <div class="col-md-5"></div>
            </div>

            <div class="row mb-5">
              <div class="col-md-5"></div>
              <div class="col-md-2 text-center">
                <div class="trace-icon mx-auto mb-2" style="width: 60px; height: 60px;">
                  <i class="ri-award-line" style="font-size: 24px;"></i>
                </div>
                <div class="trace-hash">上链时间: 包装前</div>
              </div>
              <div class="col-md-5 ps-5">
                <h4 class="fw-bold">质量认证</h4>
                <p>记录产品各项质量指标、认证信息、检测报告等</p>
              </div>
            </div>

            <div class="row">
              <div class="col-md-5 text-end pe-5">
                <h4 class="fw-bold">物流配送</h4>
                <p>记录物流信息、运输条件、温度控制等环节</p>
              </div>
              <div class="col-md-2 text-center">
                <div class="trace-icon mx-auto mb-2" style="width: 60px; height: 60px;">
                  <i class="ri-truck-line" style="font-size: 24px;"></i>
                </div>
                <div class="trace-hash">上链时间: 发货时</div>
              </div>
              <div class="col-md-5"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- 溯源查询区域 -->
      <div class="row mb-5">
        <div class="col-12">
          <div class="card">
            <div class="card-body p-5">
              <h2 class="text-center fw-bold mb-4">产品溯源查询</h2>
              <div class="row justify-content-center">
                <div class="col-md-8">
                  <div class="mb-4 text-center">
                    <p>输入产品包装上的溯源码或扫描二维码，查询产品完整溯源信息</p>
                  </div>
                  <div class="input-group mb-4">
                    <input type="text" class="form-control" placeholder="请输入产品溯源码 (例如: 0x7F9d8...)" v-model="traceCode"
                      @keyup.enter="searchTrace">
                    <button class="btn btn-primary" type="button" @click="searchTrace">查询</button>
                  </div>
                  <div class="text-center">
                    <p class="mb-3">或者</p>
                    <button class="btn btn-outline-primary" @click="scanQRCode">
                      <i class="ri-qr-scan-line me-2"></i> 扫描二维码
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 溯源案例 -->
      <div class="row mb-5">
        <div class="col-12 text-center mb-4">
          <h2 class="fw-bold">溯源案例展示</h2>
          <p class="text-muted">了解我们如何追踪每一颗农产品的完整生命周期</p>
        </div>

        <div class="col-md-6 mb-4">
          <div class="card h-100">
            <img src="@/assets/images/鸡蛋.jpg" class="card-img-top" style="height: 400px; object-fit: cover;"
              alt="鸡蛋溯源案例">
            <div class="card-body">
              <h5 class="card-title fw-bold">鸡蛋 溯源案例</h5>
              <p class="card-text">每一次流转都像 "盖戳" 一样被加密记录，成为食品安全追溯体系中一个可信赖的 "节点"，也让餐桌前的每一次选择，都多了一份透明的保障。</p>
              <button class="btn btn-outline-primary" @click="viewCase('egg')">查看案例</button>
            </div>
          </div>
        </div>

        <div class="col-md-6 mb-4">
          <div class="card h-100">
            <img src="@/assets/images/腊肠.jpg" class="card-img-top" style="height: 400px; object-fit: cover;"
              alt="腊肠溯源案例">
            <div class="card-body">
              <h5 class="card-title fw-bold">腊肠 溯源案例</h5>
              <p class="card-text">腊肠的溯源信息不仅包含原材料的溯源记录，还包括选材工艺、烹制过程、储存条件等关键信息，保证产品品质。</p>
              <button class="btn btn-outline-primary" @click="viewCase('sausage')">查看案例</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 问答区域 -->
    <div class="container mt-5 mb-5">
      <div class="row">
        <div class="col-12 text-center mb-4">
          <h2 class="fw-bold">常见问题</h2>
        </div>

        <div class="col-md-6 mb-4">
          <div class="card h-100">
            <div class="card-body">
              <h5 class="card-title fw-bold">什么是区块链技术？</h5>
              <p class="card-text">区块链是一种分布式数据库技术，它允许多方共同维护一个安全、不可篡改、可追溯的信息链。在我们的溯源系统中，区块链确保所有产品信息真实可靠。</p>
            </div>
          </div>
        </div>

        <div class="col-md-6 mb-4">
          <div class="card h-100">
            <div class="card-body">
              <h5 class="card-title fw-bold">如何验证产品的溯源信息？</h5>
              <p class="card-text">每件产品包装上都有唯一的溯源码和二维码，消费者可以通过我们的网站或App输入溯源码或扫描二维码查询完整的溯源信息。</p>
            </div>
          </div>
        </div>

        <div class="col-md-6 mb-4">
          <div class="card h-100">
            <div class="card-body">
              <h5 class="card-title fw-bold">为什么需要区块链溯源？</h5>
              <p class="card-text">传统溯源系统容易被篡改，难以确保信息真实性。区块链溯源通过技术手段确保信息不可篡改，让消费者能够信任产品的来源和品质。</p>
            </div>
          </div>
        </div>

        <div class="col-md-6 mb-4">
          <div class="card h-100">
            <div class="card-body">
              <h5 class="card-title fw-bold">区块链溯源系统如何保证数据真实性？</h5>
              <p class="card-text">我们在产品生产各环节使用物联网设备自动采集数据，结合人工审核，确保上链数据真实可靠。同时，区块链的分布式特性使得数据一旦上链就无法被篡改。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import MainLayout from '@/components/Layout/MainLayout.vue'

export default {
  name: 'BlockchainTrace',
  components: {
    MainLayout
  },
  data() {
    return {
      traceCode: ''
    }
  },
  methods: {
    searchTrace() {
      if (!this.traceCode.trim()) {
        alert('请输入溯源码')
        return
      }

      // TODO: 实现溯源查询功能
      console.log('查询溯源码:', this.traceCode)
      alert('溯源查询功能正在开发中，请稍后再试')
    },

    scanQRCode() {
      // TODO: 实现二维码扫描功能
      alert('二维码扫描功能正在开发中，请稍后再试')
    },

    viewCase(type) {
      // TODO: 查看具体溯源案例
      console.log('查看案例:', type)
      alert(`${type === 'egg' ? '鸡蛋' : '腊肠'}溯源案例详情页面正在开发中`)
    }
  }
}
</script>

<style scoped>
/* 溯源图标样式 */
.trace-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, var(--primary-color), #45a049);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
}

.trace-hash {
  font-size: 12px;
  color: #666;
  background: #f8f9fa;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
}

/* 卡片悬停效果 */
.card:hover {
  transform: translateY(-5px);
  transition: transform 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

/* 视频样式 */
/* .navbar-video {
  border-radius: 10px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
} */

/* 输入框和按钮样式 */
.input-group .form-control {
  border-radius: 25px 0 0 25px;
  border: 2px solid #e9ecef;
  padding: 12px 20px;
}

.input-group .btn {
  border-radius: 0 25px 25px 0;
  padding: 12px 30px;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .trace-icon {
    width: 40px;
    height: 40px;
    font-size: 16px;
  }

  .navbar-video {
    height: 300px !important;
    width: 100% !important;
  }

  .col-md-5.text-end {
    text-align: left !important;
  }

  .col-md-5.ps-5 {
    padding-left: 15px !important;
  }
}
</style>