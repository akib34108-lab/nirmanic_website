<template>
    <HeaderComponent />
    <NavComponent />

    <!-- Hero Section -->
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

    <!-- About Section -->
    <section class="ftco-section" id="about-section">
        <div class="container">
            <div class="row">
                <div class="col-md-6 d-flex align-items-stretch">
                    <div class="about-wrap img w-100" style="background-image: url('/assets/images/about.jpg');">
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
                                <div class="icon">
                                    <span class="flaticon-hammer"></span>
                                </div>
                                <h3>We're in this business since 1975 and We provide the best industrial services</h3>
                            </div>

                            <p>
                                At NIRMANIC, we are committed to delivering quality construction
                                and real estate solutions. Our experienced team focuses on
                                thoughtful planning, reliable execution, and customer satisfaction
                                to help turn your vision into reality.
                            </p>

                            <div class="d-flex video-image align-items-center mt-md-4">
                                <a href="https://www.youtube.com/watch?v=-E3kHFIpeW8"
                                    class="video img d-flex align-items-center justify-content-center popup-youtube"
                                    style="background-image: url('/assets/images/about-2.jpg');">
                                    <span class="fa fa-play-circle"></span>
                                </a>

                                <h4 class="ml-4">This is how we work on our projects, Watch video</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Intro Section -->
    <section class="ftco-intro">
        <div class="container">
            <div class="row justify-content-center">
                <div class="col-md-12 text-center">
                    <div class="img" style="background-image: url('/assets/images/bg_2.jpg');">
                        <div class="overlay"></div>
                        <h2>Providing Personalized and High Quality Services</h2>
                        <p>We can manage your dream building with quality, care, and commitment.</p>
                        <p class="mb-0">
                            <a href="#" class="btn btn-primary px-4 py-3">Request A Quote</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Company Statistics -->
    <section class="ftco-section ftco-no-pt ftco-no-pb ftco-counter">
        <div class="img image-overlay" style="background-image: url('/assets/images/about-3.jpg');"></div>

        <div class="container">
            <div class="row no-gutters">
                <div class="col-md-6 py-5 bg-secondary aside-stretch">
                    <div class="heading-section heading-section-white p-4 pl-md-0 py-md-5 pr-md-5">
                        <span class="subheading">NIRMANIC A Construction Company</span>
                        <h2 class="mb-4">Best Provider for Construction Services</h2>

                        <h4>
                            Building better spaces with quality, innovation,
                            and a commitment to excellence.
                        </h4>

                        <p>
                            At NIRMANIC, we believe every successful project begins
                            with proper planning and a dedicated team. We focus on
                            construction quality, professional management, and
                            long-term client relationships.
                        </p>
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
    <section class="ftco-section public-team-section">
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
                    v-for="member in teamMembers"
                    :key="member.id"
                    class="col-lg-3 col-sm-6 mb-4"
                >
                    <div class="public-team-card">
                        <div class="public-team-avatar" aria-hidden="true">
                            {{ memberInitials(member.name) }}
                        </div>
                        <span class="public-team-label">NIRMANIC TEAM</span>
                        <h3>{{ member.name }}</h3>
                        <p class="public-team-role">{{ member.designation || 'Team Member' }}</p>
                        <div class="public-team-department">
                            <i class="fa fa-building" aria-hidden="true"></i>
                            {{ member.department || 'Nirmanic' }}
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
                        <h2 class="mb-4" style="font-size: 50px;">
                            It's always a joy to hear that our work makes a positive difference.
                        </h2>
                    </div>
                </div>

                <div class="col-md-6 pl-md-5 py-4 py-md-5 aside-stretch-right">
                    <div class="carousel-testimony owl-carousel ftco-owl">

                        <!-- Testimonial 1 -->
                        <div class="item">
                            <div class="testimony-wrap py-4 pb-5 d-flex justify-content-between align-items-end">
                                <div class="user-img" style="background-image: url('/assets/images/person_1.jpg');">
                                    <span class="quote d-flex align-items-center justify-content-center">
                                        <i class="fa fa-quote-left"></i>
                                    </span>
                                </div>

                                <div class="text">
                                    <p class="mb-4">
                                        Working with NIRMANIC was a wonderful experience.
                                        Their team maintained excellent communication and
                                        delivered quality work throughout the project.
                                    </p>
                                    <p class="name">Md. Rahim Uddin</p>
                                    <span class="position">Property Owner</span>
                                </div>
                            </div>
                        </div>

                        <!-- Testimonial 2 -->
                        <div class="item">
                            <div class="testimony-wrap py-4 pb-5 d-flex justify-content-between align-items-end">
                                <div class="user-img" style="background-image: url('/assets/images/person_2.jpg');">
                                    <span class="quote d-flex align-items-center justify-content-center">
                                        <i class="fa fa-quote-left"></i>
                                    </span>
                                </div>

                                <div class="text">
                                    <p class="mb-4">
                                        NIRMANIC made our property investment process simple
                                        and transparent. Their professionalism and commitment
                                        gave us confidence at every step.
                                    </p>
                                    <p class="name">Nusrat Jahan</p>
                                    <span class="position">Property Investor</span>
                                </div>
                            </div>
                        </div>

                        <!-- Testimonial 3 -->
                        <div class="item">
                            <div class="testimony-wrap py-4 pb-5 d-flex justify-content-between align-items-end">
                                <div class="user-img" style="background-image: url('/assets/images/person_3.jpg');">
                                    <span class="quote d-flex align-items-center justify-content-center">
                                        <i class="fa fa-quote-left"></i>
                                    </span>
                                </div>

                                <div class="text">
                                    <p class="mb-4">
                                        Their attention to detail, construction quality,
                                        and project management truly impressed us.
                                        I highly recommend NIRMANIC.
                                    </p>
                                    <p class="name">Tanvir Ahmed</p>
                                    <span class="position">Valued Client</span>
                                </div>
                            </div>
                        </div>

                        <!-- Testimonial 4 -->
                        <div class="item">
                            <div class="testimony-wrap py-4 pb-5 d-flex justify-content-between align-items-end">
                                <div class="user-img" style="background-image: url('/assets/images/person_1.jpg');">
                                    <span class="quote d-flex align-items-center justify-content-center">
                                        <i class="fa fa-quote-left"></i>
                                    </span>
                                </div>

                                <div class="text">
                                    <p class="mb-4">
                                        From planning to execution, the NIRMANIC team
                                        handled everything professionally. They truly
                                        understand their clients' needs.
                                    </p>
                                    <p class="name">Farhana Akter</p>
                                    <span class="position">Homeowner</span>
                                </div>
                            </div>
                        </div>

                        <!-- Testimonial 5 -->
                        <div class="item">
                            <div class="testimony-wrap py-4 pb-5 d-flex justify-content-between align-items-end">
                                <div class="user-img" style="background-image: url('/assets/images/person_3.jpg');">
                                    <span class="quote d-flex align-items-center justify-content-center">
                                        <i class="fa fa-quote-left"></i>
                                    </span>
                                </div>

                                <div class="text">
                                    <p class="mb-4">
                                        I appreciate their dedication, transparency,
                                        and quality service. NIRMANIC is a reliable
                                        partner for real estate development.
                                    </p>
                                    <p class="name">Mahmudul Hasan</p>
                                    <span class="position">Business Client</span>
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
            teamError: null,

            // Different quote for each team member
        }
    },

    methods: {
        memberInitials(name) {
            return String(name || '')
                .trim()
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map(part => part.charAt(0).toUpperCase())
                .join('') || 'N'
        },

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
.public-team-section {
    background: linear-gradient(180deg, #f7f8fa 0%, #fff 100%);
}

.public-team-card {
    position: relative;
    isolation: isolate;
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 100%;
    min-height: 270px;
    overflow: hidden;
    padding: 30px 22px 26px;
    border: 1px solid #e8ebef;
    border-radius: 16px;
    background: #fff;
    text-align: center;
    box-shadow: 0 8px 26px rgba(34, 43, 55, .06);
    transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
}

.public-team-card::before {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 5px;
    background: linear-gradient(90deg, #fd5f00, #ff9a54);
    content: "";
}

.public-team-card::after {
    position: absolute;
    z-index: -1;
    top: -54px;
    right: -48px;
    width: 136px;
    height: 136px;
    border-radius: 50%;
    background: #fff4ec;
    content: "";
}

.public-team-card:hover {
    transform: translateY(-7px);
    border-color: rgba(253, 95, 0, .35);
    box-shadow: 0 18px 36px rgba(34, 43, 55, .12);
}

.public-team-avatar {
    display: grid;
    flex: 0 0 88px;
    width: 88px;
    height: 88px;
    margin: 0 auto 18px;
    place-items: center;
    border-radius: 50%;
    background: linear-gradient(145deg, #fff1e7, #ffd8bf);
    color: #d84f00;
    box-shadow: 0 0 0 6px #fff, 0 0 0 7px rgba(253, 95, 0, .16);
    font-size: 27px;
    font-weight: 800;
    letter-spacing: 1px;
}

.public-team-label {
    margin-bottom: 7px;
    color: #9299a3;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1.8px;
}

.public-team-card h3 {
    margin: 0 0 7px;
    color: #222;
    font-size: 19px;
    font-weight: 800;
    line-height: 1.35;
}

.public-team-role {
    margin: 0 0 15px;
    color: #fd5f00;
    font-size: 14px;
    font-weight: 600;
}

.public-team-department {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    margin-top: auto;
    padding: 7px 12px;
    border: 1px solid #edf0f3;
    border-radius: 999px;
    background: #f8f9fb;
    color: #68717d;
    font-size: 12px;
}

.public-team-department i {
    color: #fd5f00;
}

@media (prefers-reduced-motion: reduce) {
    .public-team-card {
        transition: none;
    }

    .public-team-card:hover {
        transform: none;
    }
}
</style>