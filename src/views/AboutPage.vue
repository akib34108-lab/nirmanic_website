<template>
    <HeaderComponent />
    <NavComponent />
    <section class="hero-wrap hero-wrap-2" style="background-image: url('/assets/images/bg_2.jpg');" data-stellar-background-ratio="0.5">
        <div class="overlay"></div>
        <div class="container">
            <div class="row no-gutters slider-text align-items-end justify-content-start">
                <div class="col-md-9 ftco-animate pb-5">
                    <p class="breadcrumbs">
                        <span class="mr-2">
                            <router-link to="/">Home <i class="fa fa-chevron-right"></i></router-link>
                        </span>
                        <span>About Us <i class="fa fa-chevron-right"></i></span>
                    </p>
                    <h1 class="mb-3 bread">About Us</h1>
                </div>
            </div>
        </div>
    </section>

    <section class="ftco-section" id="about-section">
        <div class="container">
            <div class="row">
                <div class="col-md-6 d-flex align-items-stretch">
                    <div class="about-wrap img w-100" style="background-image: url(/assets/images/about.jpg);">
                        <div class="icon d-flex align-items-center justify-content-center">
                            <span class="flaticon-crane"></span>
                        </div>
                    </div>
                </div>

                <div class="col-md-6 py-5 pl-md-5">
                    <div class="row justify-content-center mb-4 pt-md-4">
                        <div class="col-md-12 heading-section ftco-animate">
                            <span class="subheading">Welcome to NIRMANIC</span>
                            <h2 class="mb-4">NIRMANIC A Construction Company</h2>

                            <div class="d-flex about">
                                <div class="icon"><span class="flaticon-hammer"></span></div>
                                <h3>We're in this business since 1975 and We provide the best insdustrial services</h3>
                            </div>

                            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>

                            <div class="d-flex video-image align-items-center mt-md-4">
                                <a href="#" class="video img d-flex align-items-center justify-content-center" style="background-image: url(/assets/images/about-2.jpg);">
                                    <span class="fa fa-play-circle"></span>
                                </a>
                                <h4 class="ml-4">This is how we work on our clients, Watch video</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="ftco-intro">
        <div class="container">
            <div class="row justify-content-center">
                <div class="col-md-12 text-center">
                    <div class="img" style="background-image: url(/assets/images/bg_2.jpg);">
                        <div class="overlay"></div>
                        <h2>Providing Personalized and High Quality Services</h2>
                        <p>We can manage your dream building A small river named Duden flows by their place</p>
                        <p class="mb-0">
                            <a href="#" class="btn btn-primary px-4 py-3">Request A Quote</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="ftco-section ftco-no-pt ftco-no-pb ftco-counter">
        <div class="img image-overlay" style="background-image: url(/assets/images/about-3.jpg);"></div>

        <div class="container">
            <div class="row no-gutters">
                <div class="col-md-6 py-5 bg-secondary aside-stretch">
                    <div class="heading-section heading-section-white p-4 pl-md-0 py-md-5 pr-md-5">
                        <span class="subheading">NIRMANIC A Construction Company</span>
                        <h2 class="mb-4">Best Provider for Industrial Services</h2>
                        <h4>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</h4>
                        <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean</p>
                    </div>
                </div>

                <div class="col-md-6 d-flex align-items-center">
                    <div class="row">
                        <div class="col-md-12 d-flex counter-wrap ftco-animate">
                            <div class="block-18 bg-primary d-flex align-items-center justify-content-between">
                                <div class="icon d-flex align-items-center justify-content-center">
                                    <span class="flaticon-engineer"></span>
                                </div>
                                <div class="text">
                                    <strong class="number" :data-number="projectCount">{{ projectCount }}</strong>
                                    <span>Projects Completed</span>
                                </div>
                            </div>
                        </div>

                        <div class="col-md-12 d-flex counter-wrap ftco-animate">
                            <div class="block-18 d-flex align-items-center justify-content-between">
                                <div class="icon d-flex align-items-center justify-content-center">
                                    <span class="flaticon-worker-1"></span>
                                </div>
                                <div class="text">
                                    <strong class="number" :data-number="clientCount">{{ clientCount }}</strong>
                                    <span>Happy Clients</span>
                                </div>
                            </div>
                        </div>
                        <div v-if="countsError" class="col-md-12 text-center">
                            <p>{{ countsError }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Our Team -->
    <section class="ftco-section">
        <div class="container">
            <div class="row justify-content-center mb-5 pb-3">
                <div class="col-md-7 text-center heading-section ftco-animate">
                    <span class="subheading">Our Team</span>
                    <h2 class="mb-4">Meet Our Team</h2>
                </div>
            </div>

            <div class="row">
                <div v-if="teamLoading" class="col-12 text-center">
                    <p>Loading team members...</p>
                </div>

                <div v-else-if="teamError" class="col-12 text-center">
                    <p>{{ teamError }}</p>
                </div>

                <div v-else-if="teamMembers.length === 0" class="col-12 text-center">
                    <p>No team members found.</p>
                </div>

                <div
                    v-for="(member, index) in teamMembers"
                    :key="member.id"
                    class="col-lg-3 col-sm-6"
                >
                    <div class="block-2 ftco-animate">
                        <div class="flipper">

                            <div
                                class="front"
                                :style="{
                                    backgroundImage: `url('/assets/images/team-${(index % 8) + 1}.jpg')`
                                }"
                            >
                                <div class="box">
                                    <h2>{{ member.name }}</h2>
                                    <p>Team Member</p>
                                </div>
                            </div>

                            <div class="back">
                                <blockquote>
                                    <p>&ldquo;Working together to build a better future with NIRMANIC.&rdquo;</p>
                                </blockquote>

                                <div class="author d-flex">
                                    <div class="image align-self-center">
                                        <img
                                            :src="`/assets/images/team-${(index % 8) + 1}.jpg`"
                                            :alt="member.name"
                                        >
                                    </div>

                                    <div class="name align-self-center ml-3">
                                        {{ member.name }}
                                        <span class="position">{{ member.email }}</span>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonials -->
    <section class="ftco-section ftco-no-pt ftco-no-pb testimony-section img">
        <div class="overlay"></div>
        <div class="container">
            <div class="row ftco-animate justify-content-center">
                <div class="col-md-6 p-4 pl-md-0 py-md-5 pr-md-5 aside-stretch d-flex align-items-center">
                    <div class="heading-section heading-section-white">
                        <span class="subheading" style="color:#fff;">Read Testimonials</span>
                        <h2 class="mb-4" style="font-size: 50px;">It's always a joy to hear that the work we do has positively reviews</h2>
                    </div>
                </div>

                <div class="col-md-6 pl-md-5 py-4 py-md-5 aside-stretch-right">
                    <div class="carousel-testimony owl-carousel ftco-owl">

                        <div class="item">
                            <div class="testimony-wrap py-4 pb-5 d-flex justify-content-between align-items-end">
                                <div class="user-img" style="background-image: url(/assets/images/person_1.jpg)">
                                    <span class="quote d-flex align-items-center justify-content-center">
                                        <i class="fa fa-quote-left"></i>
                                    </span>
                                </div>
                                <div class="text">
                                    <p class="mb-4">Far far away, behind the word mountains, from the countries Vokalia and Consonantia, there live the blind texts.</p>
                                    <p class="name">Jeff Freshman</p>
                                    <span class="position">Guests</span>
                                </div>
                            </div>
                        </div>

                        <div class="item">
                            <div class="testimony-wrap py-4 pb-5 d-flex justify-content-between align-items-end">
                                <div class="user-img" style="background-image: url(/assets/images/person_2.jpg)">
                                    <span class="quote d-flex align-items-center justify-content-center">
                                        <i class="fa fa-quote-left"></i>
                                    </span>
                                </div>
                                <div class="text">
                                    <p class="mb-4">Far far away, behind the word mountains, from the countries Vokalia and Consonantia, there live the blind texts.</p>
                                    <p class="name">Jeff Freshman</p>
                                    <span class="position">Guests</span>
                                </div>
                            </div>
                        </div>

                        <div class="item">
                            <div class="testimony-wrap py-4 pb-5 d-flex justify-content-between align-items-end">
                                <div class="user-img" style="background-image: url(/assets/images/person_3.jpg)">
                                    <span class="quote d-flex align-items-center justify-content-center">
                                        <i class="fa fa-quote-left"></i>
                                    </span>
                                </div>
                                <div class="text">
                                    <p class="mb-4">Far far away, behind the word mountains, from the countries Vokalia and Consonantia, there live the blind texts.</p>
                                    <p class="name">Jeff Freshman</p>
                                    <span class="position">Guests</span>
                                </div>
                            </div>
                        </div>

                        <div class="item">
                            <div class="testimony-wrap py-4 pb-5 d-flex justify-content-between align-items-end">
                                <div class="user-img" style="background-image: url(/assets/images/person_1.jpg)">
                                    <span class="quote d-flex align-items-center justify-content-center">
                                        <i class="fa fa-quote-left"></i>
                                    </span>
                                </div>
                                <div class="text">
                                    <p class="mb-4">Far far away, behind the word mountains, from the countries Vokalia and Consonantia, there live the blind texts.</p>
                                    <p class="name">Jeff Freshman</p>
                                    <span class="position">Guests</span>
                                </div>
                            </div>
                        </div>

                        <div class="item">
                            <div class="testimony-wrap py-4 pb-5 d-flex justify-content-between align-items-end">
                                <div class="user-img" style="background-image: url(/assets/images/person_3.jpg)">
                                    <span class="quote d-flex align-items-center justify-content-center">
                                        <i class="fa fa-quote-left"></i>
                                    </span>
                                </div>
                                <div class="text">
                                    <p class="mb-4">Far far away, behind the word mountains, from the countries Vokalia and Consonantia, there live the blind texts.</p>
                                    <p class="name">Jeff Freshman</p>
                                    <span class="position">Guests</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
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
    name: 'AboutPage',

    components: {
        HeaderComponent,
        NavComponent,
        FooterComponent
    },

    data() {
        return {
            projectCount: 0,
            clientCount: 0,
            countsError: null,
            teamMembers: [],
            teamLoading: true,
            teamError: null
        }
    },

    methods: {
        async getAboutCounts() {
            try {
                const response = await api.get('/public/projects')

                this.projectCount = response.data.project_count
                this.clientCount = response.data.client_count

            } catch (error) {
                console.error('About counts API error:', error)
                this.countsError = 'Unable to load company statistics.'
            }
        },

        async getTeamMembers() {
            try {
                const response = await api.get('/public/team-members')

                this.teamMembers = response.data.data

            } catch (error) {
                console.error('Team members API error:', error)
                this.teamError = 'Unable to load team members.'
            } finally {
                this.teamLoading = false
            }
        }
    },

    async mounted() {
        await Promise.all([
            this.getAboutCounts(),
            this.getTeamMembers()
        ])

        const script = document.createElement('script')
        script.src = '/assets/js/main.js'
        document.body.appendChild(script)
    }
}
</script>

<style scoped>
</style>
