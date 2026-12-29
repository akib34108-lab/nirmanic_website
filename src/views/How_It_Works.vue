<template>
    <div>
        <HeaderComponent />
        <NavComponent />

        <section
            class="how-hero"
            style="background-image: url('/assets/images/bg_2.jpg');"
        >
            <div class="how-hero-overlay"></div>
            <div class="container how-hero-content">
                <h1>How Nirmanic Works</h1>
                <p>
                    Follow a project from its setup and public listing through
                    flat booking, installment payments and progress updates.
                </p>
                <p class="breadcrumbs">
                    <router-link to="/">Home</router-link>
                    <i class="fa fa-chevron-right" aria-hidden="true"></i>
                    <span>How It Works</span>
                </p>
            </div>
        </section>

        <main>
            <section id="how-it-works" class="workflow-section">
                <div class="container">
                    <div class="workflow-intro">
                        <span class="section-label">TWO CONNECTED PLATFORMS</span>
                        <h2>One connected project journey</h2>
                        <p>
                            The admin panel is where the project team manages
                            property, shareholder and payment records. The
                            website lets visitors explore projects and gives
                            linked shareholders access to their own bookings,
                            agreements and payment information.
                        </p>
                    </div>

                    <ol class="row workflow-grid list-unstyled">
                        <li
                            v-for="step in steps"
                            :key="step.number"
                            class="col-lg-4 col-md-6 mb-4"
                        >
                            <article class="workflow-card">
                                <div class="workflow-card-top">
                                    <span class="workflow-step">STEP {{ step.number }}</span>
                                    <span class="workflow-platform">{{ step.platform }}</span>
                                </div>
                                <div class="workflow-icon">
                                    <i :class="step.icon" aria-hidden="true"></i>
                                </div>
                                <h3>{{ step.title }}</h3>
                                <p>{{ step.description }}</p>
                            </article>
                        </li>
                    </ol>
                </div>
            </section>

            <section class="how-cta">
                <div class="container text-center">
                    <span class="section-label">START EXPLORING</span>
                    <h2>See the projects and connect with our team</h2>
                    <p>
                        Browse the project details available on the website,
                        or contact Nirmanic if you have questions about
                        shareholder access, bookings or payments.
                    </p>
                    <div class="how-cta-actions">
                        <router-link to="/projects" class="btn how-primary-btn">
                            Explore Projects
                        </router-link>
                        <router-link to="/contact" class="btn how-secondary-btn">
                            Contact Us
                        </router-link>
                    </div>
                </div>
            </section>
        </main>

        <FooterComponent />
    </div>
</template>

<script>
import FooterComponent from '@/components/FooterComponent.vue'
import HeaderComponent from '@/components/HeaderComponent.vue'
import NavComponent from '@/components/NavComponent.vue'

export default {
    name: 'HowItWorks',

    components: {
        FooterComponent,
        HeaderComponent,
        NavComponent
    },

    data() {
        return {
            steps: [
                {
                    number: '01',
                    icon: 'fa fa-building',
                    title: 'Set up the development',
                    description: 'The project team creates a project or site, then organizes its buildings, floors, flats and available facilities in the admin panel.'
                },
                {
                    number: '02',
                    icon: 'fa fa-line-chart',
                    title: 'Record project progress',
                    description: 'The team records project status, progress and milestones. When those details are available, visitors can review them on the project page.'
                },
                {
                    number: '03',
                    icon: 'fa fa-search',
                    title: 'Explore project details',
                    description: 'Visitors browse projects and view available details such as location, building and floor plans, facilities, flat availability and recorded milestones.'
                },
                {
                    number: '04',
                    icon: 'fa fa-user-plus',
                    title: 'Create shareholder access',
                    description: 'A user registers on the website. The project team links the account to the correct shareholder profile and grants Shareholder access before shareholder-only actions are available.'
                },
                {
                    number: '05',
                    icon: 'fa fa-home',
                    title: 'Book an available flat',
                    description: 'A signed-in shareholder selects an eligible flat, reviews its allocation, and submits the booking details, down payment and an available payment duration. The system creates the investment agreement and installment plan.'
                },
                {
                    number: '06',
                    icon: 'fa fa-file-text-o',
                    title: 'Manage agreements and installments',
                    description: 'The team manages investment agreements and installment records in the admin panel. Shareholders can review their own investment overview, agreements and installment schedule on the website.'
                },
                {
                    number: '07',
                    icon: 'fa fa-credit-card',
                    title: 'Submit an installment payment',
                    description: 'A shareholder submits a payment amount, chooses bank transfer or bKash, and enters the transaction reference. A submitted payment remains pending until it is reviewed.'
                },
                {
                    number: '08',
                    icon: 'fa fa-check-circle',
                    title: 'Review payments and receipts',
                    description: 'Authorized staff verify or reject submitted payments and can issue receipts. Verified payments update the shareholder’s paid and outstanding totals and appear in their payment history.'
                },
                {
                    number: '09',
                    icon: 'fa fa-comments',
                    title: 'Follow progress and get help',
                    description: 'Shareholders can revisit their project and payment information. For questions, use the contact form to reach the team; signed-in users can also ask Nira AI general questions about public project and site information.'
                }
            ]
        }
    },

    mounted() {
        const loader = document.getElementById('ftco-loader')
        if (loader) {
            loader.classList.remove('show')
        }
    }
}
</script>

