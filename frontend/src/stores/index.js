import { createPinia } from 'pinia'

const pinia = createPinia()

export default pinia

// 导出所有stores
export { useCartStore } from './cart'
export { useProductsStore } from './products'