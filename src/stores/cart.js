// 封装购物车模块
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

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
    // 删除购物车
    const delCart = (skuId) => {
      // 保留除了匹配项的数
      cartList.value = cartList.value.filter((item) => item.skuId != skuId)
    }
    // 单选回调
    const singelCheck = (i, selected) => {
      const item = cartList.value.find((item) => item.skuId === i.skuId)
      item.selected = selected
    }
    // 计算属性
    // allcount
    // allPrice
    const allCount = computed(() => cartList.value.reduce((sum, item) => item.count + sum, 0))
    const allPrice = computed(() =>
      cartList.value.reduce((sum, item) => item.count * item.price + sum, 0),
    )
    return {
      cartList,
      addCart,
      delCart,
      singelCheck,
      allCount,
      allPrice,
    }
  },
  {
    persist: true,
  },
)
