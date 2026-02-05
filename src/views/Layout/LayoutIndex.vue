<script setup>
import LayoutNav from '@/views/Layout/comments/LayoutNav.vue'
import LayoutHeader from '@/views/Layout/comments/LayoutHeader.vue'
import LayoutFooter from '@/views/Layout/comments/LayoutFooter.vue'
import LayoutFixed from './comments/LayoutFixed.vue'
</script>
<template>
  <div>
    <LayoutNav></LayoutNav>
    <LayoutFixed></LayoutFixed>
    <LayoutHeader></LayoutHeader>
    我是首页
    <router-view></router-view>
    <LayoutFooter></LayoutFooter>
  </div>
</template>
