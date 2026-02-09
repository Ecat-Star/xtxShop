import httpInstance from '@/utils/http'
// 获取一级导航数据
export const CateGoryService = () => httpInstance.get('/home/category/head')
