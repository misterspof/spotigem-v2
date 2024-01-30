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
      path: '/art',
      alias: ['/artist/'],
      name: 'Artist',
      component: () => import('@/views/Artist.vue')
    },
    {
      path: '/track',
      alias: ['/track/'],
      name: 'Track',
      component: () => import('@/views/Track.vue')
    },
    {
      path: '/playlist',
      alias: ['/playlist/'],
      name: 'Playlist',
      component: () => import('@/views/Playlist.vue')
    },
    {
      path: '/album',
      alias: ['/album/'],
      name: 'Album',
      component: () => import('@/views/Album.vue')
    },
    {
      path: '/login',
      alias: ['/login/'],
      name: 'Login',
      component: () => import('@/views/Login.vue')
    },
    {
      path: '/login/callback',
      alias: ['/login/callback/'],
      name: 'LoginCallback',
      component: () => import('@/views/LoginCallback.vue')
    },
    {
      path: '/test',
      alias: ['/test'],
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
