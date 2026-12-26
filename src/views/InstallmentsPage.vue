<template>
    <div>
        <HeaderComponent />
        <NavComponent />

        <main class="installment-page">
            <div class="container">
                <div v-if="loading" class="page-state" role="status" aria-live="polite">
                    <span class="loading-spinner" aria-hidden="true"></span>
                    <p>Loading your installment information...</p>
                </div>

                <section v-else-if="accessDenied" class="page-state access-denied">
                    <div class="state-icon"><i class="fa fa-lock" aria-hidden="true"></i></div>
                    <span class="section-label">ACCESS DENIED</span>
                    <h1>Sorry! You don't have permission to access this page.</h1>
                    <p>Your account is not authorized to view installment information.</p>
                    <router-link to="/" class="btn btn-primary">Return to Home</router-link>
                </section>

                <section v-else-if="errorMessage" class="page-state error-state" role="alert">
                    <div class="state-icon"><i class="fa fa-exclamation-circle" aria-hidden="true"></i></div>
                    <h1>We couldn't load your installment information</h1>
                    <p>{{ errorMessage }}</p>
                    <button class="btn btn-primary" type="button" @click="loadDashboard">
                        Try Again
                    </button>
                </section>

                <template v-else-if="dashboard">
                    <header class="page-heading">
                        <span class="section-label">
                            {{ dashboard.access_type === 'shareholder' ? 'SHAREHOLDER PORTAL' : 'AUTHORIZED STAFF VIEW' }}
                        </span>
                        <h1>Installment Management</h1>
                        <p>Review investment agreements, installment schedules and recorded payments.</p>
                    </header>

                    <section class="summary-grid" aria-label="Investment summary">
                        <article class="summary-card">
                            <span class="summary-label">Total Investment</span>
                            <strong>{{ formatCurrency(dashboard.summary.total_investment) }}</strong>
                            <i class="fa fa-building-o" aria-hidden="true"></i>
                        </article>
                        <article class="summary-card">
                            <span class="summary-label">Total Paid</span>
                            <strong>{{ formatCurrency(dashboard.summary.total_paid) }}</strong>
                            <i class="fa fa-check-circle" aria-hidden="true"></i>
                        </article>
                        <article class="summary-card">
                            <span class="summary-label">Outstanding Due</span>
                            <strong>{{ formatCurrency(dashboard.summary.outstanding_due) }}</strong>
                            <i class="fa fa-clock-o" aria-hidden="true"></i>
                        </article>
                        <article class="summary-card next-payment">
                            <span class="summary-label">Next Installment</span>
                            <strong v-if="dashboard.summary.next_installment_amount !== null">
                                {{ formatCurrency(dashboard.summary.next_installment_amount) }}
                            </strong>
                            <strong v-else>No upcoming installment</strong>
                            <span v-if="dashboard.summary.next_installment_due_date" class="next-date">
                                Due {{ formatDate(dashboard.summary.next_installment_due_date) }}
                            </span>
                            <i class="fa fa-calendar" aria-hidden="true"></i>
                        </article>
                    </section>

                    <section class="dashboard-section">
                        <div class="section-heading">
                            <div>
                                <span class="section-label">AGREEMENT DETAILS</span>
                                <h2>Your Investments</h2>
                            </div>
                        </div>

                        <div v-if="dashboard.agreements.length" class="row">
                            <div
                                v-for="agreement in dashboard.agreements"
                                :key="agreement.agreement_no"
                                class="col-lg-6 mb-4"
                            >
                                <article class="agreement-card">
                                    <div class="agreement-top">
                                        <div>
                                            <span class="summary-label">Agreement Number</span>
                                            <h3>{{ agreement.agreement_no }}</h3>
                                        </div>
                                        <span class="agreement-date">{{ formatDate(agreement.agreement_date) }}</span>
                                    </div>
                                    <dl class="agreement-details">
                                        <div>
                                            <dt>Project</dt>
                                            <dd>{{ agreement.project_name || 'Not specified' }}</dd>
                                        </div>
                                        <div>
                                            <dt>Building</dt>
                                            <dd>{{ agreement.building_name || 'Not specified' }}</dd>
                                        </div>
                                        <div>
                                            <dt>Flat</dt>
                                            <dd>{{ agreement.flat_number || 'Not specified' }}</dd>
                                        </div>
                                        <div>
                                            <dt>Agreement Amount</dt>
                                            <dd>{{ formatCurrency(agreement.total_amount) }}</dd>
                                        </div>
                                        <div>
                                            <dt>Down Payment</dt>
                                            <dd>{{ formatCurrency(agreement.down_payment) }}</dd>
                                        </div>
                                        <div>
                                            <dt>Payment Duration</dt>
                                            <dd>{{ agreement.payment_duration ? `${agreement.payment_duration} months` : 'Not specified' }}</dd>
                                        </div>
                                    </dl>
                                </article>
                            </div>
                        </div>
                        <div v-else class="empty-state">
                            <i class="fa fa-folder-open-o" aria-hidden="true"></i>
                            <h3>No investment agreements yet</h3>
                            <p>There are no investment or installment records linked to this account.</p>
                        </div>
                    </section>

                    <section class="dashboard-section">
                        <div class="section-heading">
                            <div>
                                <span class="section-label">PAYMENT PLAN</span>
                                <h2>Installment Schedule</h2>
                            </div>
                        </div>
                        <div v-if="dashboard.installments.length" class="table-responsive data-table-wrap">
                            <table class="table installment-table">
                                <thead>
                                    <tr>
                                        <th>Installment</th>
                                        <th>Agreement / Project</th>
                                        <th>Due Date</th>
                                        <th>Installment Amount</th>
                                        <th>Paid</th>
                                        <th>Remaining</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(installment, index) in dashboard.installments" :key="`${installment.agreement_no}-${installment.installment_no}-${index}`">
                                        <td>#{{ installment.installment_no }}</td>
                                        <td>
                                            <strong>{{ installment.agreement_no }}</strong>
                                            <small>{{ installment.project_name || 'Project not specified' }}</small>
                                        </td>
                                        <td>{{ formatDate(installment.due_date) }}</td>
                                        <td>{{ formatCurrency(installment.amount) }}</td>
                                        <td>{{ formatCurrency(installment.paid_amount) }}</td>
                                        <td>{{ formatCurrency(installment.remaining_amount) }}</td>
                                        <td><span class="status-badge" :class="statusClass(installment.status)">{{ installment.status }}</span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div v-else class="empty-state compact-empty">
                            <i class="fa fa-calendar-o" aria-hidden="true"></i>
                            <p>No installment schedule is available yet.</p>
                        </div>
                    </section>

                    <section class="dashboard-section">
                        <div class="section-heading">
                            <div>
                                <span class="section-label">RECENT ACTIVITY</span>
                                <h2>Payment History</h2>
                            </div>
                        </div>
                        <div v-if="dashboard.payments.length" class="table-responsive data-table-wrap">
                            <table class="table installment-table">
                                <thead>
                                    <tr>
                                        <th>Payment Date</th>
                                        <th>Agreement / Project</th>
                                        <th>Receipt Number</th>
                                        <th>Amount</th>
                                        <th>Method</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(payment, index) in dashboard.payments" :key="`${payment.receipt_number || payment.payment_date}-${index}`">
                                        <td>{{ formatDate(payment.payment_date) }}</td>
                                        <td>
                                            <strong>{{ payment.agreement_no || 'Agreement not specified' }}</strong>
                                            <small>{{ payment.project_name || 'Project not specified' }}</small>
                                        </td>
                                        <td>
                                            <span v-if="payment.receipt_number">{{ payment.receipt_number }}</span>
                                            <span v-else class="muted-value">Not issued</span>
                                        </td>
                                        <td>{{ formatCurrency(payment.amount) }}</td>
                                        <td>{{ payment.payment_method }}</td>
                                        <td><span class="status-badge" :class="statusClass(payment.status)">{{ payment.status }}</span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div v-else class="empty-state compact-empty">
                            <i class="fa fa-credit-card" aria-hidden="true"></i>
                            <p>No payment records are available yet.</p>
                        </div>
                    </section>
                </template>
            </div>
        </main>

        <FooterComponent />
    </div>
