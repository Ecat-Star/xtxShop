import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // 路由懒加载
    { path: '/login', component: () => import('@/views/Login/LoginIndex.vue') },
    {
      path: '/',
      component: () => import('@/views/Layout/LayoutIndex.vue'),
      redirect: '/home', // 新增重定向
      children: [
        { path: 'home', component: () => import('@/views/Home/HomeIndex.vue') },
        { path: 'category/:id', component: () => import('@/views/Category/CategoryIndex.vue') },
        {
          path: 'category/subcategory/:id',
          component: () => import('@/views/SubCategory/SubCategoryIndex.vue'),
        },
        { path: 'detail/:id', component: () => import('@/views/Detail/DetailIndex.vue') },
        { path: 'cart', component: () => import('@/views/Cart/index.vue') },
        { path: 'checkout', component: () => import('@/views/Checkout/index.vue') },
        { path: 'pay', component: () => import('@/views/Pay/index.vue') },
      ],
    },
  ],
  // 定制路由滚动行为
  scrollBehavior() {
    return {
      top: 0,
    }
  },
})

export default router
