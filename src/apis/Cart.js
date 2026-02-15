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
// 删除购物车数据
// export const delCartListService = (ids) => {
//   return httpInstance({
//     url: '/member/cart',
//     method: 'DELETE',
//     data: {
//       ids,
//     },
//   })
// }
export const delCartListService = (ids) => {
  return httpInstance.delete('/member/cart', {
    data: { ids },
  })
}
// 合并购物车数据
export const sumCartService = (data) => {
  return httpInstance.post('/member/cart/merge', data)
}
