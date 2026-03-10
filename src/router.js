import { createRouter, createWebHistory } from 'vue-router'
import Plantel from './views/Plantel.vue'
import Fixture from './views/Fixture.vue'
import Admin from './views/Admin.vue'

const routes = [
  { path: '/', redirect: '/plantel' },
  { path: '/plantel', component: Plantel },
  { path: '/fixture', component: Fixture },
  { path: '/admin', component: Admin }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router