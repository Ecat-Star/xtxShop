// 封装购物车模块
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCartStore = defineStore(
  'cart',
  () => {
    // 购物车数据
    const cartList = ref([])
    // 添加购物车
    const addCart = (goods) => {
      const item = cartList.value.find((item) => item.skuId === goods.skuId)
      if (item) {
        item.count++
      } else {
        cartList.value.push(goods)
      }
    }
    return {
      cartList,
      addCart,
    }
  },
  {
    persist: true,
  },
)