</template>

<script>
import api from '@/api'
import HeaderComponent from '@/components/HeaderComponent.vue'
import NavComponent from '@/components/NavComponent.vue'
import FooterComponent from '@/components/FooterComponent.vue'

export default {
    name: 'InstallmentsPage',

    components: {
        HeaderComponent,
        NavComponent,
        FooterComponent
    },

    data() {
        return {
            loading: true,
            accessDenied: false,
            errorMessage: '',
            dashboard: null
        }
    },

    mounted() {
        const loader = document.getElementById('ftco-loader')
        if (loader) {
            loader.classList.remove('show')
        }

        this.loadDashboard()
    },

    methods: {
        async loadDashboard() {
            this.loading = true
            this.accessDenied = false
            this.errorMessage = ''

            try {
                const response = await api.get('/installments/dashboard')
                this.dashboard = response.data.data
            } catch (error) {
                if (error.response?.status === 401) {
                    localStorage.removeItem('auth_token')
                    sessionStorage.removeItem('auth_token')
                    localStorage.removeItem('auth_user')
                    sessionStorage.removeItem('auth_user')
                    window.dispatchEvent(new Event('auth-changed'))
                    this.$router.replace({
                        path: '/login',
                        query: { redirect: '/installments' }
                    })
                } else if (error.response?.status === 403) {
                    this.dashboard = null
                    this.accessDenied = true
                } else {
                    this.errorMessage = 'Please try again in a moment. If the problem continues, contact our team.'
                }
            } finally {
                this.loading = false
            }
        },

        formatCurrency(value) {
            const amount = Number(value)
            if (!Number.isFinite(amount)) {
                return '—'
            }

            return new Intl.NumberFormat('en-BD', {
                style: 'currency',
                currency: 'BDT',
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }).format(amount)
        },

        formatDate(value) {
            if (!value) {
                return '—'
            }

            const date = new Date(`${value}T00:00:00`)
            if (Number.isNaN(date.getTime())) {
                return '—'
            }

            return new Intl.DateTimeFormat('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            }).format(date)
        },

        statusClass(status) {
            return `status-${String(status).toLowerCase().replace(/[^a-z]+/g, '-')}`
        }
    }
}
</script>

<style scoped>
.installment-page {
    min-height: 60vh;
    padding: 70px 0 90px;
    background: #f6f7f9;
}

.page-heading {
    margin-bottom: 32px;
}

.page-heading h1,
.page-state h1 {
    color: #222;
    font-size: 34px;
    font-weight: 800;
}

.page-heading p,
.page-state p {
    color: #777;
    margin-bottom: 0;
}

.section-label {
    display: inline-block;
    margin-bottom: 10px;
    color: #fd5f00;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1.5px;
}

.summary-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 18px;
    margin-bottom: 54px;
}

