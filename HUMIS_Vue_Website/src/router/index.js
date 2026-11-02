import { createRouter, createWebHistory } from 'vue-router'

import HUMISHomepage from "@/views/HUMISHomepage.vue";
import AboutUs from "@/views/AboutUs.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HUMISHomepage,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutUs,
    }
  ],
})

export default router
