import {createRouter, createWebHistory} from 'vue-router'

import HUMISHomepage from "@/views/HUMISHomepage.vue";
import AboutUs from "@/views/AboutUs.vue";
import ContactUs from "@/views/ContactUs.vue";
import FacultyAndStaffLandingPage from "@/views/Faculty-And-Staff/FacultyAndStaffLandingPage.vue";
import FacultyListing from "@/views/Faculty-And-Staff/FacultyListing.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HUMISHomepage,
            meta: {
                hideMe: true,
            },
        },
        {
            path: '/about-us',
            name: 'about',
            component: AboutUs,
            meta: {
                prettyName: 'About Us',
                hideMe: false,
            }
        },
        {
            path: '/contact-us',
            name: 'contact-us',
            component: ContactUs,
            meta: {
                prettyName: 'Contact Us',
                hideMe: false,
            }
        },
        {
            path: '/faculty-and-staff',
            name: 'faculty-and-staff',
            component: FacultyAndStaffLandingPage,

            children: [
                {
                    path: 'faculty-listing',
                    name: 'faculty-listing',
                    component: FacultyListing,
                }
            ],
            meta: {
                prettyName: 'Faculty and Staff',
                hideMe: false,
            }
        }
    ],
})

export default router