.summary-card {
    position: relative;
    min-height: 142px;
    padding: 24px;
    overflow: hidden;
    background: #fff;
    border: 1px solid #eceef1;
    border-radius: 6px;
    box-shadow: 0 5px 22px rgba(30, 45, 65, .04);
}

.summary-label {
    display: block;
    color: #777;
    font-size: 13px;
    font-weight: 600;
}

.summary-card strong {
    display: block;
    position: relative;
    z-index: 1;
    margin-top: 12px;
    color: #222;
    font-size: 22px;
    line-height: 1.3;
    overflow-wrap: anywhere;
}

.summary-card > i {
    position: absolute;
    right: 18px;
    bottom: 17px;
    color: rgba(253, 95, 0, .13);
    font-size: 42px;
}

.summary-card .next-date {
    display: block;
    position: relative;
    z-index: 1;
    margin-top: 5px;
    color: #777;
    font-size: 13px;
}

.dashboard-section {
    margin-top: 44px;
}

.section-heading {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-bottom: 22px;
}

.section-heading h2 {
    margin: 0;
    color: #222;
    font-size: 25px;
    font-weight: 800;
}

.agreement-card {
    height: 100%;
    padding: 24px;
    background: #fff;
    border: 1px solid #eceef1;
    border-radius: 6px;
    box-shadow: 0 5px 22px rgba(30, 45, 65, .04);
}

