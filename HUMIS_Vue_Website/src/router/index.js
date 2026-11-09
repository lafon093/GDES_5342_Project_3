import { createRouter, createWebHistory } from 'vue-router'

import HUMISHomepage from "@/views/HUMISHomepage.vue";
import AboutUs from "@/views/AboutUs.vue";
import ContactUs from "@/views/ContactUs.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HUMISHomepage,
    },
    {
      path: '/about-us',
      name: 'about',
      component: AboutUs,
      meta:{
        prettyName: 'About Us',
      }
    },
    {
      path: '/contact-us',
      name: 'contact-us',
      component: ContactUs,
      meta:{
        prettyName: 'Contact Us',
      }
    }
  ],
})

export default router
