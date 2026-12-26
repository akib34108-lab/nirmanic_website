<template>
    <HeaderComponent />
    <NavComponent />

    <section class="ftco-section project-details-page">
        <div class="container">
            <div v-if="loading" class="row justify-content-center py-5" aria-live="polite">
                <div class="col-12 text-center">
                    <div class="spinner-border text-primary" role="status">
                        <span class="sr-only">Loading project details...</span>
                    </div>
                    <p class="mt-3 mb-0">Loading project details...</p>
                </div>
            </div>

            <div v-else-if="notFound" class="row justify-content-center py-5">
                <div class="col-md-8 text-center">
                    <div class="card project-message-card">
                        <div class="card-body p-5">
                            <span class="fa fa-building-o project-message-icon mb-3"></span>
                            <h2>Project Not Found</h2>
                            <p class="text-muted mb-4">
                                This project may have been removed or is no longer available.
                            </p>
                            <router-link to="/projects" class="btn btn-primary">
                                Browse Projects
                            </router-link>
                        </div>
                    </div>
                </div>
            </div>

            <div v-else-if="errorMessage" class="row justify-content-center py-5">
                <div class="col-md-8 text-center">
                    <div class="alert alert-danger" role="alert">
                        {{ errorMessage }}
                    </div>
                    <button type="button" class="btn btn-primary mr-2" @click="loadProject">
                        Try Again
                    </button>
                    <router-link to="/projects" class="btn btn-outline-secondary">
                        Back to Projects
                    </router-link>
                </div>
            </div>

            <template v-else-if="project">
                <div class="project-hero card mb-5">
                    <div class="project-hero-image">
                        <img
                            :src="projectImage"
                            :alt="project.project_name"
                            @error="useFallbackImage"
                        >
                    </div>
                    <div class="project-hero-overlay">
                        <div class="project-hero-content">
                            <span v-if="project.status" class="badge project-status-badge mb-3">
                                {{ project.status }}
                            </span>
                            <h1>{{ project.project_name }}</h1>
                            <p v-if="project.project_code" class="project-code">
                                Project {{ project.project_code }}
                            </p>
                            <p class="project-location mb-0">
                                <span class="fa fa-map-marker mr-2"></span>
                                {{ project.site_address }}
                                <span v-if="project.city">, {{ project.city }}</span>
                            </p>
                        </div>
                    </div>
                </div>

                <div class="row">
                    <div class="col-lg-8 mb-4">
                        <section class="card project-details-card h-100">
                            <div class="card-body p-4">
                                <span class="subheading">Project Overview</span>
                                <h2 class="section-title">{{ project.project_name }}</h2>
                                <p v-if="project.description" class="project-description">
                                    {{ project.description }}
                                </p>
                                <p v-else class="text-muted">
                                    Project description is not available.
                                </p>

                                <div class="row project-facts">
                                    <div class="col-sm-6 mb-3">
                                        <span class="fact-label">Address</span>
                                        <p>{{ project.site_address || 'Not provided' }}</p>
                                    </div>
                                    <div v-if="project.city" class="col-sm-6 mb-3">
                                        <span class="fact-label">City</span>
                                        <p>{{ project.city }}</p>
                                    </div>
                                    <div v-if="project.country" class="col-sm-6 mb-3">
                                        <span class="fact-label">Country</span>
                                        <p>{{ project.country }}</p>
                                    </div>
                                    <div v-if="project.project_type" class="col-sm-6 mb-3">
                                        <span class="fact-label">Project Type</span>
                                        <p>{{ project.project_type }}</p>
                                    </div>
                                    <div v-if="project.category" class="col-sm-6 mb-3">
                                        <span class="fact-label">Category</span>
                                        <p>{{ project.category }}</p>
                                    </div>
                                    <div v-if="project.project_manager_name" class="col-sm-6 mb-3">
                                        <span class="fact-label">Project Manager</span>
                                        <p>{{ project.project_manager_name }}</p>
                                    </div>
                                    <div v-if="project.client_name" class="col-sm-6 mb-3">
                                        <span class="fact-label">Client</span>
                                        <p>{{ project.client_name }}</p>
                                    </div>
                                    <div v-if="project.start_date" class="col-sm-6 mb-3">
                                        <span class="fact-label">Start Date</span>
                                        <p>{{ formatDate(project.start_date) }}</p>
                                    </div>
                                    <div v-if="project.expected_end_date" class="col-sm-6 mb-3">
                                        <span class="fact-label">Expected Completion</span>
                                        <p>{{ formatDate(project.expected_end_date) }}</p>
                                    </div>
                                    <div v-if="project.actual_end_date" class="col-sm-6 mb-3">
                                        <span class="fact-label">Actual Completion</span>
                                        <p>{{ formatDate(project.actual_end_date) }}</p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    <div class="col-lg-4 mb-4">
                        <section class="card project-details-card h-100">
                            <div class="card-body p-4">
                                <span class="subheading">Project Progress</span>
                                <div class="d-flex justify-content-between align-items-center mt-3">
                                    <h2 class="section-title mb-0">Progress</h2>
                                    <strong v-if="project.progress !== null && project.progress !== undefined"
                                            class="project-progress-value">
                                        {{ project.progress }}%
                                    </strong>
                                </div>
                                <div v-if="project.progress !== null && project.progress !== undefined"
                                     class="progress project-progress-bar mt-3"
                                     role="progressbar"
                                     :aria-valuenow="project.progress"
                                     aria-valuemin="0"
                                     aria-valuemax="100">
                                    <div class="progress-bar"
                                         :style="{ width: `${project.progress}%` }"></div>
                                </div>
                                <p v-else class="text-muted mt-3 mb-0">
                                    Progress has not been recorded.
                                </p>
                                <div v-if="project.status" class="mt-4">
                                    <span class="fact-label">Current Status</span>
                                    <span class="badge ml-2" :class="statusBadgeClass(project.status)">
                                        {{ project.status }}
                                    </span>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>

                <section v-if="project.milestones && project.milestones.length"
                         class="card project-details-card mb-4">
                    <div class="card-body p-4">
                        <span class="subheading">Project Timeline</span>
                        <h2 class="section-title">Milestones</h2>
                        <div class="table-responsive">
                            <table class="table table-hover mb-0">
                                <thead>
                                    <tr>
                                        <th>Milestone</th>
                                        <th>Start</th>
                                        <th>Due</th>
                                        <th>Status</th>
                                        <th>Progress</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(milestone, index) in project.milestones"
                                        :key="`${milestone.name}-${index}`">
                                        <td>{{ milestone.name }}</td>
                                        <td>{{ milestone.start_date ? formatDate(milestone.start_date) : '—' }}</td>
                                        <td>
                                            {{ milestone.due_date
                                                ? formatDate(milestone.due_date)
                                                : (milestone.completed_date ? formatDate(milestone.completed_date) : '—') }}
                                        </td>
                                        <td>
                                            <span v-if="milestone.status"
                                                  class="badge"
                                                  :class="statusBadgeClass(milestone.status)">
                                                {{ milestone.status }}
                                            </span>
                                            <span v-else class="text-muted">Not recorded</span>
                                        </td>
                                        <td>
                                            <div v-if="milestone.progress !== null && milestone.progress !== undefined"
                                                 class="d-flex align-items-center milestone-progress">
                                                <div class="progress flex-grow-1 mr-2">
                                                    <div class="progress-bar"
                                                         :style="{ width: `${milestone.progress}%` }"></div>
                                                </div>
                                                <small>{{ milestone.progress }}%</small>
                                            </div>
                                            <span v-else class="text-muted">Not recorded</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                <section v-if="project.sites && project.sites.length"
                         class="mb-4">
                    <div class="mb-3">
                        <span class="subheading">Project Locations</span>
                        <h2 class="section-title">Related Sites</h2>
                    </div>
                    <div class="row">
                        <div v-for="site in project.sites"
                             :key="site.code"
                             class="col-md-6 col-lg-4 mb-3">
                            <article class="card project-details-card h-100">
                                <div class="card-body p-4">
                                    <div class="d-flex justify-content-between align-items-start">
                                        <h3 class="site-title">{{ site.name }}</h3>
                                        <span v-if="site.status"
                                              class="badge"
                                              :class="statusBadgeClass(site.status)">
                                            {{ site.status }}
                                        </span>
                                    </div>
                                    <p v-if="site.code" class="text-muted mb-2">
                                        {{ site.code }}
                                    </p>
                                    <p class="mb-0">
                                        {{ site.address }}
                                        <span v-if="site.area">, {{ site.area }}</span>
                                        <span v-if="site.city">, {{ site.city }}</span>
                                        <span v-if="site.district">, {{ site.district }}</span>
                                        <span v-if="site.country">, {{ site.country }}</span>
                                    </p>
                                </div>
                            </article>
                        </div>
                    </div>
                </section>

                <section v-if="project.gallery && project.gallery.length"
                         class="mb-4">
                    <div class="mb-3">
                        <span class="subheading">Project Photos</span>
                        <h2 class="section-title">Gallery</h2>
                    </div>
                    <div class="row">
                        <div v-for="(image, index) in project.gallery"
                             :key="image.id || image.url || index"
                             class="col-6 col-md-4 mb-3">
                            <img :src="image.url || image"
                                 :alt="image.alt || `${project.project_name} photo`"
                                 class="img-fluid project-gallery-image">
                        </div>
                    </div>
                </section>

                <section v-if="project.facilities && project.facilities.length"
                         class="card project-details-card mb-4">
                    <div class="card-body p-4">
                        <span class="subheading">Additional Information</span>
                        <h2 class="section-title">Facilities</h2>
                        <ul class="project-facilities">
                            <li v-for="facility in project.facilities"
                                :key="facility.id || facility.name || facility">
                                {{ facility.name || facility }}
                            </li>
                        </ul>
                    </div>
                </section>
            </template>
        </div>
    </section>

    <FooterComponent />
