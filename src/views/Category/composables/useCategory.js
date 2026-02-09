import { CategoryService } from '@/apis/Category'
import { ref, onMounted } from 'vue'
import { useRoute, onBeforeRouteUpdate } from 'vue-router'
// router（路由实例）：负责「跳转 / 控制」
// route（路由信息）：负责「读取 / 获取」
export const useCategory = () => {
  // 实例化路由对象
  const route = useRoute()
  // 获取二级分类页数据
  const categoryData = ref({})
  //id给一个默认的id
  const getCategoryData = async (id = route.params.id) => {
    const res = await CategoryService(id)
    categoryData.value = res.result
  }
  onMounted(() => getCategoryData())

  // 路由参数变化可以把接口重新发送，精细化控制
  onBeforeRouteUpdate((to) => {
    // to可以拿到改变的路由参数对象
    getCategoryData(to.params.id)
  })
  return {
    categoryData,
  }
}
