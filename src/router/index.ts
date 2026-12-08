import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component: ()=> import ('../views/homePage.vue')
  },
  {
    path: '/homePage',
    name: 'homePage',
    component: () => import ('../views/homePage.vue')
  },
  {
    path : '/newsDetail/:newsId',
    name : 'newsDetail',
    component : () => import ('../views/NewsDetail.vue')
  },
  {
    path : '/login',
    name : 'login',
    component : () => import('../views/loginPage.vue')
  },
  {
    path : '/register',
    name : 'register',
    component : () => import('../views/registerPage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes 
})

export default router
