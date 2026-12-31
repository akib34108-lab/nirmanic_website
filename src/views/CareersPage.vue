<template>
    <div>
        <HeaderComponent />
        <NavComponent />

        <section class="ftco-section careers-page">
            <div class="container">
                <header class="careers-heading">
                    <span class="subheading">Join Our Team</span>
                    <h1>Careers at NIRMANIC</h1>
                    <p>Explore current vacancies or send us a general application.</p>
                </header>

                <div v-if="loading" class="career-state" role="status">Loading vacancies...</div>
                <div v-else-if="errorMessage" class="career-state error-state" role="alert">
                    <p>{{ errorMessage }}</p>
                    <button class="btn btn-primary" type="button" @click="loadJobs(currentPage)">Try Again</button>
                </div>
                <div v-else-if="jobs.length" class="job-list">
                    <article v-for="job in jobs" :key="job.id" class="job-card">
                        <div>
                            <span class="job-department">{{ job.department }}</span>
                            <h2>{{ job.job_title }}</h2>
                            <p>{{ job.job_location }} · {{ formatEmploymentType(job.employment_type) }}</p>
                            <small>{{ job.number_of_vacancies }} opening(s) · Apply by {{ formatDate(job.application_deadline) }}</small>
                        </div>
                        <router-link :to="{ name: 'job-details', params: { id: job.id } }" class="btn btn-outline-primary">
                            View Job &amp; Apply
                        </router-link>
                    </article>
                </div>
                <div v-else class="career-state">There are no current vacancies matching your search.</div>

                <nav v-if="!loading && lastPage > 1" class="career-pagination" aria-label="Career pages">
                    <button class="btn btn-outline-primary" :disabled="currentPage <= 1" @click="loadJobs(currentPage - 1)">Previous</button>
                    <span>Page {{ currentPage }} of {{ lastPage }}</span>
                    <button class="btn btn-outline-primary" :disabled="currentPage >= lastPage" @click="loadJobs(currentPage + 1)">Next</button>
                </nav>

                <div id="general-application" class="general-application">
                    <JobApplicationForm />
                </div>
            </div>
        </section>

        <FooterComponent />
    </div>
</template>

<script>
import {
    createPublicRequest,
    extractPublicCollection,
    fetchPublicResponse,
    getPublicErrorMessage,
    logPublicLoadingState
} from '@/utils/publicApi'
import FooterComponent from '@/components/FooterComponent.vue'
import HeaderComponent from '@/components/HeaderComponent.vue'
import JobApplicationForm from '@/components/JobApplicationForm.vue'
import NavComponent from '@/components/NavComponent.vue'

export default {
    name: 'CareersPage',
    components: { FooterComponent, HeaderComponent, JobApplicationForm, NavComponent },
    data() {
        return {
            jobs: [],
            departments: [],
            employmentTypes: [],
            search: '',
            departmentId: '',
            employmentType: '',
            loading: false,
            errorMessage: '',
            currentPage: 1,
            lastPage: 1,
            requestId: 0,
            activeRequest: null
        }
    },
    mounted() {
        this.loadJobs()
    },
    beforeUnmount() {
        this.requestId++
        this.activeRequest?.cancel()
        this.activeRequest = null
    },
    methods: {
        async loadJobs(page = 1) {
            this.activeRequest?.cancel()
            const requestId = ++this.requestId
            const request = createPublicRequest()
            const endpoint = '/public/jobs'
            this.activeRequest = request
            this.loading = true
            this.errorMessage = ''
            logPublicLoadingState(endpoint, 'started', requestId)

            try {
                const response = await fetchPublicResponse(endpoint, request, {
                    params: {
                        page,
                        search: this.search || undefined,
                        department_id: this.departmentId || undefined,
                        employment_type: this.employmentType || undefined
                    }
                })

                if (requestId !== this.requestId) return

                const { records, payload } = extractPublicCollection(
                    response,
                    job => job !== null
                        && typeof job === 'object'
                        && (typeof job.id === 'number' || typeof job.id === 'string')
                        && typeof job.job_title === 'string',
                    endpoint
                )
                this.jobs = records
                this.departments = Array.isArray(payload.filters?.departments)
                    ? payload.filters.departments
                    : []
                this.employmentTypes = Array.isArray(payload.filters?.employment_types)
                    ? payload.filters.employment_types
                    : []
                this.currentPage = Number.isInteger(payload.meta?.current_page)
                    ? payload.meta.current_page
                    : page
                this.lastPage = Number.isInteger(payload.meta?.last_page)
                    ? Math.max(payload.meta.last_page, 1)
                    : 1
            } catch (error) {
                if (requestId !== this.requestId || request.cancelled()) return
                this.errorMessage = getPublicErrorMessage(error, request, 'job vacancies')
            } finally {
                request.dispose()
                if (requestId === this.requestId) {
                    this.loading = false
                    this.activeRequest = null
                    logPublicLoadingState(endpoint, 'finished', requestId)
                }
            }
        },
        formatEmploymentType(type) {
            return String(type || '').replace(/-/g, ' ').replace(/\b\w/g, character => character.toUpperCase())
        },
        formatDate(value) {
            if (!value) return 'N/A'
            const date = new Date(`${value}T00:00:00`)
            return Number.isNaN(date.getTime()) ? 'N/A' : new Intl.DateTimeFormat('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            }).format(date)
        }
    }
}
</script>

<style scoped>
.careers-page {
    min-height: 65vh;
    background: #f7f8fa;
}

.careers-heading {
    margin-bottom: 26px;
    text-align: center;
}

.careers-heading h1 {
    margin: 8px 0;
    color: #222;
    font-weight: 700;
}

.careers-heading p {
    color: #777;
}

.career-filters {
    display: grid;
    grid-template-columns: minmax(0, 1fr) repeat(2, minmax(160px, 220px)) auto;
    gap: 10px;
    margin-bottom: 20px;
}

.job-list {
    display: grid;
    gap: 14px;
}

.job-card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 20px;
    border: 1px solid #e8ebef;
    border-radius: 8px;
    background: #fff;
}

.job-department {
    color: #7138e8;
    font-size: 12px;
    font-weight: 700;
}

.job-card h2 {
    margin: 5px 0;
    color: #222;
    font-size: 19px;
}

.job-card p {
    margin: 0 0 4px;
    color: #666;
}

.job-card small {
    color: #888;
}

.career-state {
    padding: 28px;
    border-radius: 8px;
    background: #fff;
    color: #666;
    text-align: center;
}

.error-state {
    color: #dc3545;
}

.career-pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 16px;
    margin: 20px 0;
}

.general-application {
    margin-top: 38px;
}

@media (max-width: 767px) {
    .career-filters {
        grid-template-columns: 1fr;
    }

    .job-card {
        align-items: flex-start;
        flex-direction: column;
    }
}
</style>
