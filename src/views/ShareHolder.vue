<template>
    <div>
        <HeaderComponent />
        <NavComponent />

        <!-- Hero Section -->
        <section
            class="shareholder-hero"
            style="background-image: url('/assets/images/about.jpg');"
        >
            <div class="hero-overlay"></div>

            <div class="container">
                <div class="hero-content">
                    <span class="hero-tag">NIRMANIC SHAREHOLDER PROGRAM</span>

                    <h1>
                        Build Your Future With
                        <span>Real Estate Ownership</span>
                    </h1>

                    <p>
                        Become a part of our real estate projects.
                        Explore ownership opportunities, stay connected
                        with project progress and manage your investment
                        with confidence.
                    </p>

                    <div class="hero-buttons">
                        <router-link to="/projects" class="btn hero-btn">
                            Explore Our Projects
                        </router-link>

                        <a href="#shareholder-benefits" class="btn outline-btn">
                            Learn More
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Introduction -->
        <section class="intro-section">
            <div class="container">
                <div class="row align-items-center">

                    <div class="col-lg-6 mb-4 mb-lg-0">
                        <div class="intro-image">
                            <img
                                src="/assets/images/project-3.jpg"
                                alt="NIRMANIC Real Estate Project"
                            >
                            <div class="image-caption">
                                <h4>Building More Than Properties</h4>
                                <p>Creating lasting ownership opportunities.</p>
                            </div>
                        </div>
                    </div>

                    <div class="col-lg-6">
                        <div class="section-heading">
                            <span class="section-label">BECOME A SHAREHOLDER</span>

                            <h2>
                                Be Part of Something
                                <span>Built to Last</span>
                            </h2>

                            <p>
                                At NIRMANIC, we believe real estate ownership
                                should be transparent, organized and accessible.
                                Our shareholder program provides an opportunity
                                to participate in selected property development
                                projects under clearly defined agreements.
                            </p>

                            <p>
                                From investment agreements to project updates
                                and payment records, we aim to make your
                                shareholder journey organized and convenient.
                            </p>

                            <router-link to="/projects" class="text-link">
                                Discover Our Projects
                                <i class="fa fa-arrow-right"></i>
                            </router-link>
                        </div>
                    </div>

                </div>
            </div>
        </section>

        <div class="container shareholder-tab-container">
            <div class="shareholder-tabs"
                 role="tablist"
                 aria-label="Shareholder information">
                <button id="shareholder-tab-why"
                        ref="whyNirmanicTab"
                        type="button"
                        role="tab"
                        class="shareholder-tab"
                        aria-controls="shareholder-benefits"
                        :aria-selected="activeShareholderTab === 'why'"
                        :tabindex="activeShareholderTab === 'why' ? 0 : -1"
                        @click="selectShareholderTab('why')"
                        @keydown="handleShareholderTabKeydown($event, 'why')">
                    <i class="fa fa-question-circle mr-2" aria-hidden="true"></i>
                    WHY NIRMANIC?
                </button>
                <button id="shareholder-tab-services"
                        ref="shareholderServicesTab"
                        type="button"
                        role="tab"
                        class="shareholder-tab"
                        aria-controls="shareholder-panel-services"
                        :aria-selected="activeShareholderTab === 'services'"
                        :tabindex="activeShareholderTab === 'services' ? 0 : -1"
                        @click="selectShareholderTab('services')"
                        @keydown="handleShareholderTabKeydown($event, 'services')">
                    <i class="fa fa-cogs mr-2" aria-hidden="true"></i>
                    SHAREHOLDER SERVICES
                </button>
                <button id="shareholder-tab-started"
                        ref="gettingStartedTab"
                        type="button"
                        role="tab"
                        class="shareholder-tab"
                        aria-controls="shareholder-panel-started"
                        :aria-selected="activeShareholderTab === 'started'"
                        :tabindex="activeShareholderTab === 'started' ? 0 : -1"
                        @click="selectShareholderTab('started')"
                        @keydown="handleShareholderTabKeydown($event, 'started')">
                    <i class="fa fa-road mr-2" aria-hidden="true"></i>
                    GETTING STARTED
                </button>
            </div>
        </div>

        <!-- Benefits -->
        <section id="shareholder-benefits"
                 v-show="activeShareholderTab === 'why'"
                 class="benefits-section shareholder-tab-panel"
                 role="tabpanel"
                 tabindex="0"
                 aria-labelledby="shareholder-tab-why">
            <div class="container">

                <div class="section-title text-center">
                    <span class="section-label">WHY NIRMANIC?</span>
                    <h2>Why Become a Shareholder?</h2>
                    <p>
                        More than an investment process, a structured
                        approach to real estate ownership.
                    </p>
                </div>

                <div class="row">

                    <div
                        class="col-lg-4 col-md-6 mb-4"
                        v-for="(benefit, index) in benefits"
                        :key="index"
                    >
                        <div class="benefit-card">
                            <div class="benefit-icon">
                                <i :class="benefit.icon"></i>
                            </div>

                            <h4>{{ benefit.title }}</h4>

                            <p>{{ benefit.description }}</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>

        <!-- Facilities -->
        <section id="shareholder-panel-services"
                 v-show="activeShareholderTab === 'services'"
                 class="facilities-section shareholder-tab-panel"
                 role="tabpanel"
                 tabindex="0"
                 aria-labelledby="shareholder-tab-services">
            <div class="container">

                <div class="section-title text-center">
                    <span class="section-label">SHAREHOLDER SERVICES</span>
                    <h2>Facilities You Will Enjoy</h2>
                    <p>
                        Access important information and manage your
                        shareholder activities from one place.
                    </p>
                </div>

                <div class="row">

                    <div
                        class="col-lg-4 col-md-6 mb-4"
                        v-for="(facility, index) in facilities"
                        :key="index"
                    >
                        <router-link
                            v-if="facility.link"
                            :to="facility.link"
                            class="facility-card clickable-card"
                        >
                            <div class="facility-icon">
                                <i :class="facility.icon"></i>
                            </div>

                            <div>
                                <h4>{{ facility.title }}</h4>
                                <p>{{ facility.description }}</p>
                                <span v-if="facility.actionLabel" class="facility-action-label">
                                    {{ facility.actionLabel }}
                                </span>
                            </div>
                        </router-link>

                        <button
                            v-else-if="facility.action === 'investment-overview'"
                            class="facility-card clickable-card investment-overview-button"
                            type="button"
                            :aria-expanded="showInvestmentOverview"
                            aria-controls="shareholder-investment-overview"
                            @click="toggleInvestmentOverview"
                        >
                            <div class="facility-icon">
                                <i :class="facility.icon"></i>
                            </div>

                            <div>
                                <h4>{{ facility.title }}</h4>
                                <p>{{ facility.description }}</p>
                                <span class="facility-action-label">
                                    {{ showInvestmentOverview ? 'Hide Overview' : 'View Overview' }}
                                </span>
                            </div>
                        </button>

                        <div v-else class="facility-card">
                            <div class="facility-icon">
                                <i :class="facility.icon"></i>
                            </div>

                            <div>
                                <h4>{{ facility.title }}</h4>
                                <p>{{ facility.description }}</p>
                            </div>
                        </div>
                    </div>

                </div>

                <section
                    v-if="showInvestmentOverview"
                    ref="investmentOverviewPanel"
                    id="shareholder-investment-overview"
                    class="investment-overview-panel"
                    aria-labelledby="investment-overview-title"
                >
                    <div class="investment-overview-heading">
                        <div>
                            <span class="section-label">YOUR INVESTMENT</span>
                            <h3 id="investment-overview-title">Investment Overview</h3>
                        </div>
                        <button
                            class="investment-overview-close"
                            type="button"
                            aria-label="Hide investment overview"
                            @click="toggleInvestmentOverview"
                        >
                            <i class="fa fa-times" aria-hidden="true"></i>
                        </button>
                    </div>

                    <p v-if="investmentOverviewLoading" class="investment-overview-state" role="status">
                        Loading your investment overview...
                    </p>

                    <div v-else-if="investmentOverviewError" class="investment-overview-state investment-overview-error" role="alert">
                        <p>{{ investmentOverviewError }}</p>
                        <button class="investment-overview-retry" type="button" @click="loadInvestmentOverview">
                            Try Again
                        </button>
                    </div>

                    <div v-else-if="investmentOverview" class="investment-summary-grid">
                        <article class="investment-summary-card">
                            <span>Total Investment</span>
                            <strong>{{ formatCurrency(investmentOverview.total_investment) }}</strong>
                        </article>
                        <article class="investment-summary-card">
                            <span>Total Paid</span>
                            <strong>{{ formatCurrency(investmentOverview.total_paid) }}</strong>
                        </article>
                        <article class="investment-summary-card">
                            <span>Outstanding Balance</span>
                            <strong>{{ formatCurrency(investmentOverview.outstanding_due) }}</strong>
                        </article>
                    </div>
                </section>
            </div>
        </section>

        <!-- Process -->
        <section id="shareholder-panel-started"
                 v-show="activeShareholderTab === 'started'"
                 class="process-section shareholder-tab-panel"
                 role="tabpanel"
                 tabindex="0"
                 aria-labelledby="shareholder-tab-started">
            <div class="container">

                <div class="section-title text-center">
                    <span class="section-label">GETTING STARTED</span>
                    <h2>How to Become a Shareholder?</h2>
                    <p>
                        A simple overview of the shareholder journey.
                        Final terms depend on the selected project and agreement.
                    </p>
                </div>

                <div class="row">

                    <div
                        class="col-lg-3 col-md-6 mb-4"
                        v-for="(step, index) in steps"
                        :key="index"
                    >
                        <div class="process-card">

                            <div class="step-number">
                                {{ step.number }}
                            </div>

                            <h4>{{ step.title }}</h4>
                            <p>{{ step.description }}</p>

                        </div>
                    </div>

                </div>
            </div>
        </section>

        <!-- CTA -->
        <section class="shareholder-cta">
            <div class="container text-center">

                <span>YOUR REAL ESTATE JOURNEY STARTS HERE</span>

                <h2>Ready to Become a NIRMANIC Shareholder?</h2>

                <p>
                    Explore our available projects and discover
                    ownership opportunities that match your goals.
                </p>

                <div class="cta-buttons">
                    <router-link to="/projects" class="btn cta-primary">
                        Explore Projects
                    </router-link>

                    <router-link to="/contact" class="btn cta-outline">
                        Contact Our Team
                    </router-link>
                </div>

            </div>
        </section>

        <FooterComponent />
    </div>
