import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import Expenses from './views/Expenses.vue'
import Analysis from './views/Analysis.vue'
import Goals from './views/Goals.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/expenses',
    name: 'Expenses',
    component: Expenses
  },
  {
    path: '/analysis',
    name: 'Analysis',
    component: Analysis
  },
  {
    path: '/goals',
    name: 'Goals',
    component: Goals
  },
  // Catch-all para rotas inválidas
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL || '/'),
  routes,
  linkActiveClass: 'is-active',
  linkExactActiveClass: 'is-active'
})

router.beforeEach((to, from, next) => {
  console.log('beforeEach: from', from.path, 'to', to.path)
  console.log('  - stack trace:', new Error().stack.split('\n').slice(1, 4).join('\n'))
  next()
})

router.afterEach((to, from) => {
  console.log('afterEach: navigation to', to.path, '- route name:', to.name)
})

export default router