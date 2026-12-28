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
                    <p v-if="paymentSuccess" class="payment-success-message" role="status">
                        {{ paymentSuccess }}
                    </p>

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
                                        <th>Action / Payment</th>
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
                                        <td>
                                            <button
                                                v-if="dashboard.access_type === 'shareholder' && Number(installment.remaining_amount) > 0"
                                                class="btn btn-primary btn-sm pay-installment-button"
                                                type="button"
                                                :disabled="Number(installment.available_to_pay) <= 0"
                                                @click="openPaymentForm(installment)"
                                            >
                                                {{ Number(installment.available_to_pay) > 0 ? 'Pay Installment' : 'Payment Pending' }}
                                            </button>
                                            <small
                                                v-if="Number(installment.pending_amount) > 0"
                                                class="pending-payment-note"
                                            >
                                                {{ formatCurrency(installment.pending_amount) }} awaiting verification
                                            </small>
                                            <span v-else-if="dashboard.access_type !== 'shareholder'" class="muted-value">—</span>
                                            <span v-else-if="Number(installment.remaining_amount) <= 0" class="muted-value">Paid</span>
                                        </td>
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
                                            <small>{{ payment.payment_type }}</small>
                                        </td>
                                        <td>
                                            <span v-if="payment.receipt_number">{{ payment.receipt_number }}</span>
                                            <span v-else class="muted-value">Not issued</span>
                                            <small v-if="payment.transaction_reference">
                                                Ref: {{ payment.transaction_reference }}
                                            </small>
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

        <div v-if="paymentModalOpen" class="payment-modal-backdrop" @click.self="closePaymentForm">
            <section
                class="payment-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="installment-payment-title"
            >
                <div class="payment-modal-heading">
                    <div>
                        <span class="section-label">INSTALLMENT PAYMENT</span>
                        <h2 id="installment-payment-title">Pay Installment #{{ selectedInstallment?.installment_no }}</h2>
                        <p>{{ selectedInstallment?.agreement_no }} · {{ selectedInstallment?.project_name || 'Project' }}</p>
                    </div>
                    <button class="payment-modal-close" type="button" aria-label="Close" @click="closePaymentForm">×</button>
                </div>

                <div class="payment-amount-summary">
                    <div>
                        <span>Installment Amount</span>
                        <strong>{{ formatCurrency(selectedInstallment?.amount) }}</strong>
                    </div>
                    <div>
                        <span>Previously Paid</span>
                        <strong>{{ formatCurrency(selectedInstallment?.paid_amount) }}</strong>
                    </div>
                    <div>
                        <span>Remaining Due</span>
                        <strong>{{ formatCurrency(selectedInstallment?.remaining_amount) }}</strong>
                    </div>
                </div>
                <p v-if="Number(selectedInstallment?.pending_amount) > 0" class="payment-pending-info">
                    {{ formatCurrency(selectedInstallment?.pending_amount) }} is pending manual verification.
                    You can submit up to {{ formatCurrency(selectedInstallment?.available_to_pay) }} now.
                </p>

                <form @submit.prevent="submitInstallmentPayment">
                    <div class="form-group">
                        <label for="installment-payment-amount">Payment Amount (BDT)</label>
                        <input
                            id="installment-payment-amount"
                            v-model="paymentForm.amount"
                            class="form-control"
                            type="number"
                            min="0.01"
                            step="0.01"
                            :max="selectedInstallment?.available_to_pay"
                            required
                        >
                        <small class="form-text text-muted">
                            Maximum available now: {{ formatCurrency(selectedInstallment?.available_to_pay) }}
                        </small>
                    </div>
                    <div class="form-group">
                        <label for="installment-payment-method">Payment Method</label>
                        <select id="installment-payment-method" v-model="paymentForm.payment_method" class="form-control" required>
                            <option value="bank_transfer">Bank Transfer</option>
                            <option value="bkash">bKash</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="installment-transaction-reference">Transaction ID / Reference</label>
                        <input
                            id="installment-transaction-reference"
                            v-model.trim="paymentForm.transaction_reference"
                            class="form-control"
                            type="text"
                            maxlength="255"
                            autocomplete="off"
                            required
                        >
                        <small class="form-text text-muted">
                            Enter the bank transaction reference or bKash transaction ID. Payment remains pending until verified.
                        </small>
                    </div>

                    <p v-if="paymentError" class="payment-form-error" role="alert">{{ paymentError }}</p>
                    <div class="payment-modal-actions">
                        <button class="btn btn-light" type="button" :disabled="submittingPayment" @click="closePaymentForm">
                            Cancel
                        </button>
                        <button class="btn btn-primary" type="submit" :disabled="submittingPayment || !paymentFormIsValid">
                            <span v-if="submittingPayment">Submitting...</span>
                            <span v-else>Submit for Verification</span>
                        </button>
                    </div>
                </form>
            </section>
        </div>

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
            dashboard: null,
            paymentModalOpen: false,
            selectedInstallment: null,
            paymentForm: {
                amount: '',
                payment_method: 'bank_transfer',
                transaction_reference: ''
            },
            paymentError: '',
            paymentSuccess: '',
            submittingPayment: false
        }
    },

    computed: {
        paymentFormIsValid() {
            const amountCents = this.amountToCents(this.paymentForm.amount)
            const availableCents = this.amountToCents(this.selectedInstallment?.available_to_pay)

            return amountCents !== null
                && amountCents > 0
                && availableCents !== null
                && amountCents <= availableCents
                && Boolean(this.paymentForm.transaction_reference.trim())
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

        openPaymentForm(installment) {
            this.selectedInstallment = installment
            this.paymentSuccess = ''
            this.paymentForm = {
                amount: Number(installment.available_to_pay).toFixed(2),
                payment_method: 'bank_transfer',
                transaction_reference: ''
            }
            this.paymentError = ''
            this.paymentModalOpen = true
        },

        closePaymentForm() {
            if (this.submittingPayment) {
                return
            }

            this.paymentModalOpen = false
            this.selectedInstallment = null
            this.paymentError = ''
        },

        amountToCents(value) {
            const normalized = String(value ?? '').trim()
            const match = normalized.match(/^(\d+)(?:\.(\d{1,2}))?$/)
            if (!match) {
                return null
            }

            return (Number(match[1]) * 100) + Number((match[2] || '').padEnd(2, '0'))
        },

        async submitInstallmentPayment() {
            if (!this.paymentFormIsValid || !this.selectedInstallment || this.submittingPayment) {
                return
            }

            this.submittingPayment = true
            this.paymentError = ''

            try {
                const response = await api.post(
                    `/shareholder/installments/${this.selectedInstallment.installment_id}/payments`,
                    this.paymentForm
                )
                this.paymentSuccess = response.data.message
                this.paymentModalOpen = false
                this.selectedInstallment = null
                await this.loadDashboard()
            } catch (error) {
                const validationErrors = error.response?.data?.errors
                this.paymentError = validationErrors
                    ? Object.values(validationErrors).flat()[0]
                    : error.response?.data?.message || 'The payment could not be submitted. Please try again.'
            } finally {
                this.submittingPayment = false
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

.payment-success-message {
    margin: -12px 0 28px;
    padding: 14px 18px;
    color: #18764a;
    background: #e6f5ed;
    border: 1px solid #c9ead8;
    border-radius: 6px;
}

.pay-installment-button {
    background: #fd5f00;
    border-color: #fd5f00;
    white-space: nowrap;
}

.pending-payment-note {
    display: block;
    margin-top: 6px;
    color: #9a5a00;
    font-size: 11px;
}

.payment-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 1200;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    overflow-y: auto;
    background: rgba(22, 30, 40, .62);
}

.payment-modal {
    width: 100%;
    max-width: 560px;
    max-height: calc(100vh - 40px);
    padding: 26px;
    overflow-y: auto;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 18px 60px rgba(0, 0, 0, .2);
}

.payment-modal-heading {
    display: flex;
    justify-content: space-between;
    gap: 18px;
    margin-bottom: 20px;
}

.payment-modal-heading h2 {
    margin: 0;
    color: #222;
    font-size: 22px;
    font-weight: 800;
}

.payment-modal-heading p {
    margin: 6px 0 0;
    color: #777;
}

.payment-modal-close {
    align-self: flex-start;
    padding: 0 4px;
    color: #777;
    background: transparent;
    border: 0;
    font-size: 28px;
    line-height: 1;
}

.payment-amount-summary {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
    margin-bottom: 14px;
    padding: 14px;
    background: #f7f8fa;
    border-radius: 6px;
}

.payment-amount-summary span,
.payment-amount-summary strong {
    display: block;
}

.payment-amount-summary span {
    color: #777;
    font-size: 11px;
}

.payment-amount-summary strong {
    margin-top: 5px;
    color: #333;
    font-size: 14px;
}

.payment-pending-info {
    padding: 10px 12px;
    color: #875000;
    background: #fff4dc;
    border-radius: 5px;
    font-size: 13px;
}

.payment-modal .form-group {
    margin-bottom: 16px;
}

.payment-modal .form-group label {
    margin-bottom: 6px;
    color: #444;
    font-size: 13px;
    font-weight: 700;
}

.payment-form-error {
    color: #a32d2d;
    font-size: 13px;
}

.payment-modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 22px;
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

.status-pending-verification {
    color: #875000;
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

    .payment-modal {
        padding: 20px;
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

    .payment-amount-summary {
        grid-template-columns: 1fr;
    }
}
</style>
