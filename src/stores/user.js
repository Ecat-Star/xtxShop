import { defineStore } from 'pinia'
import { ref } from 'vue'
import { LoginService } from '@/apis/Login'
export const useUserStore = defineStore(
  'user',
  () => {
    const userInfo = ref({})
    const getUserInfo = async ({ account, password }) => {
      const res = await LoginService({ account, password })
      userInfo.value = res.result
    }
    return {
      userInfo,
      getUserInfo,
    }
  },
  {
    persist: true,
  },
)