</template>

<script>
import api from '@/api';
import HeaderComponent from '@/components/HeaderComponent.vue';
import NavComponent from '@/components/NavComponent.vue';
import FooterComponent from '@/components/FooterComponent.vue';

export default {
    name: 'ShareholderPage',

    components: {
        HeaderComponent,
        NavComponent,
        FooterComponent
    },

    data() {
        return {
            activeShareholderTab: 'why',
            showInvestmentOverview: false,
            investmentOverview: null,
            investmentOverviewLoading: false,
            investmentOverviewError: '',

            benefits: [
                {
                    icon: 'fa fa-building',
                    title: 'Real Estate Ownership',
                    description: 'Explore opportunities to participate in selected real estate development projects through structured ownership agreements.'
                },
                {
                    icon: 'fa fa-eye',
                    title: 'Project Transparency',
                    description: 'Stay informed about project progress, important updates and relevant development activities.'
                },
                {
                    icon: 'fa fa-line-chart',
                    title: 'Investment Tracking',
                    description: 'Keep track of your investment details, installment schedules and payment records.'
                },
                {
                    icon: 'fa fa-file-text-o',
                    title: 'Document Access',
                    description: 'Access your investment agreements, important documents and shareholder information.'
                },
                {
                    icon: 'fa fa-users',
                    title: 'Professional Management',
                    description: 'Benefit from an organized management process and dedicated communication with our team.'
                },
                {
                    icon: 'fa fa-handshake-o',
                    title: 'Long-Term Partnership',
                    description: 'Build a relationship with a real estate development company focused on responsible project management.'
                }
            ],

            facilities: [
                {
                    icon: 'fa fa-user-circle',
                    title: 'Personal Shareholder Profile',
                    description: 'View and manage your personal shareholder information.',
                    link: '/shareholder-details',
                    actionLabel: 'View Profile'
                },
                {
                    icon: 'fa fa-money',
                    title: 'Investment Overview',
                    description: 'View your total investment amount and outstanding balance.',
                    action: 'investment-overview'
                },
                {
                    icon: 'fa fa-calendar',
                    title: 'Installment Schedule',
                    description: 'Check upcoming installment dates and payment status.',
                    link: '/shareholder/installments',
                    actionLabel: 'View Schedule'
                },
                {
                    icon: 'fa fa-file-text-o',
                    title: 'Payment History',
                    description: 'Review payment records and access available receipts.',
                    link: '/shareholder/payment-history',
                    actionLabel: 'View History'
                },
                {
                    icon: 'fa fa-bar-chart',
                    title: 'Project Progress',
                    description: 'Stay updated with the progress of your associated projects.',
                    link: '/shareholder/project-progress',
                    actionLabel: 'View Progress'
                },
                {
                    icon: 'fa fa-file-text-o',
                    title: 'Agreement & Documents',
                    description: 'Access your investment agreements and available documents.',
                    link: '/shareholder/agreements-documents',
                    actionLabel: 'View Agreements'
                },
                {
                    icon: 'fa fa-home',
                    title: 'Flat Allocation Details',
                    description: 'View the flats and allocation details linked to your account.',
                    link: '/shareholder/flat-allocation',
                    actionLabel: 'View Allocations'
                },
                {
                    icon: 'fa fa-bell',
                    title: 'Important Notices',
                    description: 'Read important notices and updates sent to your account.',
                    link: '/shareholder/important-notices',
                    actionLabel: 'View Notices'
                },
                {
                    icon: 'fa fa-phone',
                    title: 'Dedicated Support',
                    description: 'Contact our team for assistance with shareholder matters.',
                    link: '/contact',
                    actionLabel: 'Contact Us'
                }
            ],

            steps: [
                {
                    number: '01',
                    title: 'Explore Projects',
                    description: 'Browse available NIRMANIC real estate projects.'
                },
                {
                    number: '02',
                    title: 'Choose Opportunity',
                    description: 'Discuss available flats and ownership opportunities with our team.'
                },
                {
                    number: '03',
                    title: 'Agreement & Investment',
                    description: 'Review and complete the applicable agreement and payment process.'
                },
                {
                    number: '04',
                    title: 'Track Your Progress',
                    description: 'Access your shareholder account to review project and investment information.'
                }
            ]
        };
    },

    methods: {
        selectShareholderTab(tab) {
            this.activeShareholderTab = tab;
        },

        handleShareholderTabKeydown(event, currentTab) {
            const tabs = ['why', 'services', 'started'];
            const currentIndex = tabs.indexOf(currentTab);
            let nextIndex = currentIndex;

            if (event.key === 'ArrowRight') {
                nextIndex = (currentIndex + 1) % tabs.length;
            } else if (event.key === 'ArrowLeft') {
                nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
            } else if (event.key === 'Home') {
                nextIndex = 0;
            } else if (event.key === 'End') {
                nextIndex = tabs.length - 1;
            } else {
                return;
            }

            event.preventDefault();
            this.activeShareholderTab = tabs[nextIndex];
            const tabRefs = {
                why: 'whyNirmanicTab',
                services: 'shareholderServicesTab',
                started: 'gettingStartedTab'
            };
            this.$nextTick(() => this.$refs[tabRefs[tabs[nextIndex]]]?.focus());
        },

        async toggleInvestmentOverview() {
            if (this.showInvestmentOverview) {
                this.showInvestmentOverview = false;
                return;
            }

            const token = localStorage.getItem('auth_token')
                || sessionStorage.getItem('auth_token');

            if (!token) {
                this.$router.push({
                    path: '/login',
                    query: { redirect: '/shareholder' }
                });
                return;
            }

            this.showInvestmentOverview = true;
            await this.$nextTick();
            this.$refs.investmentOverviewPanel?.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
            await this.loadInvestmentOverview();
        },

        async loadInvestmentOverview() {
            this.investmentOverviewLoading = true;
            this.investmentOverviewError = '';

            try {
                const response = await api.get('/shareholder/investment-overview');
                const summary = response.data?.data?.summary;

                if (
                    !summary
                    || summary.total_investment === undefined
                    || summary.total_paid === undefined
                    || summary.outstanding_due === undefined
                ) {
                    throw new Error('The investment overview response is incomplete.');
                }

                this.investmentOverview = summary;
            } catch (error) {
                if (error.response?.status === 401) {
                    localStorage.removeItem('auth_token');
                    sessionStorage.removeItem('auth_token');
                    localStorage.removeItem('auth_user');
                    sessionStorage.removeItem('auth_user');
                    window.dispatchEvent(new Event('auth-changed'));
                    this.$router.replace({
                        path: '/login',
                        query: { redirect: '/shareholder' }
                    });
                    this.showInvestmentOverview = false;
                } else {
                    this.investmentOverviewError = error.response?.data?.message
                        || error.message
                        || 'Unable to load your investment overview. Please try again.';
                }
            } finally {
                this.investmentOverviewLoading = false;
            }
        },

        formatCurrency(value) {
            const amount = Number(value);
            if (!Number.isFinite(amount)) {
                return '—';
            }

            return new Intl.NumberFormat('en-BD', {
                style: 'currency',
                currency: 'BDT',
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }).format(amount);
        }
    },

    mounted() {
        const loader = document.getElementById('ftco-loader');

        if (loader) {
            loader.classList.remove('show');
        }
    }
};
</script>

