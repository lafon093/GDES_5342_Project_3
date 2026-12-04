import {createRouter, createWebHistory} from 'vue-router'

import HUMISHomepage from "@/views/HUMISHomepage.vue";
import AboutUs from "@/views/AboutUs.vue";
import ContactUs from "@/views/ContactUs.vue";
import FacultyAndStaffLandingPage from "@/views/Faculty-And-Staff/FacultyAndStaffLandingPage.vue";
import FacultyListing from "@/views/Faculty-And-Staff/FacultyListing.vue";
import StaffListing from "@/views/Faculty-And-Staff/StaffListing.vue";
import NewFaculty from "@/views/Faculty-And-Staff/NewFaculty.vue";
import FacultyDetails from "@/views/Faculty-And-Staff/FacultyDetails.vue";
import UndergraduateStudentLandingPage from "@/views/Undergraduate-Students/UndergraduateStudentLandingPage.vue";
import Advising from "@/views/Undergraduate-Students/Advising.vue";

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
                    path:'new-faculty',
                    name: 'new-faculty',
                    component: NewFaculty,
                },

                {
                    path: 'faculty-listing',
                    name: 'faculty-listing',
                    component: FacultyListing,
                },

                {
                    path: 'staff-listing',
                    name: 'staff-listing',
                    component: StaffListing,
                },

                {
                    path: 'faculty-details/:facultyId',
                    name: 'faculty-details',
                    component: FacultyDetails,
                }
            ],
            meta: {
                prettyName: 'Faculty and Staff',
                hideMe: false,
            }
        },
        {
            path: '/undergraduate-students',
            name: 'undergraduate-students',
            component: UndergraduateStudentLandingPage,

            children:[
                {
                    path: 'advising',
                    name: 'advising',
                    component: Advising,
                },
            ],
            meta:{
                prettyName: 'Undergraduate Students',
                hideMe: false,
            },
        },



    ],
})

export default router
