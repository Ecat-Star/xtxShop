import httpInstance from '@/utils/http'

export const CateGoryService = () => {
  return httpInstance.get('/home/category/head')
}