.agreement-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    padding-bottom: 18px;
    border-bottom: 1px solid #eee;
}

.agreement-top h3 {
    margin: 5px 0 0;
    color: #222;
    font-size: 18px;
    font-weight: 700;
    overflow-wrap: anywhere;
}

.agreement-date {
    color: #777;
    font-size: 13px;
    white-space: nowrap;
}

.agreement-details {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px 20px;
    margin: 20px 0 0;
}

.agreement-details dt {
    color: #888;
    font-size: 12px;
    font-weight: 500;
}

.agreement-details dd {
    margin: 4px 0 0;
    color: #333;
    font-size: 14px;
    font-weight: 700;
    overflow-wrap: anywhere;
}

.data-table-wrap {
    background: #fff;
    border: 1px solid #eceef1;
    border-radius: 6px;
    box-shadow: 0 5px 22px rgba(30, 45, 65, .04);
}

.installment-table {
    min-width: 880px;
    margin: 0;
}

.installment-table thead th {
    padding: 15px 16px;
    color: #555;
    background: #fafafa;
    border-top: 0;
    border-bottom: 1px solid #eceef1;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    white-space: nowrap;
}

.installment-table tbody td {
    padding: 15px 16px;
    color: #555;
    border-top: 1px solid #f0f1f3;
    vertical-align: middle;
    font-size: 13px;
}

.installment-table tbody tr:first-child td {
    border-top: 0;
}

.installment-table td strong,
.installment-table td small {
    display: block;
}

.installment-table td strong {
    color: #333;
}

.installment-table td small {
    margin-top: 4px;
    color: #888;
}

.muted-value {
    color: #888;
}

.status-badge {
    display: inline-block;
    padding: 5px 9px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 700;
    white-space: nowrap;
}

.status-paid {
    color: #18764a;
    background: #e6f5ed;
}

.status-pending {
    color: #526170;
    background: #eef1f4;
}

.status-due,
.status-partial,
.status-unallocated {
    color: #9a5a00;
    background: #fff2d9;
}

.status-overdue {
    color: #a32d2d;
    background: #fde9e8;
}

.empty-state,
.page-state {
    padding: 48px 24px;
    text-align: center;
    background: #fff;
    border: 1px solid #eceef1;
    border-radius: 6px;
}

.empty-state > i,
.state-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 58px;
    height: 58px;
    margin-bottom: 15px;
    color: #fd5f00;
    background: rgba(253, 95, 0, .1);
    border-radius: 50%;
    font-size: 23px;
}

.empty-state h3 {
    color: #333;
    font-size: 18px;
    font-weight: 700;
}

.empty-state p {
    margin: 0;
    color: #777;
}

.compact-empty {
    padding: 28px 20px;
}

.page-state {
    max-width: 700px;
    margin: 25px auto;
}

.page-state h1 {
    margin: 0 auto 12px;
    font-size: 27px;
}

.page-state .btn {
    margin-top: 22px;
    padding: 12px 22px;
    background: #fd5f00;
    border-color: #fd5f00;
}

.loading-spinner {
    display: inline-block;
    width: 38px;
    height: 38px;
    margin-bottom: 16px;
    border: 4px solid rgba(253, 95, 0, .2);
    border-top-color: #fd5f00;
    border-radius: 50%;
    animation: spin .8s linear infinite;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}

@media (max-width: 991px) {
    .summary-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 767px) {
    .installment-page {
        padding: 48px 0 65px;
    }

    .page-heading h1 {
        font-size: 29px;
    }

    .summary-grid {
        gap: 12px;
        margin-bottom: 42px;
    }

    .summary-card {
        min-height: 130px;
        padding: 18px;
    }

    .summary-card strong {
        font-size: 18px;
    }

    .section-heading h2 {
        font-size: 22px;
    }

    .agreement-card {
        padding: 19px;
    }

    .agreement-details {
        gap: 14px;
    }
}

@media (max-width: 420px) {
    .summary-grid {
        grid-template-columns: 1fr;
    }

    .agreement-top {
        flex-direction: column;
        gap: 8px;
    }

    .agreement-details {
        grid-template-columns: 1fr;
    }
}
</style>
