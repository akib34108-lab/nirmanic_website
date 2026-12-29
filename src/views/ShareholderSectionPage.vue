<template>
    <div>
        <HeaderComponent />
        <NavComponent />

        <main class="shareholder-section-page">
            <div class="container">
                <header class="section-page-heading">
                    <router-link to="/shareholder" class="back-link">
                        <i class="fa fa-arrow-left" aria-hidden="true"></i>
                        Shareholder Services
                    </router-link>
                    <span class="section-label">SHAREHOLDER PORTAL</span>
                    <h1>{{ page.title }}</h1>
                    <p>{{ page.description }}</p>
                </header>

                <div v-if="loading" class="page-state" role="status" aria-live="polite">
                    Loading {{ page.title.toLowerCase() }}...
                </div>

                <section v-else-if="errorMessage" class="page-state error-state" role="alert">
                    <p>{{ errorMessage }}</p>
                    <button class="btn btn-primary" type="button" @click="loadPage">
                        Try Again
                    </button>
                </section>

                <section v-else-if="section === 'payment-history'" class="section-content">
                    <div v-if="payments.length" class="table-responsive data-table-wrap">
                        <table class="table section-table">
                            <thead>
                                <tr>
                                    <th>Payment Date</th>
                                    <th>Agreement / Project</th>
                                    <th>Receipt / Reference</th>
                                    <th>Amount</th>
                                    <th>Method</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="(payment, index) in payments"
                                    :key="`${payment.receipt_number || payment.payment_date}-${index}`"
                                >
                                    <td>{{ formatDate(payment.payment_date) }}</td>
                                    <td>
                                        <strong>{{ payment.agreement_no || 'Agreement not specified' }}</strong>
                                        <small>{{ payment.project_name || 'Project not specified' }}</small>
                                        <small>{{ payment.payment_type }}</small>
                                    </td>
                                    <td>
                                        <span>{{ payment.receipt_number || 'Not issued' }}</span>
                                        <small v-if="payment.transaction_reference">
                                            Ref: {{ payment.transaction_reference }}
                                        </small>
                                    </td>
                                    <td>{{ formatCurrency(payment.amount) }}</td>
                                    <td>{{ payment.payment_method }}</td>
                                    <td>
                                        <span class="status-badge" :class="paymentStatusClass(payment.status)">
                                            {{ payment.status }}
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div v-else class="empty-state">
                        <i class="fa fa-credit-card" aria-hidden="true"></i>
                        <p>No payment records are available yet.</p>
                    </div>
                </section>

                <section v-else-if="section === 'important-notices'" class="section-content">
                    <p v-if="unreadNoticeCount" class="notice-summary">
                        {{ unreadNoticeCount }} unread {{ unreadNoticeCount === 1 ? 'notice' : 'notices' }}
                    </p>
                    <div v-if="notifications.length" class="notice-list">
                        <article
                            v-for="notification in notifications"
                            :key="notification.id"
                            class="content-card notice-card"
                            :class="{ 'notice-unread': !notification.read_at }"
                        >
                            <div class="content-card-heading">
                                <h2>{{ notification.title }}</h2>
                                <span
                                    class="status-badge"
                                    :class="notification.read_at ? 'status-pending' : 'status-partial'"
                                >
                                    {{ notification.read_at ? 'Read' : 'Unread' }}
                                </span>
                            </div>
                            <p>{{ notification.message || 'An important update is available.' }}</p>
                            <time :datetime="notification.created_at">
                                {{ formatDateTime(notification.created_at) }}
                            </time>
                        </article>
                    </div>
                    <div v-else class="empty-state">
                        <i class="fa fa-bell-o" aria-hidden="true"></i>
                        <p>No notices have been sent to your account yet.</p>
                    </div>
                </section>

                <section v-else-if="section === 'project-progress'" class="section-content">
                    <div v-if="profile.projects.length" class="project-list">
                        <article
                            v-for="project in profile.projects"
                            :key="project.id"
                            class="content-card project-card"
                        >
                            <div class="content-card-heading">
                                <div>
                                    <h2>{{ project.name }}</h2>
                                    <p v-if="project.code">Project {{ project.code }}</p>
                                </div>
                                <span v-if="project.status" class="project-status">
                                    {{ project.status }}
                                </span>
                            </div>

                            <div class="progress-label">
                                <span>Current progress</span>
                                <strong v-if="project.progress !== null && project.progress !== undefined">
                                    {{ project.progress }}%
                                </strong>
                                <span v-else>Not recorded</span>
                            </div>
                            <div
                                v-if="project.progress !== null && project.progress !== undefined"
                                class="progress project-progress"
                                role="progressbar"
                                :aria-valuenow="project.progress"
                                aria-valuemin="0"
                                aria-valuemax="100"
                                :aria-label="`${project.name} progress`"
                            >
                                <div class="progress-bar" :style="{ width: `${project.progress}%` }"></div>
                            </div>
                            <p class="project-dates">
                                <span v-if="project.start_date">Started {{ formatDate(project.start_date) }}</span>
                                <span v-if="project.expected_end_date">
                                    Expected completion {{ formatDate(project.expected_end_date) }}
                                </span>
                            </p>

                            <h3>Milestones</h3>
                            <div v-if="project.milestones.length" class="table-responsive">
                                <table class="table section-table">
                                    <thead>
                                        <tr>
                                            <th>Milestone</th>
                                            <th>Progress</th>
                                            <th>Status</th>
                                            <th>Completed</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr
                                            v-for="(milestone, index) in project.milestones"
                                            :key="`${milestone.name}-${index}`"
                                        >
                                            <td>{{ milestone.name }}</td>
                                            <td>{{ milestone.progress }}%</td>
                                            <td>{{ formatStatus(milestone.status) }}</td>
                                            <td>{{ formatDate(milestone.completed_date) }}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <p v-else class="muted-message">No milestones have been recorded.</p>

                            <h3>Progress Updates</h3>
                            <div v-if="project.progress_history.length" class="table-responsive">
                                <table class="table section-table">
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Progress</th>
                                            <th>Update</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr
                                            v-for="(update, index) in project.progress_history"
                                            :key="`${update.date}-${index}`"
                                        >
                                            <td>{{ formatDate(update.date) }}</td>
                                            <td>{{ update.progress }}%</td>
                                            <td>{{ update.remarks || 'No details provided' }}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <p v-else class="muted-message">No progress updates have been recorded.</p>
                        </article>
                    </div>
                    <div v-else class="empty-state">
                        <i class="fa fa-bar-chart" aria-hidden="true"></i>
                        <p>No project progress is linked to your shareholder account yet.</p>
                    </div>
                </section>

                <section v-else-if="section === 'agreements-documents'" class="section-content">
                    <div v-if="profile.investment_agreements.length" class="agreement-list">
                        <article
                            v-for="agreement in profile.investment_agreements"
                            :key="agreement.id"
                            class="content-card agreement-card"
                        >
                            <div class="content-card-heading">
                                <div>
                                    <h2>{{ agreement.agreement_no || 'Investment Agreement' }}</h2>
                                    <p>{{ agreement.project_name || 'Project not specified' }}</p>
                                </div>
                                <span class="status-badge" :class="agreementStatusClass(agreement.status)">
                                    {{ agreement.status }}
                                </span>
                            </div>

                            <dl class="agreement-details">
                                <div>
                                    <dt>Agreement Date</dt>
                                    <dd>{{ formatDate(agreement.agreement_date) }}</dd>
                                </div>
                                <div>
                                    <dt>Agreement Amount</dt>
                                    <dd>{{ formatAmount(agreement.total_amount) }} BDT</dd>
                                </div>
                                <div>
                                    <dt>Down Payment</dt>
                                    <dd>{{ formatAmount(agreement.down_payment) }} BDT</dd>
                                </div>
                                <div>
                                    <dt>Payment Duration</dt>
                                    <dd>{{ agreement.payment_duration ? `${agreement.payment_duration} months` : 'Not specified' }}</dd>
                                </div>
                                <div>
                                    <dt>Building / Floor / Flat</dt>
                                    <dd>
                                        {{ agreement.building_name || 'N/A' }}
                                        / {{ agreement.floor_name || 'N/A' }}
                                        / {{ agreement.flat_number || 'N/A' }}
                                    </dd>
                                </div>
                                <div>
                                    <dt>Share Percentage</dt>
                                    <dd>
                                        {{ agreement.share_percentage !== null
                                            ? `${Number(agreement.share_percentage).toFixed(2)}%`
                                            : 'Not specified'
                                        }}
                                    </dd>
                                </div>
                            </dl>

                            <p v-if="agreement.description" class="agreement-description">
                                {{ agreement.description }}
                            </p>

                            <div class="document-actions">
                                <button
                                    v-if="agreement.has_document"
                                    class="btn btn-outline-primary"
                                    type="button"
                                    :disabled="downloadingAgreementId !== null"
                                    @click="downloadAgreementDocument(agreement)"
                                >
                                    <i class="fa fa-download" aria-hidden="true"></i>
                                    {{ downloadingAgreementId === agreement.id ? 'Downloading...' : 'Download Agreement Document' }}
                                </button>
                                <span v-else class="muted-message">No agreement document uploaded.</span>
                                <p v-if="documentDownloadError" class="error-text" role="alert">
                                    {{ documentDownloadError }}
                                </p>
                            </div>
                        </article>
                    </div>
                    <div v-else class="empty-state">
                        <i class="fa fa-file-text-o" aria-hidden="true"></i>
                        <p>No investment agreements or documents are linked to your account yet.</p>
                    </div>
                </section>

                <section v-else-if="section === 'flat-allocation'" class="section-content">
                    <div v-if="profile.flat_allocations.length" class="table-responsive data-table-wrap">
                        <table class="table section-table allocation-table">
                            <thead>
                                <tr>
                                    <th>Project</th>
                                    <th>Building</th>
                                    <th>Floor</th>
                                    <th>Flat</th>
                                    <th>Area</th>
                                    <th>Ownership</th>
                                    <th>Allocation Amount</th>
                                    <th>Agreement</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="allocation in profile.flat_allocations"
                                    :key="allocation.id"
                                >
                                    <td>
                                        <strong>{{ allocation.project_name || 'N/A' }}</strong>
                                        <small v-if="allocation.project_code">{{ allocation.project_code }}</small>
                                    </td>
                                    <td>
                                        <strong>{{ allocation.building_name || 'N/A' }}</strong>
                                        <small v-if="allocation.building_code">{{ allocation.building_code }}</small>
                                    </td>
                                    <td>
                                        {{ allocation.floor_name || 'N/A' }}
                                        <small v-if="allocation.floor_type">{{ formatStatus(allocation.floor_type) }}</small>
                                    </td>
                                    <td>
                                        <strong>{{ allocation.flat_name || allocation.flat_number || 'N/A' }}</strong>
                                        <small v-if="allocation.flat_name && allocation.flat_number">
                                            {{ allocation.flat_number }}
                                        </small>
                                    </td>
                                    <td>
                                        {{ allocation.area ? `${formatAmount(allocation.area)} ${allocation.area_unit || ''}` : 'N/A' }}
                                    </td>
                                    <td>
                                        {{ allocation.ownership_percentage !== null && allocation.ownership_percentage !== undefined
                                            ? `${Number(allocation.ownership_percentage).toFixed(2)}%`
                                            : 'N/A'
                                        }}
                                    </td>
                                    <td>
                                        {{ allocation.allocation_amount !== null
                                            ? `${formatAmount(allocation.allocation_amount)} BDT`
                                            : 'N/A'
                                        }}
                                    </td>
                                    <td>{{ allocation.agreement_no || 'N/A' }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div v-else class="empty-state">
                        <i class="fa fa-home" aria-hidden="true"></i>
                        <p>No flat allocations are linked to your shareholder account yet.</p>
                    </div>
                </section>
            </div>
        </main>

        <FooterComponent />
    </div>
</template>

<script>
import api from '@/api'
import FooterComponent from '@/components/FooterComponent.vue'
import HeaderComponent from '@/components/HeaderComponent.vue'
import NavComponent from '@/components/NavComponent.vue'

const pageDetails = {
    'payment-history': {
        title: 'Payment History',
        description: 'Review recorded payments, receipts and verification status.'
    },
    'important-notices': {
        title: 'Important Notices',
        description: 'Read important notices and updates sent to your shareholder account.'
    },
    'project-progress': {
        title: 'Project Progress',
        description: 'View progress updates and milestones for projects linked to your shareholder account.'
    },
    'agreements-documents': {
        title: 'Agreements & Documents',
        description: 'Review your investment agreements and download available agreement documents.'
    },
    'flat-allocation': {
        title: 'Flat Allocation Details',
        description: 'Review the flats and allocation details linked to your shareholder account.'
    }
}

export default {
    name: 'ShareholderSectionPage',

    components: {
        FooterComponent,
        HeaderComponent,
        NavComponent
    },

    data() {
        return {
            loading: true,
            errorMessage: '',
            profile: null,
            payments: [],
            notifications: [],
            unreadNoticeCount: 0,
            downloadingAgreementId: null,
            documentDownloadError: '',
            requestSequence: 0
        }
    },

    computed: {
        section() {
            return this.$route.meta.shareholderSection
        },

        page() {
            return pageDetails[this.section] || {
                title: 'Shareholder Information',
                description: 'View information related to your shareholder account.'
            }
        }
    },

    watch: {
        section() {
            this.loadPage()
        }
    },

    mounted() {
        const loader = document.getElementById('ftco-loader')
        if (loader) {
            loader.classList.remove('show')
        }

        this.loadPage()
    },

    methods: {
        async loadPage() {
            const requestSequence = ++this.requestSequence
            this.loading = true
            this.errorMessage = ''
            this.profile = null
            this.payments = []
            this.notifications = []
            this.unreadNoticeCount = 0

            try {
                if (this.section === 'payment-history') {
                    const response = await api.get('/shareholder/installments/dashboard')
                    const payments = response.data?.data?.payments
                    if (!Array.isArray(payments)) {
                        throw new Error('The payment history response is incomplete.')
                    }

                    if (requestSequence === this.requestSequence) {
                        this.payments = payments
                    }
                    return
                }

                if (this.section === 'important-notices') {
                    const response = await api.get('/shareholder/notifications')
                    const notificationData = response.data?.data
                    if (!Array.isArray(notificationData?.notifications)) {
                        throw new Error('The important notices response is incomplete.')
                    }

                    if (requestSequence === this.requestSequence) {
                        this.notifications = notificationData.notifications
                        this.unreadNoticeCount = Number(notificationData.unread_count) || 0
                    }
                    return
                }

                const response = await api.get('/shareholder/profile')
                const profile = response.data?.data
                const requiredList = {
                    'project-progress': 'projects',
                    'agreements-documents': 'investment_agreements',
                    'flat-allocation': 'flat_allocations'
                }[this.section]
                if (!profile || !Array.isArray(profile[requiredList])) {
                    throw new Error('The shareholder information response is incomplete.')
                }

                if (requestSequence === this.requestSequence) {
                    this.profile = profile
                }
            } catch (error) {
                if (requestSequence !== this.requestSequence) return

                if (error.response?.status === 401) {
                    this.clearAuthSession()
                    this.$router.replace({
                        path: '/login',
                        query: { redirect: this.$route.fullPath }
                    })
                } else {
                    this.errorMessage = error.response?.data?.message
                        || `Unable to load ${this.page.title.toLowerCase()}. Please try again.`
                }
            } finally {
                if (requestSequence === this.requestSequence) {
                    this.loading = false
                }
            }
        },

        async downloadAgreementDocument(agreement) {
            if (this.downloadingAgreementId !== null) return

            this.downloadingAgreementId = agreement.id
            this.documentDownloadError = ''

            try {
                const response = await api.get(
                    `/shareholder/agreements/${encodeURIComponent(agreement.id)}/document`,
                    { responseType: 'blob' }
                )
                const fileUrl = window.URL.createObjectURL(response.data)
                const link = document.createElement('a')
                link.href = fileUrl
                link.download = agreement.document_name || `agreement-${agreement.id}`
                document.body.appendChild(link)
                link.click()
                link.remove()
                window.setTimeout(() => window.URL.revokeObjectURL(fileUrl), 1000)
            } catch (error) {
                if (error.response?.status === 401) {
                    this.clearAuthSession()
                    this.$router.replace({
                        path: '/login',
                        query: { redirect: this.$route.fullPath }
                    })
                } else {
                    this.documentDownloadError = 'Unable to download this agreement document. Please try again.'
                }
            } finally {
                this.downloadingAgreementId = null
            }
        },

        clearAuthSession() {
            localStorage.removeItem('auth_token')
            sessionStorage.removeItem('auth_token')
            localStorage.removeItem('auth_user')
            sessionStorage.removeItem('auth_user')
            window.dispatchEvent(new Event('auth-changed'))
        },

        formatCurrency(value) {
            const amount = Number(value)
            if (!Number.isFinite(amount)) return '—'

            return new Intl.NumberFormat('en-BD', {
                style: 'currency',
                currency: 'BDT',
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }).format(amount)
        },

        formatAmount(value) {
            return Number(value || 0).toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            })
        },

        formatDate(value) {
            if (!value) return 'N/A'

            const date = new Date(`${value}T00:00:00`)
            if (Number.isNaN(date.getTime())) return 'N/A'

            return new Intl.DateTimeFormat('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            }).format(date)
        },

        formatDateTime(value) {
            if (!value) return 'Date unavailable'

            const date = new Date(value)
            if (Number.isNaN(date.getTime())) return 'Date unavailable'

            return new Intl.DateTimeFormat('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            }).format(date)
        },

        formatStatus(value) {
            if (!value) return 'Not recorded'

            return String(value)
                .replace(/[_-]+/g, ' ')
                .replace(/\b\w/g, character => character.toUpperCase())
        },

        paymentStatusClass(status) {
            const value = String(status || '').trim().toLowerCase()
            if (value === 'paid') return 'status-paid'
            if (value === 'partial') return 'status-partial'
            if (value === 'rejected') return 'status-rejected'

            return 'status-pending'
        },

        agreementStatusClass(status) {
            if (status === 'Active') return 'status-partial'
            if (status === 'Completed') return 'status-paid'
            if (status === 'Cancelled') return 'status-rejected'

            return 'status-pending'
        }
    }
}
</script>

<style scoped>
.shareholder-section-page {
    min-height: 65vh;
    padding: 60px 0 85px;
    background: #f6f7f9;
}

.section-page-heading {
    margin-bottom: 30px;
    padding: 25px 28px;
    border: 1px solid #e8ebef;
    border-radius: 8px;
    background: #fff;
}

.back-link {
    display: inline-block;
    margin-bottom: 18px;
    color: #7138e8;
    font-size: 13px;
    font-weight: 600;
}

.back-link i {
    margin-right: 6px;
}

.section-label {
    display: block;
    color: #7138e8;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1px;
}

.section-page-heading h1 {
    margin: 8px 0;
    color: #222;
    font-size: 28px;
    font-weight: 700;
}

.section-page-heading p {
    margin: 0;
    color: #777;
    font-size: 14px;
}

.page-state,
.empty-state {
    padding: 30px;
    border: 1px solid #e8ebef;
    border-radius: 8px;
    background: #fff;
    color: #666;
    text-align: center;
}

.error-state p {
    color: #dc3545;
}

.empty-state i {
    display: block;
    margin-bottom: 12px;
    color: #aaa;
    font-size: 28px;
}

.empty-state p {
    margin: 0;
}

.section-content {
    min-width: 0;
}

.data-table-wrap,
.table-responsive {
    border: 1px solid #e8ebef;
    border-radius: 8px;
    background: #fff;
}

.section-table {
    min-width: 850px;
    margin: 0;
}

.section-table thead th {
    padding: 14px;
    border-top: 0;
    background: #fafafa;
    color: #555;
    font-size: 12px;
    white-space: nowrap;
}

.section-table tbody td {
    padding: 14px;
    border-top: 1px solid #f0f1f3;
    color: #555;
    font-size: 13px;
    vertical-align: middle;
}

.section-table td strong,
.section-table td small {
    display: block;
}

.section-table td small {
    margin-top: 4px;
    color: #888;
    font-size: 11px;
}

.status-badge {
    display: inline-block;
    padding: 5px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 700;
    white-space: nowrap;
}

.status-paid {
    background: #e4f7eb;
    color: #198754;
}

.status-partial {
    background: #dff4f8;
    color: #138496;
}

.status-pending {
    background: #eee;
    color: #666;
}

.status-rejected {
    background: #fce4e4;
    color: #dc3545;
}

.project-list,
.agreement-list,
.notice-list {
    display: grid;
    gap: 20px;
}

.notice-summary {
    margin-bottom: 14px;
    color: #7138e8;
    font-size: 13px;
    font-weight: 700;
}

.notice-card p {
    margin: 0 0 12px;
    color: #555;
    line-height: 1.65;
}

.notice-card time {
    color: #888;
    font-size: 12px;
}

.notice-unread {
    border-left: 4px solid #7138e8;
}

.content-card {
    padding: 24px;
    border: 1px solid #e8ebef;
    border-radius: 8px;
    background: #fff;
}

.content-card-heading {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 14px;
    margin-bottom: 18px;
}

.content-card-heading h2 {
    margin: 0 0 5px;
    color: #222;
    font-size: 18px;
    font-weight: 700;
}

.content-card-heading p {
    margin: 0;
    color: #777;
    font-size: 13px;
}

.project-status {
    color: #7138e8;
    font-size: 12px;
    font-weight: 700;
}

.progress-label {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
    color: #555;
    font-size: 13px;
}

.progress-label strong {
    color: #7138e8;
}

.project-progress {
    height: 8px;
    margin-bottom: 12px;
    background: #eee;
}

.project-progress .progress-bar {
    background: #7138e8;
}

.project-dates {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 18px;
    margin-bottom: 22px;
    color: #777;
    font-size: 12px;
}

.content-card h3 {
    margin: 22px 0 10px;
    color: #333;
    font-size: 14px;
    font-weight: 700;
}

.muted-message {
    color: #777;
    font-size: 13px;
}

.agreement-details {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px 22px;
    margin: 0;
}

.agreement-details div {
    min-width: 0;
}

.agreement-details dt {
    color: #777;
    font-size: 11px;
    font-weight: 500;
}

.agreement-details dd {
    margin: 4px 0 0;
    color: #333;
    font-size: 13px;
    overflow-wrap: anywhere;
}

.agreement-description {
    margin: 18px 0 0;
    color: #555;
    font-size: 13px;
}

.document-actions {
    margin-top: 18px;
}

.error-text {
    margin: 10px 0 0;
    color: #dc3545;
    font-size: 13px;
}

.allocation-table {
    min-width: 950px;
}

@media (max-width: 767px) {
    .shareholder-section-page {
        padding: 40px 0 60px;
    }

    .section-page-heading,
    .content-card {
        padding: 20px;
    }

    .section-page-heading h1 {
        font-size: 24px;
    }

    .agreement-details {
        grid-template-columns: 1fr;
        gap: 12px;
    }
}
</style>
