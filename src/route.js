import { createRouter, createWebHistory } from 'vue-router'

import HomePage from './views/HomePage.vue'
import AboutPage from './views/AboutPage.vue'
import FeaturePage from './views/FeaturePage.vue'
import How_It_Works from './views/How_It_Works.vue'
import ProjectsPage from './views/ProjectsPage.vue'
import ContactPage from './views/ContactPage.vue'

const routes = [
    {
        path: '/',
        component: HomePage
    },
    {
        path: '/about',
        component: AboutPage
    },
    {
        path: '/features',
        component: FeaturePage
    },
    {
        path: '/how-it-works',
        component: How_It_Works
    },
    {
        path: '/projects',
        component: ProjectsPage
    },
    {
        path: '/contact',
        component: ContactPage
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router