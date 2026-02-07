import httpInstance from '@/utils/http'

// 获取分类导航数据
export const CategoryService = (id) =>
  httpInstance.get('/category', {
    params: {
      id,
    },
  })
