<template>
    <HeaderComponent />
    <NavComponent />

    <section class="ftco-section">
        <div class="container">

            <!-- Section Heading -->
            <div class="row justify-content-center mb-5 pb-3">
                <div class="col-md-7 text-center heading-section ftco-animate">
                    <span class="subheading">Our Global Work Industries</span>
                    <h2 class="mb-4">Latest Projects</h2>
                </div>
            </div>

            <!-- Loading -->
            <div class="row" v-if="loading">
                <div class="col-12 text-center">
                    <p>Loading projects...</p>
                </div>
            </div>

            <div class="row" v-else-if="error">
                <div class="col-12 text-center">
                    <p>{{ error }}</p>
                </div>
            </div>

            <!-- Projects -->
            <div class="row" v-else-if="projects.length > 0">

                <div
                    class="col-md-4"
                    v-for="project in projects"
                    :key="project.id"
                >
                    <router-link
                        :to="{ name: 'project-details', params: { id: project.id } }"
                        class="project project-card-link"
                        :aria-label="`View project details for ${project.project_name}`"
                    >
                        <div
                            class="img d-flex align-items-center"
                            :style="{
                                backgroundImage: `url('/assets/images/project-1.jpg')`
                            }"
                        >
                            <div class="icon d-flex align-items-center justify-content-center mb-5">
                                <span class="fa fa-plus"></span>
                            </div>
                        </div>

                        <div class="text">

                            <span class="subheading">{{ project.project_type }}</span>

                            <h3>{{ project.project_name }}</h3>

                            <p>
                                <span class="fa fa-map-marker mr-1"></span>
                                {{ project.site_address }}
                                <span v-if="project.city">
                                    , {{ project.city }}
                                </span>
                            </p>
                        </div>
                    </router-link>

                </div>

            </div>

            <!-- No Projects -->
            <div class="row" v-else>
                <div class="col-12 text-center">
                    <p>No projects found.</p>
                </div>
            </div>

            <!-- Pagination -->
            <div class="row mt-5" v-if="!loading && pagination.last_page > 1">

                <div class="col text-center">

                    <div class="block-27">

                        <ul>

                            <!-- Previous -->
                            <li :class="{ disabled: !pagination.prev_page_url }">
                                <a
                                    href="#"
                                    @click.prevent="getProjects(pagination.current_page - 1)"
                                >
                                    &lt;
                                </a>
                            </li>

                            <!-- Page Numbers -->
                            <li
                                v-for="page in pagination.last_page"
                                :key="page"
                                :class="{ active: pagination.current_page === page }"
                            >
                                <a
                                    href="#"
                                    @click.prevent="getProjects(page)"
                                >
                                    {{ page }}
                                </a>
                            </li>

                            <!-- Next -->
                            <li :class="{ disabled: !pagination.next_page_url }">
                                <a
                                    href="#"
                                    @click.prevent="getProjects(pagination.current_page + 1)"
                                >
                                    &gt;
                                </a>
                            </li>

                        </ul>

                    </div>

                </div>

            </div>

        </div>
    </section>

    <FooterComponent />
</template>


<script>
import FooterComponent from '@/components/FooterComponent.vue'
import HeaderComponent from '@/components/HeaderComponent.vue'
import NavComponent from '@/components/NavComponent.vue'
import api from '@/api'

export default {
    name: 'ProjectsPage',

    components: {
        HeaderComponent,
        NavComponent,
        FooterComponent
    },

    data() {
        return {
            projects: [],
            loading: false,
            error: null,

            pagination: {
                current_page: 1,
                last_page: 1,
                prev_page_url: null,
                next_page_url: null
            }
        }
    },

    mounted() {
        this.getProjects()

        const script = document.createElement('script')
        script.src = '/assets/js/main.js'
        document.body.appendChild(script)
    },

    methods: {
        async getProjects(page = 1) {

            this.loading = true
            this.error = null

            try {
                const response = await api.get(`/public/projects?page=${page}`)

                this.projects = response.data.data

                this.pagination = {
                    current_page: response.data.meta.current_page,
                    last_page: response.data.meta.last_page,
                    prev_page_url: response.data.links.prev,
                    next_page_url: response.data.links.next
                }

            } catch (error) {
                console.error('Project API Error:', error)
                this.error = 'Unable to load projects. Please try again later.'
            } finally {
                this.loading = false
            }
        }
    }
}
</script>

<style scoped>
.project-card-link {
    display: block;
    color: inherit;
    text-decoration: none;
}

.project-card-link:hover,
.project-card-link:focus {
    color: inherit;
    text-decoration: none;
}

.project-card-link:focus-visible {
    outline: 2px solid #fc5e28;
    outline-offset: 4px;
}
</style>
