<template>
    <HeaderComponent />
    <NavComponent />

    <!-- Hero Section -->
    <section
        class="hero-wrap hero-wrap-2"
        style="background-image: url('/assets/images/bg_2.jpg');"
        data-stellar-background-ratio="0.5"
    >
        <div class="overlay"></div>

        <div class="container">
            <div class="row no-gutters slider-text align-items-end">
                <div class="col-md-9 ftco-animate pb-5">
                    <p class="breadcrumbs mb-2">
                        <span class="mr-2">
                            <router-link to="/">
                                Home <i class="fa fa-chevron-right"></i>
                            </router-link>
                        </span>
                        <span>
                            Our Services <i class="fa fa-chevron-right"></i>
                        </span>
                    </p>

                    <h1 class="mb-0 bread">Our Services</h1>
                </div>
            </div>
        </div>
    </section>

    <!-- Services Intro -->
    <section class="ftco-section">
        <div class="container">
            <div class="row justify-content-center mb-5">
                <div class="col-md-10 heading-section text-center ftco-animate">
                    <span class="subheading">What We Offer</span>

                    <h2 class="mb-4">
                        Comprehensive Real Estate & Construction Services
                    </h2>

                    <p>
                        NIRMANIC provides comprehensive real estate and
                        construction solutions, helping clients turn their
                        property goals into reality. From land development
                        and building construction to apartment sales and
                        property management, we focus on quality,
                        transparency and reliable service.
                    </p>
                </div>
            </div>
            <div class="row">
                <!-- Service 1 -->
                <div class="col-md-4">
                    <div class="services-wrap ftco-animate">
                        <div class="img" style="background-image: url('/assets/images/services-1.jpg');"></div>
                        <div class="text">
                            <div class="icon"><span class="flaticon-architect"></span></div>
                            <h2>Real Estate Development</h2>
                            <p>Developing modern residential and commercial properties with quality and thoughtful planning.</p>
                            <a href="/contact" class="btn-custom">Learn More</a>
                        </div>
                    </div>
                </div>

                <!-- Service 2 -->
                <div class="col-md-4">
                    <div class="services-wrap ftco-animate">
                        <div class="img" style="background-image: url('/assets/images/services-2.jpg');"></div>
                        <div class="text">
                            <div class="icon"><span class="flaticon-home"></span></div>
                            <h2>Apartment Sales & Marketing</h2>
                            <p>Helping customers find their ideal apartments through professional sales and marketing.</p>
                            <a href="/contact" class="btn-custom">Learn More</a>
                        </div>
                    </div>
                </div>

                <!-- Service 3 -->
                <div class="col-md-4">
                    <div class="services-wrap ftco-animate">
                        <div class="img" style="background-image: url('/assets/images/services-3.jpg');"></div>
                        <div class="text">
                            <div class="icon"><span class="flaticon-city"></span></div>
                            <h2>Land Development</h2>
                            <p>Transforming land into valuable properties through proper planning and development.</p>
                            <a href="/contact" class="btn-custom">Learn More</a>
                        </div>
                    </div>
                </div>

                <!-- Service 4 -->
                <div class="col-md-4">
                    <div class="services-wrap ftco-animate">
                        <div class="img" style="background-image: url('/assets/images/services-4.jpg');"></div>
                        <div class="text">
                            <div class="icon"><span class="flaticon-handshake"></span></div>
                            <h2>Real Estate Investment</h2>
                            <p>Creating reliable property investment opportunities with transparent processes.</p>
                            <a href="/contact" class="btn-custom">Learn More</a>
                        </div>
                    </div>
                </div>

                <!-- Service 5 -->
                <div class="col-md-4">
                    <div class="services-wrap ftco-animate">
                        <div class="img" style="background-image: url('/assets/images/services-5.jpg');"></div>
                        <div class="text">
                            <div class="icon"><span class="flaticon-engineer"></span></div>
                            <h2>Construction Solutions</h2>
                            <p>Delivering dependable construction solutions with professional expertise and quality.</p>
                            <a href="/contact" class="btn-custom">Learn More</a>
                        </div>
                    </div>
                </div>

                <!-- Service 6 -->
                <div class="col-md-4">
                    <div class="services-wrap ftco-animate">
                        <div class="img" style="background-image: url('/assets/images/services-6.jpg');"></div>
                        <div class="text">
                            <div class="icon"><span class="flaticon-building"></span></div>
                            <h2>Property Management</h2>
                            <p>Providing organized property management solutions for buildings and apartments.</p>
                            <a href="/contact" class="btn-custom">Learn More</a>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>

    <!-- Why Choose Us -->
    <section class="ftco-section bg-light" id="why-choose-us">
        <div class="container">

            <div class="row justify-content-center mb-5">
                <div class="col-md-8 heading-section text-center ftco-animate">
                    <span class="subheading">Why Choose NIRMANIC</span>

                    <h2 class="mb-4">
                        Building Trust Through Quality & Transparency
                    </h2>

                    <p>
                        We believe every successful real estate project
                        starts with proper planning, professional execution
                        and transparent communication.
                    </p>
                </div>
            </div>

            <div class="row">

                <div
                    class="col-md-6 col-lg-3 d-flex ftco-animate"
                    v-for="(item, index) in advantages"
                    :key="index"
                >
                    <div class="advantage-card text-center w-100">

                        <div class="advantage-icon">
                            <span :class="item.icon"></span>
                        </div>

                        <h3>{{ item.title }}</h3>

                        <p>{{ item.description }}</p>

                    </div>
                </div>

            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="ftco-intro">
        <div class="container">
            <div class="row justify-content-center">
                <div class="col-md-10">
                    <div
                        class="row no-gutters d-flex align-items-center"
                    >
                        <div class="col-lg-9">
                            <h2>
                                Let's Build Something Great Together
                            </h2>

                            <p>
                                Have a real estate or construction project
                                in mind? Contact NIRMANIC and let us help
                                you make it happen.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <FooterComponent />
