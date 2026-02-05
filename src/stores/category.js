import { ref } from 'vue'
import { defineStore } from 'pinia'
import { CateGoryService } from '@/apis/Layout'

export const useCategoryStore = defineStore('category', () => {
  const categoryList = ref([])
  const getCategoryList = async () => {
    const res = await CateGoryService()
    categoryList.value = res.result
  }
  return {
    categoryList,
    getCategoryList,
  }
})
