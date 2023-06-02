import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      alias: ['/home/', '/home'],
      name: 'Home',
      component: () => import('@/views/Home.vue')
    },
    {
      path: '/login',
      alias: ['/login/'],
      name: 'Login',
      component: () => import('@/views/Login.vue')
    },
    {
      path: '/:catchAll(.*)',
      name: 'PageNotFound',
      component: () => import('@/views/PageNotFound.vue')
    }
  ]
})

export default router
