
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
                        <span>How It Works <i class="fa fa-chevron-right"></i></span>
                    </p>

                    <h1 class="mb-3 bread">How It Works</h1>

                </div>
            </div>
        </div>
    </section>


    <!-- Introduction Section -->
    <section class="ftco-section" id="how-it-works">

        <div class="container">

            <div class="row justify-content-center mb-5 pb-3">

                <div class="col-md-8 heading-section text-center ftco-animate">

                    <span class="subheading">Simple & Efficient Process</span>

                    <h2 class="mb-4">
                        How Nirmanic Works
                    </h2>

                    <p>
                        Nirmanic simplifies real estate investment and
                        construction management through an organized,
                        transparent and easy-to-follow process.
                        From project setup to progress monitoring,
                        everything stays connected in one platform.
                    </p>

                </div>

            </div>


            <!-- Steps -->
            <div class="row">

                <!-- Step 1 -->
                <div class="col-md-6 col-lg-4 d-flex">
                    <div class="step-card w-100 text-center ftco-animate">

                        <div class="step-number">01</div>

                        <div class="icon">
                            <i class="fa fa-building"></i>
                        </div>

                        <h3>Create Your Project</h3>

                        <p>
                            Start by setting up your building project.
                            Add essential project information, details
                            and other necessary records in Nirmanic.
                        </p>

                    </div>
                </div>


                <!-- Step 2 -->
                <div class="col-md-6 col-lg-4 d-flex">
                    <div class="step-card w-100 text-center ftco-animate">

                        <div class="step-number">02</div>

                        <div class="icon">
                            <i class="fa fa-users"></i>
                        </div>

                        <h3>Add Shareholders</h3>

                        <p>
                            Add shareholder information and organize
                            their ownership details to maintain a clear
                            record of everyone involved in the project.
                        </p>

                    </div>
                </div>


                <!-- Step 3 -->
                <div class="col-md-6 col-lg-4 d-flex">
                    <div class="step-card w-100 text-center ftco-animate">

                        <div class="step-number">03</div>

                        <div class="icon">
                            <i class="fa fa-pie-chart"></i>
                        </div>

                        <h3>Manage Investments</h3>

                        <p>
                            Record share purchases and shareholder
                            investments. Keep track of individual
                            contributions and overall project investment.
                        </p>

                    </div>
                </div>


                <!-- Step 4 -->
                <div class="col-md-6 col-lg-4 d-flex">
                    <div class="step-card w-100 text-center ftco-animate">

                        <div class="step-number">04</div>

                        <div class="icon">
                            <i class="fa fa-credit-card"></i>
                        </div>

                        <h3>Track Installments</h3>

                        <p>
                            Organize installment schedules, record
                            payments and monitor pending dues to
                            maintain accurate payment information.
                        </p>

                    </div>
                </div>


                <!-- Step 5 -->
                <div class="col-md-6 col-lg-4 d-flex">
                    <div class="step-card w-100 text-center ftco-animate">

                        <div class="step-number">05</div>

                        <div class="icon">
                            <i class="fa fa-cogs"></i>
                        </div>

                        <h3>Monitor Construction</h3>

                        <p>
                            Keep project development information
                            organized and monitor construction activities
                            and progress from one place.
                        </p>

                    </div>
                </div>


                <!-- Step 6 -->
                <div class="col-md-6 col-lg-4 d-flex">
                    <div class="step-card w-100 text-center ftco-animate">

                        <div class="step-number">06</div>

                        <div class="icon">
                            <i class="fa fa-bar-chart"></i>
                        </div>

                        <h3>Review Reports</h3>

                        <p>
                            Review investment records, payment details
                            and financial reports to get a clearer
                            understanding of your project.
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

                        <h2>Ready to Manage Your Project Smarter?</h2>

                        <p>
                            Bring your shareholders, investments and
                            construction activities together with Nirmanic.
                        </p>

                        <p class="mb-0">
                            <router-link to="/contact"
                                class="btn btn-primary px-4 py-3">
                                Get In Touch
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

    name: 'HowItWorks',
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

/* How It Works Section */

#how-it-works {
    padding: 100px 0;
}

#how-it-works .heading-section .subheading {
    color: #fc5e28;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 2px;
}


/* Step Card */

#how-it-works .step-card {
    background: #ffffff;
    border: 1px solid #eeeeee;
    border-radius: 8px;
    padding: 40px 25px;
    margin-bottom: 30px;
    min-height: 390px;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    transition: all 0.3s ease;
}


/* Card Hover */

#how-it-works .step-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
    border-color: #fc5e28;
}


/* Step Number */

#how-it-works .step-number {
    position: absolute;
    top: 15px;
    right: 20px;
    font-size: 24px;
    font-weight: 700;
    color: #e9edf1;
}


/* Step Icon */

#how-it-works .step-card .icon {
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

#how-it-works .step-card:hover .icon {
    background: #fc5e28;
    color: #ffffff;
}


/* Step Title */

#how-it-works .step-card h3 {
    font-size: 19px;
    font-weight: 600;
    color: #1b2b40;
    margin-bottom: 15px;
}


/* Step Description */

#how-it-works .step-card p {
    color: #777777;
    font-size: 15px;
    line-height: 1.8;
    margin-bottom: 0;
}


/* Responsive */

@media (max-width: 767px) {

    #how-it-works {
        padding: 60px 0;
    }

    #how-it-works .step-card {
        min-height: auto;
        padding: 35px 20px;
    }

}

</style>
