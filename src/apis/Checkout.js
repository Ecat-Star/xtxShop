import httpInstance from '@/utils/http'
// 获取订单结算页
export const CheckoutPageService = () => httpInstance.get('/member/order/pre')
// 创建订单
export const orderService = (data) => {
  return httpInstance.post('/member/order', data)
}
