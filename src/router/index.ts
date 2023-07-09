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
      path: '/login',
      alias: ['/login/callback'],
      name: 'LoginCallback',
      component: () => import('@/views/LoginCallback.vue')
    },
    {
      path: '/test',
      alias: ['/test/'],
      name: 'Test',
      component: () => import('@/views/Test.vue')
    },
    {
      path: '/:catchAll(.*)',
      name: 'PageNotFound',
      component: () => import('@/views/PageNotFound.vue')
    }
  ]
})

export default router
