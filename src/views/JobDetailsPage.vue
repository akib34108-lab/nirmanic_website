<template>
    <div>
        <HeaderComponent />
        <NavComponent />

        <section class="ftco-section job-detail-page">
            <div class="container">
                <router-link to="/careers" class="job-back-link">
                    <i class="fa fa-arrow-left mr-1"></i> Current Vacancies
                </router-link>
                <div v-if="loading" class="job-state" role="status">Loading job details...</div>
                <div v-else-if="errorMessage" class="job-state error-state" role="alert">
                    <p>{{ errorMessage }}</p>
                    <router-link to="/careers" class="btn btn-primary">Browse Vacancies</router-link>
                </div>
                <template v-else-if="job">
                    <article class="job-detail-card">
                        <span class="subheading">{{ job.department }}<span v-if="job.designation"> · {{ job.designation }}</span></span>
                        <h1>{{ job.job_title }}</h1>
                        <div class="job-meta">
                            <span><i class="fa fa-map-marker mr-1"></i>{{ job.job_location }}</span>
                            <span>{{ formatEmploymentType(job.employment_type) }}</span>
                            <span>{{ job.number_of_vacancies }} opening(s)</span>
                            <span>Deadline: {{ formatDate(job.application_deadline) }}</span>
                        </div>
                        <div v-if="job.salary_minimum !== null || job.salary_maximum !== null" class="job-salary">
                            Salary: {{ job.salary_minimum || '—' }} – {{ job.salary_maximum || '—' }}
                        </div>
                        <section>
                            <h2>Job Description</h2>
                            <p class="preserve-lines">{{ job.job_description || 'No description available.' }}</p>
                        </section>
                        <section>
                            <h2>Requirements</h2>
                            <dl class="job-requirements">
                                <div><dt>Experience</dt><dd>{{ job.required_experience || 'Not specified' }}</dd></div>
                                <div><dt>Education</dt><dd class="preserve-lines">{{ job.educational_requirements || 'Not specified' }}</dd></div>
                                <div><dt>Skills</dt><dd class="preserve-lines">{{ job.required_skills || 'Not specified' }}</dd></div>
                            </dl>
                        </section>
                    </article>
                    <JobApplicationForm :job="job" class="job-application" />
                </template>
            </div>
        </section>

        <FooterComponent />
    </div>
</template>

<script>
import {
    createPublicRequest,
    extractPublicRecord,
    fetchPublicResponse,
    getPublicErrorMessage,
    logPublicLoadingState
} from '@/utils/publicApi'
import FooterComponent from '@/components/FooterComponent.vue'
import HeaderComponent from '@/components/HeaderComponent.vue'
import JobApplicationForm from '@/components/JobApplicationForm.vue'
import NavComponent from '@/components/NavComponent.vue'

export default {
    name: 'JobDetailsPage',
    components: { FooterComponent, HeaderComponent, JobApplicationForm, NavComponent },
    data() {
        return {
            job: null,
            loading: false,
            errorMessage: '',
            requestId: 0,
            activeRequest: null
        }
    },
    watch: {
        '$route.params.id'() {
            this.loadJob()
        }
    },
    mounted() {
        this.loadJob()
    },
    beforeUnmount() {
        this.requestId++
        this.activeRequest?.cancel()
        this.activeRequest = null
    },
    methods: {
        async loadJob() {
            this.activeRequest?.cancel()
            const requestId = ++this.requestId
            const request = createPublicRequest()
            const endpoint = `/public/jobs/${encodeURIComponent(this.$route.params.id)}`
            this.activeRequest = request
            this.loading = true
            this.errorMessage = ''
            this.job = null
            logPublicLoadingState(endpoint, 'started', requestId)

            try {
                const response = await fetchPublicResponse(
                    endpoint,
                    request
                )

                if (requestId !== this.requestId) return

                this.job = extractPublicRecord(
                    response,
                    job => job !== null
                        && typeof job === 'object'
                        && (typeof job.id === 'number' || typeof job.id === 'string')
                        && typeof job.job_title === 'string',
                    endpoint
                )
            } catch (error) {
                if (requestId !== this.requestId || request.cancelled()) return
                this.errorMessage = getPublicErrorMessage(error, request, 'vacancy details')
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
.job-detail-page {
    min-height: 65vh;
    background: #f7f8fa;
}

.job-back-link {
    display: inline-block;
    margin-bottom: 18px;
    color: #7138e8;
    font-weight: 600;
}

.job-detail-card {
    margin-bottom: 22px;
    padding: 26px;
    border: 1px solid #e8ebef;
    border-radius: 8px;
    background: #fff;
}

.job-detail-card h1 {
    margin: 7px 0 14px;
    color: #222;
    font-size: 28px;
}

.job-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 20px;
    color: #666;
    font-size: 13px;
}

.job-salary {
    margin-top: 12px;
    color: #333;
    font-weight: 700;
}

.job-detail-card section {
    margin-top: 24px;
}

.job-detail-card h2 {
    color: #333;
    font-size: 17px;
}

.job-detail-card p,
.job-requirements dd {
    color: #666;
    line-height: 1.65;
}

.preserve-lines {
    white-space: pre-line;
}

.job-requirements {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
}

.job-requirements dt {
    color: #888;
    font-size: 12px;
}

.job-requirements dd {
    margin: 5px 0 0;
}

.job-application {
    display: block;
}

.job-state {
    padding: 28px;
    border-radius: 8px;
    background: #fff;
    text-align: center;
}

.error-state {
    color: #dc3545;
}

@media (max-width: 767px) {
    .job-detail-card {
        padding: 20px;
    }

    .job-detail-card h1 {
        font-size: 23px;
    }

    .job-requirements {
        grid-template-columns: 1fr;
    }
}
</style>
