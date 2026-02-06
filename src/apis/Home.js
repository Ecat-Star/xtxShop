import httpInstance from '@/utils/http'
// 获取轮播图数据
export const HomeBannerService = () => httpInstance.get('/home/banner')
// 获取新鲜好物数据
export const HomeNewSerivce = () => httpInstance.get('/home/new')
// 获取人气推荐数据
export const HomeHotService = () => httpInstance.get('/home/hot')
// 获取产品详情数据
export const HomeGoodsService = () => httpInstance.get('/home/goods')
