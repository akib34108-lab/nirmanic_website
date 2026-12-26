
<template>
    <HeaderComponent />
    <NavComponent />

    <!-- Hero Section -->
    <section class="hero-wrap hero-wrap-2"
        style="background-image: url('/assets/images/bg_2.jpg');"
        data-stellar-background-ratio="0.5">

        <div class="overlay"></div>

        <div class="container">
            <div class="row no-gutters slider-text align-items-end justify-content-start">
                <div class="col-md-9 ftco-animate pb-5">

                    <p class="breadcrumbs">
                        <span class="mr-2">
                            <router-link to="/">
                                Home <i class="fa fa-chevron-right"></i>
                            </router-link>
                        </span>
                        <span>Features <i class="fa fa-chevron-right"></i></span>
                    </p>

                    <h1 class="mb-3 bread">Our Features</h1>

                </div>
            </div>
        </div>
    </section>


    <!-- Features Section -->
    <section class="ftco-section" id="features-section">

        <div class="container">

            <!-- Section Heading -->
            <div class="row justify-content-center mb-5 pb-3">

                <div class="col-md-7 heading-section text-center ftco-animate">

                    <span class="subheading">What We Offer</span>

                    <h2 class="mb-4">
                        Everything You Need to Manage Your Projects
                    </h2>

                    <p>
                        Nirmanic brings shareholder management, investment
                        tracking, financial operations and construction
                        management together in one centralized platform.
                    </p>

                </div>

            </div>


            <!-- Feature Cards -->
            <div class="row">
                <!-- Feature 1 -->
                <div class="col-md-4 d-flex">
                    <div class="services-wrap feature-card ftco-animate">
                        <div class="img" style="background-image: url('/assets/images/services-1.jpg');"></div>
                        <div class="text">
                            <div class="icon"><span class="fa fa-users"></span></div>
                            <h2>Shareholder Management</h2>
                            <p>Manage shareholder profiles, ownership information, share allocation and investment records efficiently.</p>
                            <a href="/shareholder" class="btn-custom">Learn More</a>
                        </div>
                    </div>
                </div>
                <!-- Feature 2 -->
                <div class="col-md-4 d-flex">
                    <div class="services-wrap feature-card ftco-animate">
                        <div class="img" style="background-image: url('/assets/images/services-2.jpg');"></div>
                        <div class="text">
                            <div class="icon"><span class="fa fa-pie-chart"></span></div>
                            <h2>Investment Tracking</h2>
                            <p>Monitor shareholder contributions, project investments and individual share values with ease.</p>
                            <a href="/contact" class="btn-custom">Learn More</a>
                        </div>
                    </div>
                </div>
                <!-- Feature 3 -->
                <div class="col-md-4 d-flex">
                    <div class="services-wrap feature-card ftco-animate">
                        <div class="img" style="background-image: url('/assets/images/services-3.jpg');"></div>
                        <div class="text">
                            <div class="icon"><span class="fa fa-calendar-check-o"></span></div>
                            <h2>Installment Management</h2>
                            <p>Manage installment schedules, payment collection, pending dues and shareholder payment history.</p>
                            <router-link to="/installments" class="btn-custom">Learn More</router-link>
                        </div>
                    </div>
                </div>
                <!-- Feature 4 -->
                <div class="col-md-4 d-flex">
                    <div class="services-wrap feature-card ftco-animate">
                        <div class="img" style="background-image: url('/assets/images/services-4.jpg');"></div>
                        <div class="text">
                            <div class="icon"><span class="fa fa-money"></span></div>
                            <h2>Financial Management</h2>
                            <p>Track project income, construction expenses, transactions and financial activities in one place.</p>
                            <a href="/contact" class="btn-custom">Learn More</a>
                        </div>
                    </div>
                </div>
                <!-- Feature 5 -->
                <div class="col-md-4 d-flex">
                    <div class="services-wrap feature-card ftco-animate">
                        <div class="img" style="background-image: url('/assets/images/services-5.jpg');"></div>
                        <div class="text">
                            <div class="icon"><span class="fa fa-building"></span></div>
                            <h2>Construction Management</h2>
                            <p>Organize building development, monitor construction progress and manage project operations.</p>
                            <a href="/contact" class="btn-custom">Learn More</a>
                        </div>
                    </div>
                </div>
                <!-- Feature 6 -->
                <div class="col-md-4 d-flex">
                    <div class="services-wrap feature-card ftco-animate">
                        <div class="img" style="background-image: url('/assets/images/services-6.jpg');"></div>
                        <div class="text">
                            <div class="icon"><span class="fa fa-line-chart"></span></div>
                            <h2>Reports & Analytics</h2>
                            <p>Analyze investments, payment collections, project expenses and financial performance through reports.</p>
                            <a href="/contact" class="btn-custom">Learn More</a>
                        </div>
                    </div>
                </div>
                <!-- Feature 7 -->
                <div class="col-md-4 d-flex">
                    <div class="services-wrap feature-card ftco-animate">
                        <div class="img" style="background-image: url('/assets/images/project-1.jpg');"></div>
                        <div class="text">
                            <div class="icon"><span class="fa fa-home"></span></div>
                            <h2>Project Management</h2>
                            <p>Manage building projects, project details, budgets and development activities centrally.</p>
                            <a href="/contact" class="btn-custom">Learn More</a>
                        </div>
                    </div>
                </div>
                <!-- Feature 8 -->
                <div class="col-md-4 d-flex">
                    <div class="services-wrap feature-card ftco-animate">
                        <div class="img" style="background-image: url('/assets/images/project-2.jpg');"></div>
                        <div class="text">
                            <div class="icon"><span class="fa fa-credit-card"></span></div>
                            <h2>Payment Transparency</h2>
                            <p>Maintain transparent payment records and track shareholder contributions and transactions.</p>
                            <a href="/contact" class="btn-custom">Learn More</a>
                        </div>
                    </div>
                </div>
                <!-- Feature 9 -->
                <div class="col-md-4 d-flex">
                    <div class="services-wrap feature-card ftco-animate">
                        <div class="img" style="background-image: url('/assets/images/project-3.jpg');"></div>
                        <div class="text">
                            <div class="icon"><span class="fa fa-dashboard"></span></div>
                            <h2>Centralized Management</h2>
                            <p>Bring shareholder, investment and construction information together for easier management.</p>
                            <a href="/contact" class="btn-custom">Learn More</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>


    <!-- Call To Action -->
    <section class="ftco-intro">

        <div class="container">

            <div class="row justify-content-center">

                <div class="col-md-12 text-center">

                    <div class="img"
                        style="background-image: url('/assets/images/bg_2.jpg');">

                        <div class="overlay"></div>

                        <h2>Build Smarter with Nirmanic</h2>

                        <p>
                            Simplify investment management and bring every
                            stage of your construction project under control.
                        </p>

                        <p class="mb-0">
                            <router-link to="/contact"
                                class="btn btn-primary px-4 py-3">
                                Message Us
                            </router-link>
                        </p>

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

