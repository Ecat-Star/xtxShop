import httpInstance from '@/utils/http'

// 获取二级分类导航数据
export const CategoryService = (id) =>
  httpInstance.get('/category', {
    params: {
      id,
    },
  })
// 获取二级分类子页导航数据
export const CategoryFilterService = (id) => {
  return httpInstance({
    url: '/category/sub/filter',
    params: {
      id,
    },
  })
}
/**
 * @description: 获取导航数据
 * @data {
     categoryId: 1005000 ,
     page: 1,
     pageSize: 20,
     sortField: 'publishTime' | 'orderNum' | 'evaluateNum'
   }
 * @return {*}
 */
export const SubCategoryService = (data) => {
  return httpInstance({
    url: '/category/goods/temporary',
    method: 'POST',
    data,
  })
}
