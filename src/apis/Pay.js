import httpInstance from '@/utils/http'
// 订单详情接口
export const payService = (id) => {
  return httpInstance.get(`/member/order/${id}`)
}
