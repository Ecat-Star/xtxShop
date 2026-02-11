import httpInstance from '@/utils/http'
// 获取商品详情信息
export const DetailService = (id) => {
  return httpInstance.get('/goods', {
    params: {
      id,
    },
  })
}
// 获取热榜列表
export const HotRankService = ({ id, type, limit = 3 }) => {
  return httpInstance.get('/goods/hot', {
    params: {
      id,
      type,
      limit,
    },
  })
}