<style scoped>
/* Hero */

.shareholder-hero {
    position: relative;
    min-height: 580px;
    display: flex;
    align-items: center;
    background-size: cover;
    background-position: center;
}

.hero-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
        90deg,
        rgba(0,0,0,.86),
        rgba(0,0,0,.55)
    );
}

.hero-content {
    position: relative;
    z-index: 1;
    max-width: 720px;
    padding: 100px 0;
}

.hero-tag,
.section-label {
    display: inline-block;
    color: #fd5f00;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 2px;
    margin-bottom: 18px;
}

.hero-content h1 {
    color: #fff;
    font-size: 49px;
    line-height: 1.25;
    font-weight: 800;
    margin-bottom: 25px;
}

.hero-content h1 span {
    display: block;
    color: #fd5f00;
}

.hero-content p {
    color: rgba(255,255,255,.85);
    font-size: 16px;
    line-height: 1.9;
    max-width: 620px;
}

.hero-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 35px;
}

.hero-btn,
.cta-primary {
    background: #fd5f00;
    border: 1px solid #fd5f00;
    color: #fff;
    padding: 14px 25px;
    font-weight: 700;
    border-radius: 3px;
}

.hero-btn:hover,
.cta-primary:hover {
    background: #e65300;
    border-color: #e65300;
    color: #fff;
}

