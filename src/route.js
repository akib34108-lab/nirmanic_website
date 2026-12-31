import { createRouter, createWebHistory } from 'vue-router'

import HomePage from './views/HomePage.vue'
import AboutPage from './views/AboutPage.vue'
import How_It_Works from './views/How_It_Works.vue'
import ProjectsPage from './views/ProjectsPage.vue'
import ProjectDetailsPage from './views/ProjectDetailsPage.vue'
import CareersPage from './views/CareersPage.vue'
import JobDetailsPage from './views/JobDetailsPage.vue'
import ContactPage from './views/ContactPage.vue'
import OurServices from './views/OurServices.vue'
import RegPage from './views/RegPage.vue'
import LoginPage from './views/LoginPage.vue'
import ForgotPassword from './views/ForgotPassword.vue'
import ShareHolder from './views/ShareHolder.vue'
import InstallmentsPage from './views/InstallmentsPage.vue'
import ShareHolderDetails from './views/ShareHolderDetails.vue'
import ShareholderSectionPage from './views/ShareholderSectionPage.vue'
import api from './api'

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
        path: '/how-it-works',
        component: How_It_Works
    },
    {
        path: '/projects',
        component: ProjectsPage
    },
    {
        path: '/projects/:id',
        name: 'project-details',
        component: ProjectDetailsPage
    },
    {
        path: '/properties/:id',
        redirect: '/projects'
    },
    {
        path: '/properties',
        redirect: '/projects'
    },
    {
        path: '/floor-plans',
        redirect: '/projects'
    },
    {
        path: '/careers',
        name: 'careers',
        component: CareersPage
    },
    {
        path: '/careers/jobs/:id',
        name: 'job-details',
        component: JobDetailsPage
    },
    {
        path: '/contact',
        component: ContactPage
    },
    {
        path: '/our-services',
        component: OurServices
    },
    {
        path: '/register',
        component: RegPage
    },
    {
        path: '/login',
        component: LoginPage,
        meta: { guestOnly: true }
    },
    {
        path: '/forgot-password',
        component: ForgotPassword
    },
    {
        path: '/shareholder',
        component: ShareHolder
    },
    {
        path: '/shareholder/payment-history',
        name: 'shareholder-payment-history',
        component: ShareholderSectionPage,
        meta: { requiresAuth: true, shareholderSection: 'payment-history' }
    },
    {
        path: '/shareholder/project-progress',
        name: 'shareholder-project-progress',
        component: ShareholderSectionPage,
        meta: { requiresAuth: true, shareholderSection: 'project-progress' }
    },
    {
        path: '/shareholder/agreements-documents',
        name: 'shareholder-agreements-documents',
        component: ShareholderSectionPage,
        meta: { requiresAuth: true, shareholderSection: 'agreements-documents' }
    },
    {
        path: '/shareholder/flat-allocation',
        name: 'shareholder-flat-allocation',
        component: ShareholderSectionPage,
        meta: { requiresAuth: true, shareholderSection: 'flat-allocation' }
    },
    {
        path: '/shareholder/important-notices',
        name: 'shareholder-important-notices',
        component: ShareholderSectionPage,
        meta: { requiresAuth: true, shareholderSection: 'important-notices' }
    },
    {
        path: '/installments',
        component: InstallmentsPage,
        meta: { requiresAuth: true }
    },
    {
        path: '/shareholder/installments',
        name: 'shareholder-installments',
        component: InstallmentsPage,
        meta: { requiresAuth: true }
    },
    {
        path: '/shareholder-details',
        component: ShareHolderDetails,
        meta: { requiresAuth: true }
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

function getAuthToken() {
    return localStorage.getItem('auth_token')
        || sessionStorage.getItem('auth_token')
}

function clearAuthSession() {
    localStorage.removeItem('auth_token')
    sessionStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
    sessionStorage.removeItem('auth_user')
    window.dispatchEvent(new Event('auth-changed'))
}

function safeRedirect(destination) {
    return typeof destination === 'string'
        && destination.startsWith('/')
        && !destination.startsWith('//')
        ? destination
        : '/'
}

router.beforeEach(async to => {
    const token = getAuthToken()

    if (to.meta.requiresAuth && !token) {
        return {
            path: '/login',
            query: { redirect: to.fullPath }
        }
    }

    if (to.meta.guestOnly && token) {
        try {
            await api.get('/user')
            return safeRedirect(to.query.redirect)
        } catch (error) {
            if (error.response?.status === 401) {
                clearAuthSession()
                return true
            }

            if (!error.response) {
                return true
            }

            throw error
        }
    }

    return true
})

export default router