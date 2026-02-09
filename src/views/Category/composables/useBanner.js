import { ref, onMounted } from 'vue'
import { HomeBannerService } from '@/apis/Home'

export const useBanner = () => {
  // 获取轮播图数据
  const homeBannerList = ref([])
  const getHomeBannerList = async (data) => {
    const res = await HomeBannerService(data)
    homeBannerList.value = res.result
  }

  onMounted(() => getHomeBannerList({ distributionSite: '2' }))
  return {
    homeBannerList,
  }
}