export default {
    name: 'FeaturePage',
    components: {
        HeaderComponent,
        NavComponent,
        FooterComponent
    },

    mounted() {
        const script = document.createElement('script')
        script.src = '/assets/js/main.js'
        document.body.appendChild(script)
    }

}
</script>


<style scoped>

/* Features Section */

#features-section {
    padding: 100px 0;
}

#features-section .row > .col-md-4 {
    margin-bottom: 30px;
}

#features-section .heading-section .subheading {
    color: #fc5e28;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 2px;
}


/* Feature Card */

#features-section .feature-card {
    width: 100%;
    background: #ffffff;
    border: 1px solid #eeeeee;
    border-radius: 8px;
    margin-bottom: 0;
    display: flex;
    flex-direction: column;
    transition: all 0.3s ease;
}

#features-section .feature-card .img {
    height: 190px;
    background-size: cover;
    background-position: center;
    flex-shrink: 0;
}

#features-section .feature-card .text {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px 18px 24px;
}


/* Card Hover */

#features-section .feature-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
    border-color: #fc5e28;
}


/* Feature Icon */

#features-section .feature-card .icon {
    width: 76px;
    height: 76px;
    background: #f0f5f9;
    color: #fc5e28;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: -58px auto 16px;
    flex-shrink: 0;
    transition: all 0.3s ease;
}

#features-section .feature-card .icon span {
    font-size: 30px;
}


/* Icon Hover */

#features-section .feature-card:hover .icon {
    background: #fc5e28;
    color: #ffffff;
}


/* Feature Title */

#features-section .feature-card h2 {
    min-height: 2.6em;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    font-weight: 600;
    color: #1b2b40;
    line-height: 1.3;
    margin-bottom: 12px;
}


/* Feature Description */

#features-section .feature-card p {
    flex: 1;
    color: #777777;
    font-size: 15px;
    line-height: 1.8;
    margin-bottom: 20px;
}

#features-section .feature-card .btn-custom {
    position: static;
    width: 100%;
    margin: auto 0 0;
}


/* Responsive */

@media (max-width: 767px) {

    #features-section {
        padding: 60px 0;
    }

    #features-section .feature-card {
        margin-bottom: 0;
    }

    #features-section .feature-card .img {
        height: 180px;
    }

}

</style>