<style scoped>
.how-hero {
    position: relative;
    display: flex;
    align-items: center;
    min-height: 390px;
    padding: 70px 0;
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
}

.how-hero-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgba(20, 28, 38, .88), rgba(20, 28, 38, .52));
}

.how-hero-content {
    position: relative;
    z-index: 1;
    color: #fff;
}

.breadcrumbs {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 22px;
    color: rgba(255, 255, 255, .8);
    font-size: 13px;
}

.breadcrumbs a {
    color: #fff;
}

.how-eyebrow,
.section-label {
    display: inline-block;
    color: #fc5e28;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 1.5px;
}

.how-hero h1 {
    margin: 10px 0 14px;
    color: #fff;
    font-size: 42px;
    font-weight: 800;
}

.how-hero-content > p:last-child {
    max-width: 700px;
    margin: 0;
    color: rgba(255, 255, 255, .88);
    font-size: 16px;
    line-height: 1.8;
}

.workflow-section {
    padding: 85px 0 65px;
    background: #f7f8fa;
}

.workflow-intro {
    max-width: 800px;
    margin: 0 auto 48px;
    text-align: center;
}

.workflow-intro h2 {
    margin: 12px 0;
    color: #1b2b40;
    font-size: 32px;
    font-weight: 800;
}

.workflow-intro p {
    margin: 0;
    color: #6f7782;
    font-size: 15px;
    line-height: 1.8;
}

.workflow-card {
    height: 100%;
    padding: 28px 25px;
    border: 1px solid #e8ebef;
    border-radius: 8px;
    background: #fff;
    box-shadow: 0 5px 22px rgba(27, 43, 64, .04);
    transition: transform .2s ease, box-shadow .2s ease;
}

.workflow-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(27, 43, 64, .1);
}

.workflow-card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.workflow-step {
    color: #b6bdc7;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1px;
}

.workflow-platform {
    color: #fc5e28;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: .7px;
    text-align: right;
}

.workflow-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 58px;
    height: 58px;
    margin: 10px 0 18px;
    border-radius: 50%;
    background: #fff0e9;
    color: #fc5e28;
    font-size: 23px;
}

.workflow-card h3 {
    margin-bottom: 12px;
    color: #1b2b40;
    font-size: 18px;
    font-weight: 700;
}

.workflow-card p {
    margin: 0;
    color: #737b86;
    font-size: 14px;
    line-height: 1.75;
}

.how-cta {
    padding: 75px 20px;
    background: #1b2b40;
}

.how-cta h2 {
    margin: 12px auto;
    color: #fff;
    font-size: 30px;
    font-weight: 800;
}

.how-cta p {
    max-width: 700px;
    margin: 0 auto;
    color: rgba(255, 255, 255, .78);
    line-height: 1.8;
}

.how-cta-actions {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 25px;
}

.how-primary-btn,
.how-secondary-btn {
    padding: 12px 22px;
    border: 1px solid #fc5e28;
    border-radius: 4px;
    font-weight: 700;
}

.how-primary-btn {
    background: #fc5e28;
    color: #fff;
}

.how-primary-btn:hover {
    background: #e94e1c;
    border-color: #e94e1c;
    color: #fff;
}

.how-secondary-btn {
    background: transparent;
    color: #fff;
}

.how-secondary-btn:hover {
    background: #fff;
    color: #1b2b40;
}

@media (max-width: 767px) {
    .how-hero {
        min-height: 320px;
        padding: 55px 0;
    }

    .how-hero h1 {
        font-size: 34px;
    }

    .workflow-section {
        padding: 60px 0 40px;
    }

    .workflow-intro h2,
    .how-cta h2 {
        font-size: 26px;
    }

    .workflow-card {
        padding: 24px 20px;
    }
}
</style>