.outline-btn,
.cta-outline {
    border: 1px solid #fff;
    color: #fff;
    padding: 14px 25px;
    font-weight: 700;
    border-radius: 3px;
}

.outline-btn:hover,
.cta-outline:hover {
    background: #fff;
    color: #222;
}

/* Common */

.shareholder-tab-container {
    margin-top: -20px;
    margin-bottom: 12px;
}

.shareholder-tabs {
    display: flex;
    overflow-x: auto;
    border-bottom: 1px solid #e8ebef;
}

.shareholder-tab {
    flex: 1 0 220px;
    padding: 15px 20px;
    border: 0;
    border-bottom: 3px solid transparent;
    background: #f7f8fa;
    color: #555;
    font-weight: 700;
    text-align: center;
    white-space: nowrap;
}

.shareholder-tab:hover {
    color: #fd5f00;
}

.shareholder-tab[aria-selected="true"] {
    border-bottom-color: #fd5f00;
    background: #fff;
    color: #fd5f00;
}

.shareholder-tab:focus-visible,
.shareholder-tab-panel:focus-visible {
    outline: 2px solid #fd5f00;
    outline-offset: 2px;
}

.shareholder-tab-panel {
    min-height: 120px;
}

.intro-section,
.benefits-section,
.facilities-section,
.process-section {
    padding: 90px 0;
}

