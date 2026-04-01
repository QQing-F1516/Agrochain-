<template>
  <div class="review-form-overlay" v-if="isVisible" @click="handleOverlayClick">
    <div class="review-form-modal" @click.stop>
      <div class="modal-header">
        <h4 class="modal-title">
          <i class="ri-edit-line me-2"></i>
          写评价
        </h4>
        <button class="close-btn" @click="closeModal">
          <i class="ri-close-line"></i>
        </button>
      </div>

      <div class="modal-body">
        <!-- 商品信息显示 -->
        <div class="product-info" v-if="product">
          <img :src="product.image" :alt="product.name" class="product-image">
          <div class="product-details">
            <h5 class="product-name">{{ product.name }}</h5>
            <p class="product-price">¥{{ product.price?.toFixed(2) }}</p>
          </div>
        </div>

        <!-- 评分选择 -->
        <div class="rating-section">
          <label class="form-label">您的评分 <span class="required">*</span></label>
          <div class="rating-stars">
            <i 
              v-for="star in 5" 
              :key="star"
              :class="[
                'star-icon',
                star <= selectedRating ? 'ri-star-fill selected' : 'ri-star-line'
              ]"
              @click="selectRating(star)"
              @mouseover="hoverRating = star"
              @mouseleave="hoverRating = 0"
            ></i>
          </div>
          <div class="rating-text">
            {{ getRatingText(selectedRating) }}
          </div>
        </div>

        <!-- 评价内容 -->
        <div class="comment-section">
          <label class="form-label">评价内容 <span class="required">*</span></label>
          <textarea 
            v-model="comment"
            class="form-control comment-textarea"
            placeholder="请分享您的使用体验，帮助其他买家了解商品..."
            rows="4"
            maxlength="500"
            @input="updateCharCount"
          ></textarea>
          <div class="char-count">
            {{ comment.length }}/500
          </div>
        </div>

        <!-- 选项设置 -->
        <div class="options-section">
          <div class="form-check">
            <input 
              type="checkbox" 
              id="anonymous" 
              v-model="isAnonymous"
              class="form-check-input"
            >
            <label for="anonymous" class="form-check-label">
              匿名评价
            </label>
          </div>
        </div>

        <!-- 错误提示 -->
        <div v-if="errorMessage" class="error-message">
          <i class="ri-error-warning-line me-2"></i>
          {{ errorMessage }}
        </div>
      </div>

      <div class="modal-footer">
        <button 
          type="button" 
          class="btn btn-secondary" 
          @click="closeModal"
          :disabled="isSubmitting"
        >
          取消
        </button>
        <button 
          type="button" 
          class="btn btn-primary" 
          @click="submitReview"
          :disabled="!isFormValid || isSubmitting"
        >
          <span v-if="isSubmitting">
            <i class="ri-loader-4-line spinner me-2"></i>
            提交中...
          </span>
          <span v-else>
            <i class="ri-send-plane-line me-2"></i>
            发布评价
          </span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch } from 'vue'
import axios from 'axios'

export default {
  name: 'ReviewForm',
  props: {
    isVisible: {
      type: Boolean,
      default: false
    },
    product: {
      type: Object,
      required: true
    },
    orderId: {
      type: String,
      default: null
    }
  },
  emits: ['close', 'success'],
  setup(props, { emit }) {
    // 表单数据
    const selectedRating = ref(5)
    const hoverRating = ref(0)
    const comment = ref('')
    const isAnonymous = ref(false)
    const isSubmitting = ref(false)
    const errorMessage = ref('')

    // 评分文本映射
    const ratingTexts = {
      1: '非常不满意',
      2: '不满意', 
      3: '一般',
      4: '满意',
      5: '非常满意'
    }

    // 计算属性
    const isFormValid = computed(() => {
      return selectedRating.value > 0 && 
             comment.value.trim().length >= 5 && 
             comment.value.trim().length <= 500
    })

    // 方法
    const selectRating = (rating) => {
      selectedRating.value = rating
      errorMessage.value = ''
    }

    const getRatingText = (rating) => {
      return ratingTexts[rating] || ''
    }

    const updateCharCount = () => {
      if (comment.value.length > 500) {
        comment.value = comment.value.substring(0, 500)
      }
    }

    const closeModal = () => {
      resetForm()
      emit('close')
    }

    const handleOverlayClick = () => {
      if (!isSubmitting.value) {
        closeModal()
      }
    }

    const resetForm = () => {
      selectedRating.value = 5
      hoverRating.value = 0
      comment.value = ''
      isAnonymous.value = false
      isSubmitting.value = false
      errorMessage.value = ''
    }

    const submitReview = async () => {
      if (!isFormValid.value) {
        errorMessage.value = '请完善评价内容'
        return
      }

      try {
        isSubmitting.value = true
        errorMessage.value = ''

        // 准备提交数据
        const reviewData = {
          productId: props.product.id,
          orderId: props.orderId,
          rating: selectedRating.value,
          comment: comment.value.trim(),
          isAnonymous: isAnonymous.value
        }

        console.log('🚀 提交评价数据:', reviewData)

        // 获取用户token
        const userToken = localStorage.getItem('userToken');
        console.log('🔑 获取到的token:', userToken ? '存在' : '不存在');
        
        if (!userToken) {
          alert('请先登录后再评价');
          return;
        }

        // 调用API (使用真实登录token)
        console.log('📡 发送评价请求...');
        const response = await axios.post('http://localhost:3001/api/reviews', reviewData, {
          headers: {
            'Authorization': `Bearer ${userToken}`,
            'Content-Type': 'application/json'
          }
        })

        if (response.data.success) {
          console.log('✅ 评价提交成功')
          emit('success', response.data.data.review)
          closeModal()
        } else {
          throw new Error(response.data.message || '提交失败')
        }

      } catch (error) {
        console.error('❌ 提交评价失败:', error)
        
        if (error.response?.status === 401) {
          errorMessage.value = '请先登录'
        } else if (error.response?.status === 409) {
          errorMessage.value = '您已经评价过此商品了'
        } else {
          errorMessage.value = error.response?.data?.message || '提交失败，请重试'
        }
      } finally {
        isSubmitting.value = false
      }
    }

    // 监听弹框显示状态，重置表单
    watch(() => props.isVisible, (newVal) => {
      if (newVal) {
        resetForm()
      }
    })

    return {
      selectedRating,
      hoverRating,
      comment,
      isAnonymous,
      isSubmitting,
      errorMessage,
      isFormValid,
      selectRating,
      getRatingText,
      updateCharCount,
      closeModal,
      handleOverlayClick,
      submitReview
    }
  }
}
</script>

