import { defineStore } from 'pinia'
import { ref } from 'vue'
import { LoginService } from '@/apis/Login'
import { sumCartService } from '@/apis/Cart'
import { useCartStore } from './cart'
export const useUserStore = defineStore(
  'user',
  () => {
    const cartStore = useCartStore()
    // 获取用户登录信息
    const userInfo = ref({})
    const getUserInfo = async ({ account, password }) => {
      const res = await LoginService({ account, password })
      userInfo.value = res.result
      // 合并购物车
      await sumCartService(
        cartStore.cartList.map((item) => {
          return {
            skuId: item.skuId,
            selected: item.selected,
            count: item.count,
          }
        }),
      )
      cartStore.updataNewList()
    }

    // 清除用户登录信息
    const clearUserInfo = () => {
      userInfo.value = {}
      cartStore.clearCart()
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