.section-title {
    max-width: 720px;
    margin: 0 auto 55px;
}

.section-title h2,
.section-heading h2 {
    color: #222;
    font-size: 34px;
    font-weight: 800;
    margin-bottom: 18px;
}

.section-title p,
.section-heading p {
    color: #777;
    font-size: 15px;
    line-height: 1.9;
}

.section-heading h2 span {
    color: #fd5f00;
}

/* Introduction */

.intro-image {
    position: relative;
    height: 420px;
    overflow: hidden;
    border-radius: 5px;
}

.intro-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.image-caption {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 30px;
    color: #fff;
    background: linear-gradient(transparent, rgba(0,0,0,.85));
}

.image-caption h4 {
    color: #fff;
    font-weight: 700;
}

.image-caption p {
    margin: 0;
    color: #ddd;
}

.text-link {
    display: inline-block;
    color: #fd5f00;
    font-weight: 700;
    margin-top: 12px;
}

.text-link i {
    margin-left: 8px;
}

/* Benefits */

.benefits-section {
    background: #f7f8fa;
}

.benefit-card {
    background: #fff;
    padding: 35px 28px;
    min-height: 250px;
    height: 100%;
    border-radius: 5px;
    box-shadow: 0 5px 25px rgba(0,0,0,.04);
    transition: .3s;
}

.benefit-card:hover,
.facility-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 30px rgba(0,0,0,.09);
}

.benefit-icon,
.facility-icon {
    width: 58px;
    height: 58px;
    background: rgba(253,95,0,.10);
    color: #fd5f00;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 23px;
    border-radius: 5px;
    margin-bottom: 22px;
}