<style scoped>
.review-form-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1050;
  backdrop-filter: blur(5px);
}

.review-form-modal {
  background: white;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  transform: scale(1);
  transition: all 0.3s ease;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #e9ecef;
}

.modal-title {
  margin: 0;
  color: #2c3e50;
  font-weight: 600;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #6c757d;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 50%;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: #f8f9fa;
  color: #495057;
}

.modal-body {
  padding: 1.5rem;
}

.product-info {
  display: flex;
  align-items: center;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 12px;
  margin-bottom: 1.5rem;
}

.product-image {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
  margin-right: 1rem;
}

.product-details {
  flex: 1;
}

.product-name {
  margin: 0 0 0.5rem 0;
  font-size: 1.1rem;
  font-weight: 600;
  color: #2c3e50;
}

.product-price {
  margin: 0;
  color: #e74c3c;
  font-weight: 600;
}

.rating-section {
  margin-bottom: 1.5rem;
}

.form-label {
  display: block;
  margin-bottom: 0.8rem;
  font-weight: 600;
  color: #2c3e50;
}

.required {
  color: #e74c3c;
}

.rating-stars {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.star-icon {
  font-size: 2rem;
  color: #ddd;
  cursor: pointer;
  transition: all 0.2s ease;
}

.star-icon:hover,
.star-icon.selected {
  color: #ffc107;
  transform: scale(1.1);
}

.rating-text {
  color: #6c757d;
  font-size: 0.9rem;
  font-weight: 500;
}

.comment-section {
  margin-bottom: 1.5rem;
}

.comment-textarea {
  width: 100%;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  padding: 0.75rem;
  font-size: 1rem;
  line-height: 1.5;
  resize: vertical;
  transition: border-color 0.2s ease;
}

.comment-textarea:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}

.char-count {
  text-align: right;
  color: #6c757d;
  font-size: 0.85rem;
  margin-top: 0.5rem;
}

.options-section {
  margin-bottom: 1.5rem;
}

.form-check {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.form-check-input {
  width: 1.2rem;
  height: 1.2rem;
}

.form-check-label {
  color: #495057;
  font-weight: 500;
  margin: 0;
}

.error-message {
  background: #f8d7da;
  color: #721c24;
  padding: 0.75rem;
  border-radius: 8px;
  border: 1px solid #f5c6cb;
  margin-bottom: 1rem;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  padding: 1.5rem;
  border-top: 1px solid #e9ecef;
}

.btn {
  padding: 0.6rem 1.5rem;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.2s ease;
  border: none;
  cursor: pointer;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-secondary:hover:not(:disabled) {
  background: #5a6268;
}

.btn-primary {
  background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
  color: white;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* 响应式设计 */
@media (max-width: 576px) {
  .review-form-modal {
    width: 95%;
    margin: 1rem;
  }

  .modal-header,
  .modal-body,
  .modal-footer {
    padding: 1rem;
  }

  .product-info {
    flex-direction: column;
    text-align: center;
  }

  .product-image {
    margin-right: 0;
    margin-bottom: 0.5rem;
  }
}
</style> 