</template>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue'
import NavComponent from '@/components/NavComponent.vue'
import FooterComponent from '@/components/FooterComponent.vue'

export default {
    name: 'OurServices',

    components: {
        HeaderComponent,
        NavComponent,
        FooterComponent
    },

    data() {
        return {
            advantages: [
                {
                    title: 'Quality Focus',
                    icon: 'fa fa-check-circle',
                    description:
                        'We prioritize quality standards and professional practices in every project.'
                },
                {
                    title: 'Transparent Process',
                    icon: 'fa fa-list-alt',
                    description:
                        'We believe in clear communication and transparent project information.'
                },
                {
                    title: 'Professional Team',
                    icon: 'fa fa-users',
                    description:
                        'Our approach emphasizes professional coordination and responsible execution.'
                },
                {
                    title: 'Customer Satisfaction',
                    icon: 'fa fa-smile-o',
                    description:
                        'We focus on understanding customer needs and delivering reliable solutions.'
                }
            ]
        }
    },

    mounted() {
        const script = document.createElement('script')
        script.src = '/assets/js/main.js'
        script.async = true
        document.body.appendChild(script)
    }
}
</script>

<style scoped>
/* Services Section */
#services-section {
    padding: 100px 0;
}

#services-section .heading-section .subheading,
#why-choose-us .heading-section .subheading {
    font-size: 14px;
    font-weight: 700;
    color: #fd5f00;
    text-transform: uppercase;
    letter-spacing: 2px;
}

#services-section .heading-section h2,
#why-choose-us .heading-section h2 {
    font-size: 32px;
    font-weight: 700;
    color: #222;
}

#services-section .heading-section p,
#why-choose-us .heading-section p {
    color: #777;
    line-height: 1.8;
}

/* Service Card */
.service-card {
    background: #fff;
    padding: 35px 28px;
    margin-bottom: 30px;
    border-radius: 8px;
    border: 1px solid #eee;
    transition: all 0.3s ease;
    display: flex;
    flex-direction: column;
}

.service-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.09);
    border-color: transparent;
}

.service-icon {
    width: 70px;
    height: 70px;
    background: rgba(253, 95, 0, 0.10);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 25px;
}

.service-icon span {
    font-size: 32px;
    color: #fd5f00;
}

.service-content {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.service-content h3 {
    font-size: 20px;
    font-weight: 700;
    color: #222;
    margin-bottom: 15px;
}

.service-content p {
    color: #777;
    line-height: 1.8;
    font-size: 15px;
    flex: 1;
}

.service-link {
    display: inline-block;
    color: #fd5f00;
    font-weight: 600;
    margin-top: 15px;
    text-decoration: none;
    transition: all 0.3s ease;
}

.service-link:hover {
    color: #222;
    padding-left: 5px;
}

/* Why Choose Us */
#why-choose-us {
    padding: 90px 0;
}

.advantage-card {
    background: #fff;
    padding: 30px 20px;
    margin-bottom: 30px;
    border-radius: 8px;
    transition: all 0.3s ease;
}

.advantage-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.07);
}

.advantage-icon {
    width: 65px;
    height: 65px;
    background: rgba(253, 95, 0, 0.10);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;
}

.advantage-icon span {
    font-size: 28px;
    color: #fd5f00;
}

.advantage-card h3 {
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 12px;
}

.advantage-card p {
    color: #777;
    font-size: 14px;
    line-height: 1.7;
    margin-bottom: 0;
}

/* Responsive */
@media (max-width: 767px) {
    #services-section {
        padding: 65px 0;
    }

    #why-choose-us {
        padding: 65px 0;
    }

    #services-section .heading-section h2,
    #why-choose-us .heading-section h2 {
        font-size: 26px;
    }

    .service-card {
        padding: 28px 22px;
    }
}
</style>
