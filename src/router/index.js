import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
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
      ],
    },
  ],
})

export default router
