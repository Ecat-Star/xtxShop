<script setup>
import { HomeBannerService } from '@/apis/Home'
import { ref, onMounted } from 'vue'
const homeBannerList = ref([])
const getHomeBannerList = async () => {
  const res = await HomeBannerService()
  console.log(res)
  homeBannerList.value = res.result
}

onMounted(() => getHomeBannerList())
</script>

<template>
  <div class="home-banner">
    <el-carousel height="500px">
      <el-carousel-item v-for="item in homeBannerList" :key="item">
        <img :src="item.imgUrl" alt="" />
      </el-carousel-item>
    </el-carousel>
  </div>
</template>

<style scoped lang="scss">
.home-banner {
  width: 1240px;
  height: 500px;
  position: absolute;
  left: 0;
  top: 0;
  z-index: 98;

  img {
    width: 100%;
    height: 500px;
  }
}
</style>
