import httpInstance from '@/utils/http'

// 加入购物车
export const addCartService = ({ skuId, count }) => {
  return httpInstance.post('/member/cart', {
    skuId,
    count,
  })
}
// 获取购物车列表
export const getCartListService = () => {
  return httpInstance.get('/member/cart')
}
