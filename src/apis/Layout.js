import httpInstance from '@/utils/http'

export const CateGoryService = () => httpInstance.get('/home/category/head')
