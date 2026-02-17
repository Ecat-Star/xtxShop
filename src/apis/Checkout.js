import httpInstance from '@/utils/http'
// 获取订单结算页
export const CheckoutPageService = () => httpInstance.get('/member/order/pre')
