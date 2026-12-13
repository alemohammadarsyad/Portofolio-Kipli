import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../modules/home/view/home.vue'
import WorksView from '../modules/works/view/works.vue'
import AboutView from '../modules/about/view/about.vue'
import ContactView from '../modules/contact/view/contact.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/works',
      name: 'works',
      component: WorksView,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactView,
    },
  ],
})

export default router
