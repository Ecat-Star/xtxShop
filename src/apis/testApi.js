import httpInstance from '@/utils/htpp'

export const testService = () => {
  httpInstance.get('home/category/head')
}
