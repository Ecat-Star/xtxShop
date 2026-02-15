// 封装购物车模块
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useUserStore } from './user'
import { getCartListService, addCartService } from '@/apis/Cart'

export const useCartStore = defineStore(
  'cart',
  () => {
    const userStore = useUserStore()
    const isLogin = computed(() => userStore.userInfo.token)
    // 购物车数据
    const cartList = ref([])
    // 添加购物车
    const addCart = async (goods) => {
      const { skuId, count } = goods
      if (isLogin.value) {
        // 已登录走接口逻辑
        await addCartService({ skuId, count })
        const res = await getCartListService()
        cartList.value = res.result
      } else {
        // 未登录走本地逻辑
        const item = cartList.value.find((item) => item.skuId === goods.skuId)
        if (item) {
          item.count++
        } else {
          cartList.value.push(goods)
        }
      }
    }

    // 删除购物车
    const delCart = (skuId) => {
      // 1.保留除了匹配项的数
      cartList.value = cartList.value.filter((item) => item.skuId != skuId)
    }
    // 单选功能
    const singelCheck = (i, selected) => {
      const item = cartList.value.find((item) => item.skuId === i.skuId)
      item.selected = selected
    }
    // 全选功能
    // 1.单选决定全选
    const isAll = computed(() => cartList.value.every((item) => item.selected === true))
    // 2.全选决定单选
    const allCheck = (selected) => {
      cartList.value.forEach((item) => (item.selected = selected))
    }
    // 计算属性
    // allcount
    // allPrice
    const allCount = computed(() => cartList.value.reduce((sum, item) => item.count + sum, 0))
    const allPrice = computed(() =>
      cartList.value.reduce((sum, item) => item.count * item.price + sum, 0),
    )
    const selectedCount = computed(() =>
      cartList.value.filter((item) => item.selected).reduce((sum, item) => item.count + sum, 0),
    )
    const selectedPrice = computed(() =>
      cartList.value
        .filter((item) => item.selected)
        .reduce((sum, item) => item.count * item.price + sum, 0),
    )
    return {
      cartList,
      isLogin,
      addCart,
      delCart,
      singelCheck,
      allCheck,
      allCount,
      allPrice,
      isAll,
      selectedCount,
      selectedPrice,
    }
  },
  {
    persist: true,
  },
)
