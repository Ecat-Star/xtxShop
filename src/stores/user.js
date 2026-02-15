import { defineStore } from 'pinia'
import { ref } from 'vue'
import { LoginService } from '@/apis/Login'
export const useUserStore = defineStore(
  'user',
  () => {
    // 获取用户登录信息
    const userInfo = ref({})
    const getUserInfo = async ({ account, password }) => {
      const res = await LoginService({ account, password })
      userInfo.value = res.result
    }
    // 清除用户登录信息
    const clearUserInfo = () => {
      userInfo.value = {}
    }
    return {
      userInfo,
      getUserInfo,
      clearUserInfo,
    }
  },
  {
    persist: true,
  },
)