.benefit-card h4,
.facility-card h4,
.process-card h4 {
    color: #222;
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 13px;
}

.benefit-card p,
.facility-card p,
.process-card p {
    color: #888;
    font-size: 14px;
    line-height: 1.8;
    margin: 0;
}

/* Facilities */

.clickable-card {
    text-decoration: none;
    cursor: pointer;
}

.clickable-card:hover {
    text-decoration: none;
}

.facility-card {
    display: flex;
    gap: 20px;
    padding: 27px 22px;
    min-height: 165px;
    height: 100%;
    background: #fff;
    border: 1px solid #eee;
    border-radius: 5px;
    transition: .3s;
}

.facility-icon {
    flex-shrink: 0;
    margin-bottom: 0;
}

.facility-card h4 {
    font-size: 16px;
}

.investment-overview-button {
    width: 100%;
    color: inherit;
    font-family: inherit;
    text-align: left;
}

.investment-overview-button:focus-visible,
.investment-overview-close:focus-visible,
.investment-overview-retry:focus-visible {
    outline: 3px solid rgba(253, 95, 0, .35);
    outline-offset: 3px;
}

.facility-action-label {
    display: inline-block;
    margin-top: 12px;
    color: #fd5f00;
    font-size: 12px;
    font-weight: 700;
}

.investment-overview-panel {
    margin-top: 18px;
    padding: 28px;
    background: #fff;
    border: 1px solid #eee;
    border-radius: 5px;
    box-shadow: 0 5px 25px rgba(0, 0, 0, .05);
}

.investment-overview-heading {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 20px;
}

.investment-overview-heading .section-label {
    margin-bottom: 8px;
}

.investment-overview-heading h3 {
    margin: 0;
    color: #222;
    font-size: 24px;
    font-weight: 800;
}

.investment-overview-close,
.investment-overview-retry {
    border: 1px solid #ddd;
    border-radius: 4px;
    padding: 8px 12px;
    background: #fff;
    color: #555;
    font-weight: 600;
    cursor: pointer;
}

.investment-overview-state {
    margin: 0;
    color: #666;
}

.investment-overview-error p {
    margin-bottom: 12px;
    color: #b02a37;
}

.investment-summary-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
}

.investment-summary-card {
    display: grid;
    gap: 10px;
    padding: 22px;
    border: 1px solid #eee;
    border-radius: 5px;
    background: #fafafa;
}

.investment-summary-card span {
    color: #777;
    font-size: 13px;
}

.investment-summary-card strong {
    color: #222;
    font-size: 21px;
    font-weight: 800;
}

/* Process */

.process-section {
    background: #f7f8fa;
}

.process-card {
    position: relative;
    padding: 30px 25px;
    background: #fff;
    border-radius: 5px;
    height: 100%;
    min-height: 220px;
    box-shadow: 0 5px 20px rgba(0,0,0,.04);
}

.step-number {
    font-size: 38px;
    color: #fd5f00;
    font-weight: 800;
    margin-bottom: 20px;
}

/* CTA */

.shareholder-cta {
    padding: 85px 20px;
    background: #222;
}

.shareholder-cta span {
    color: #fd5f00;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 2px;
}

.shareholder-cta h2 {
    color: #fff;
    font-size: 35px;
    font-weight: 800;
    margin: 18px auto;
}

.shareholder-cta p {
    color: #bbb;
    max-width: 650px;
    margin: 0 auto;
    line-height: 1.8;
}

.cta-buttons {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 30px;
}

.cta-outline {
    border-color: #fd5f00;
    color: #fd5f00;
}

.cta-outline:hover {
    background: #fd5f00;
    color: #fff;
}

/* Responsive */

@media (max-width: 767px) {
    .shareholder-hero {
        min-height: 520px;
    }

    .hero-content {
        padding: 75px 15px;
    }

    .hero-content h1 {
        font-size: 34px;
    }

    .intro-section,
    .benefits-section,
    .facilities-section,
    .process-section {
        padding: 60px 0;
    }

    .section-title h2,
    .section-heading h2 {
        font-size: 27px;
    }

    .intro-image {
        height: 300px;
    }

    .shareholder-cta h2 {
        font-size: 27px;
    }

    .facility-card {
        min-height: auto;
    }

    .investment-overview-panel {
        padding: 20px 16px;
    }

    .investment-summary-grid {
        grid-template-columns: 1fr;
    }

    .investment-overview-heading h3 {
        font-size: 21px;
    }
}
</style>
