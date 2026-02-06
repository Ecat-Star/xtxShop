<script setup>
import HomeBanner from './compotents/HomeBanner.vue'
import HomeCategory from './compotents/HomeCategory.vue'
import HomeHot from './compotents/HomeHot.vue'
import HomeNew from './compotents/HomeNew.vue'
import HomeProduct from './compotents/HomeProduct.vue'
</script>
<template>
  <div class="container">
    <HomeCategory></HomeCategory>
    <HomeBanner></HomeBanner>
  </div>
  <HomeNew></HomeNew>
  <HomeHot></HomeHot>
  <HomeProduct></HomeProduct>
</template>