</template>

<script>
import api from '@/api'
import FooterComponent from '@/components/FooterComponent.vue'
import HeaderComponent from '@/components/HeaderComponent.vue'
import NavComponent from '@/components/NavComponent.vue'

export default {
    name: 'ProjectDetailsPage',

    components: {
        HeaderComponent,
        NavComponent,
        FooterComponent
    },

    data() {
        return {
            project: null,
            loading: true,
            notFound: false,
            errorMessage: '',
            imageFailed: false,
            requestNumber: 0
        }
    },

    computed: {
        projectImage() {
            return !this.imageFailed && this.project?.image_url
                ? this.project.image_url
                : '/assets/images/project-1.jpg'
        }
    },

    watch: {
        '$route.params.id'() {
            this.loadProject()
        }
    },

    mounted() {
        const loader = document.getElementById('ftco-loader')
        if (loader) {
            loader.classList.remove('show')
        }
        this.loadProject()
    },

    methods: {
        async loadProject() {
            const projectId = this.$route.params.id
            const requestNumber = ++this.requestNumber
            this.loading = true
            this.notFound = false
            this.errorMessage = ''
            this.project = null
            this.imageFailed = false

            try {
                const response = await api.get(
                    `/public/projects/${encodeURIComponent(projectId)}`
                )

                if (requestNumber === this.requestNumber) {
                    this.project = response.data.data
                }
            } catch (error) {
                if (requestNumber !== this.requestNumber) {
                    return
                }

                if (error.response?.status === 404) {
                    this.notFound = true
                } else {
                    this.errorMessage = 'Unable to load this project. Please try again later.'
                }
            } finally {
                if (requestNumber === this.requestNumber) {
                    this.loading = false
                }
            }
        },

        useFallbackImage() {
            this.imageFailed = true
        },

        formatDate(value) {
            if (!value) {
                return ''
            }

            const [year, month, day] = value.split('-').map(Number)
            const date = new Date(year, month - 1, day)

            return date.toLocaleDateString('en', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            })
        },

        statusBadgeClass(status) {
            const normalizedStatus = String(status).toLowerCase()

            if (normalizedStatus.includes('complete')) {
                return 'badge-success'
            }
            if (normalizedStatus.includes('active') || normalizedStatus.includes('progress')) {
                return 'badge-primary'
            }
            if (normalizedStatus.includes('hold') || normalizedStatus.includes('pending')) {
                return 'badge-warning'
            }
            if (normalizedStatus.includes('cancel')) {
                return 'badge-danger'
            }

            return 'badge-secondary'
        }
    }
}
</script>

