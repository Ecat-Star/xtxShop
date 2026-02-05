import httpInstance from '@/utils/http'
// 获取轮播图数据
export const HomeBannerService = () => httpInstance.get('/home/banner')
