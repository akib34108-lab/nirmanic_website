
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
                <div class="col-md-6 col-lg-4 d-flex">
                    <div class="feature-card w-100 text-center ftco-animate">

                        <div class="icon">
                            <i class="fa fa-users"></i>
                        </div>

                        <h3>Shareholder Management</h3>

                        <p>
                            Manage shareholder profiles, ownership information,
                            share allocation and individual investment records
                            efficiently.
                        </p>

                    </div>
                </div>


                <!-- Feature 2 -->
                <div class="col-md-6 col-lg-4 d-flex">
                    <div class="feature-card w-100 text-center ftco-animate">

                        <div class="icon">
                            <i class="fa fa-pie-chart"></i>
                        </div>

                        <h3>Investment Tracking</h3>

                        <p>
                            Monitor shareholder contributions, total project
                            investments and individual share values through
                            organized records.
                        </p>

                    </div>
                </div>


                <!-- Feature 3 -->
                <div class="col-md-6 col-lg-4 d-flex">
                    <div class="feature-card w-100 text-center ftco-animate">

                        <div class="icon">
                            <i class="fa fa-calendar-check-o"></i>
                        </div>

                        <h3>Installment Management</h3>

                        <p>
                            Manage installment schedules, payment collection,
                            pending dues and payment history for every
                            shareholder.
                        </p>

                    </div>
                </div>


                <!-- Feature 4 -->
                <div class="col-md-6 col-lg-4 d-flex">
                    <div class="feature-card w-100 text-center ftco-animate">

                        <div class="icon">
                            <i class="fa fa-money"></i>
                        </div>

                        <h3>Financial Management</h3>

                        <p>
                            Keep track of project income, construction expenses,
                            transactions and overall financial activities
                            in one place.
                        </p>

                    </div>
                </div>


                <!-- Feature 5 -->
                <div class="col-md-6 col-lg-4 d-flex">
                    <div class="feature-card w-100 text-center ftco-animate">

                        <div class="icon">
                            <i class="fa fa-building"></i>
                        </div>

                        <h3>Construction Management</h3>

                        <p>
                            Organize building development activities, monitor
                            construction progress and manage project operations
                            efficiently.
                        </p>

                    </div>
                </div>


                <!-- Feature 6 -->
                <div class="col-md-6 col-lg-4 d-flex">
                    <div class="feature-card w-100 text-center ftco-animate">

                        <div class="icon">
                            <i class="fa fa-line-chart"></i>
                        </div>

                        <h3>Reports & Analytics</h3>

                        <p>
                            Get a clear overview of investments, installment
                            collections, project expenses and financial
                            performance through detailed reports.
                        </p>

                    </div>
                </div>


                <!-- Feature 7 -->
                <div class="col-md-6 col-lg-4 d-flex">
                    <div class="feature-card w-100 text-center ftco-animate">

                        <div class="icon">
                            <i class="fa fa-home"></i>
                        </div>

                        <h3>Project Management</h3>

                        <p>
                            Manage multiple building projects, project details,
                            budgets and development information from a
                            centralized platform.
                        </p>

                    </div>
                </div>


                <!-- Feature 8 -->
                <div class="col-md-6 col-lg-4 d-flex">
                    <div class="feature-card w-100 text-center ftco-animate">

                        <div class="icon">
                            <i class="fa fa-credit-card"></i>
                        </div>

                        <h3>Payment Transparency</h3>

                        <p>
                            Maintain organized payment records and provide
                            better visibility into shareholder contributions
                            and project financial activities.
                        </p>

                    </div>
                </div>


                <!-- Feature 9 -->
                <div class="col-md-6 col-lg-4 d-flex">
                    <div class="feature-card w-100 text-center ftco-animate">

                        <div class="icon">
                            <i class="fa fa-dashboard"></i>
                        </div>

                        <h3>Centralized Management</h3>

                        <p>
                            Bring important shareholder, investment and
                            construction information together for easier
                            monitoring and decision-making.
                        </p>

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
                                Contact Us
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

#features-section .heading-section .subheading {
    color: #fc5e28;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 2px;
}


/* Feature Card */

#features-section .feature-card {
    background: #ffffff;
    border: 1px solid #eeeeee;
    border-radius: 8px;
    padding: 40px 25px;
    margin-bottom: 30px;
    min-height: 320px;
    display: flex;
    flex-direction: column;
    align-items: center;
    transition: all 0.3s ease;
}


/* Card Hover */

#features-section .feature-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
    border-color: #fc5e28;
}


/* Feature Icon */

#features-section .feature-card .icon {
    width: 75px;
    height: 75px;
    background: #f0f5f9;
    color: #fc5e28;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 30px;
    margin-bottom: 25px;
    flex-shrink: 0;
    transition: all 0.3s ease;
}


/* Icon Hover */

#features-section .feature-card:hover .icon {
    background: #fc5e28;
    color: #ffffff;
}


/* Feature Title */

#features-section .feature-card h3 {
    font-size: 19px;
    font-weight: 600;
    color: #1b2b40;
    margin-bottom: 15px;
}


/* Feature Description */

#features-section .feature-card p {
    color: #777777;
    font-size: 15px;
    line-height: 1.8;
    margin-bottom: 0;
}


/* Responsive */

@media (max-width: 767px) {

    #features-section {
        padding: 60px 0;
    }

    #features-section .feature-card {
        min-height: auto;
        padding: 30px 20px;
    }

}

</style>