<style scoped>
.project-hero {
    min-height: 360px;
    overflow: hidden;
    border: 0;
    border-radius: 6px;
}

.project-hero-image,
.project-hero-image img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
}

.project-hero-image img {
    object-fit: cover;
}

.project-hero-overlay {
    position: relative;
    display: flex;
    align-items: flex-end;
    min-height: 360px;
    padding: 36px;
    background: linear-gradient(0deg, rgba(20, 25, 30, 0.82), rgba(20, 25, 30, 0.05));
}

.project-hero-content {
    color: #fff;
}

.project-hero-content h1 {
    margin-bottom: 8px;
    color: #fff;
    font-weight: 700;
}

.project-status-badge {
    padding: 7px 11px;
    background: #fc5e28;
    color: #fff;
    font-size: 12px;
}

.project-code,
.project-location {
    color: rgba(255, 255, 255, 0.9);
}

.project-code {
    margin-bottom: 8px;
    font-weight: 600;
}

.project-details-card {
    border: 0;
    border-radius: 5px;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.07);
}

.subheading {
    display: inline-block;
    margin-bottom: 8px;
    color: #fc5e28;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
}

.section-title {
    margin-bottom: 18px;
    color: #222;
    font-size: 24px;
    font-weight: 700;
}

.project-description {
    color: #666;
    line-height: 1.8;
    white-space: pre-line;
}

.fact-label {
    display: block;
    margin-bottom: 4px;
    color: #888;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
}

.project-facts p {
    margin-bottom: 0;
    color: #333;
}

.project-progress-value {
    color: #fc5e28;
    font-size: 25px;
}

.project-progress-bar,
.milestone-progress .progress {
    height: 8px;
    background: #eee;
}

.project-progress-bar .progress-bar,
.milestone-progress .progress-bar {
    background: #fc5e28;
}

.site-title {
    color: #222;
    font-size: 18px;
    font-weight: 700;
}

.project-gallery-image {
    width: 100%;
    height: 220px;
    border-radius: 5px;
    object-fit: cover;
}

.project-facilities {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 10px 24px;
    margin: 0;
    padding-left: 20px;
}

.project-message-card {
    border: 0;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.07);
}

.project-message-icon {
    display: block;
    color: #fc5e28;
    font-size: 42px;
}

@media (max-width: 575.98px) {
    .project-hero,
    .project-hero-overlay {
        min-height: 290px;
    }

    .project-hero-overlay {
        padding: 24px;
    }

    .project-hero-content h1 {
        font-size: 28px;
    }
}
</style>
