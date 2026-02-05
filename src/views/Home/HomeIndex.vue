<script setup>
import HomeBanner from './compotents/HomeBanner.vue'
import HomeCategory from './compotents/HomeCategory.vue'
import HomeHot from './compotents/HomeHot.vue'
import HomeNew from './compotents/HomeNew.vue'
import HomeProduct from './compotents/HomeProduct.vue'
import HomePanel from './compotents/HomePanel.vue'
</script>
<template>
  <div class="container">
    <HomeCategory></HomeCategory>
    <HomeBanner></HomeBanner>
  </div>
  <HomeHot></HomeHot>
  <HomeNew></HomeNew>
  <HomeProduct></HomeProduct>
  <HomePanel title="热门好物" sub-title="12345">
    <div>我是热门好物的插槽内容</div>
  </HomePanel>
  <HomePanel title="新鲜好物" sub-title="去微软体验">
    <div>我是新鲜好物的插槽内容</div>
  </HomePanel>
</template>
