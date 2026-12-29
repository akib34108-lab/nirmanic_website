<template>
    <div>
        <HeaderComponent />
        <NavComponent />

        <section class="shareholder-profile-section">
            <div class="container">

                <!-- Page Heading -->
                <div class="profile-page-heading">
                    <div>
                        <h2>Shareholder Profile</h2>
                        <p>View your personal information, address, flats and installment details.</p>
                    </div>
                </div>

                <div v-if="loading" class="profile-state" role="status" aria-live="polite">
                    Loading shareholder profile...
                </div>

                <div v-else-if="errorMessage" class="profile-state profile-error" role="alert">
                    <p>{{ errorMessage }}</p>
                    <button class="back-btn" type="button" @click="loadProfile">
                        Try Again
                    </button>
                </div>

                <div v-else-if="shareholder" class="row">

                    <!-- Left: Profile Card -->
                    <div class="col-lg-4 col-md-5 mb-4">
                        <div class="profile-card">

                            <div class="profile-avatar">
                                <img
                                    v-if="shareholder.photo"
                                    :src="shareholder.photo"
                                    :alt="shareholder.name"
                                />
                                <span v-else>
                                    {{ shareholder.name ? shareholder.name.charAt(0).toUpperCase() : 'S' }}
                                </span>
                            </div>

                            <h3>{{ shareholder.name || 'Shareholder Name' }}</h3>

                            <div class="shareholder-code">
                                {{ shareholder.shareholder_code || 'N/A' }}
                            </div>

                            <span
                                class="status-badge"
                                :class="statusClass(shareholder.status)"
                            >
                                {{ statusText(shareholder.status) }}
                            </span>

                            <div class="profile-meta">

                                <div class="meta-item">
                                    <span>
                                        <i class="fa fa-id-badge"></i>
                                        Shareholder Code
                                    </span>
                                    <strong>{{ shareholder.shareholder_code || 'N/A' }}</strong>
                                </div>

                                <div class="meta-item">
                                    <span>
                                        <i class="fa fa-calendar"></i>
                                        Member Since
                                    </span>
                                    <strong>{{ formatDate(shareholder.created_at) }}</strong>
                                </div>

                                <div class="meta-item">
                                    <span>
                                        <i class="fa fa-clock-o"></i>
                                        Last Updated
                                    </span>
                                    <strong>{{ formatDate(shareholder.updated_at) }}</strong>
                                </div>

                            </div>
                        </div>
                    </div>

                    <!-- Right Side -->
                    <div class="col-lg-8 col-md-7">

                        <!-- Overview -->
                        <div class="overview-card mb-4">
                            <div class="row">

                                <div class="col-md-6 col-6">
                                    <div class="overview-item">
                                        <div class="overview-icon purple">
                                            <i class="fa fa-home"></i>
                                        </div>
                                        <h5>Total Flats</h5>
                                        <h3>{{ shareholder.overview.total_flats }}</h3>
                                    </div>
                                </div>

                                <div class="col-md-6 col-6">
                                    <div class="overview-item">
                                        <div class="overview-icon blue">
                                            <i class="fa fa-file-text-o"></i>
                                        </div>
                                        <h5>Agreements</h5>
                                        <h3>{{ shareholder.overview.total_agreements }}</h3>
                                    </div>
                                </div>

                            </div>
                        </div>

                        <!-- Information Tabs -->
                        <div class="information-card">

                            <div class="profile-tabs">
                                <button
                                    v-for="tab in tabs"
                                    :key="tab.id"
                                    type="button"
                                    class="tab-button"
                                    :class="{ active: activeTab === tab.id }"
                                    @click="activeTab = tab.id"
                                >
                                    <i :class="tab.icon"></i>
                                    {{ tab.label }}
                                </button>
                            </div>

                            <div class="tab-content">

                                <!-- Personal Information -->
                                <div v-if="activeTab === 'personal'">

                                    <div class="section-heading">
                                        <h4 class="section-title">
                                            <i class="fa fa-user"></i>
                                            Personal Details
                                        </h4>
                                        <button
                                            v-if="editingSection !== 'personal'"
                                            class="profile-action-btn profile-edit-btn"
                                            type="button"
                                            @click="startEditing('personal')"
                                        >
                                            <i class="fa fa-pencil"></i> Edit
                                        </button>
                                    </div>

                                    <p v-if="saveMessage" class="profile-save-message" role="status">
                                        {{ saveMessage }}
                                    </p>

                                    <form
                                        v-if="editingSection === 'personal'"
                                        class="profile-edit-form"
                                        @submit.prevent="saveProfileSection('personal')"
                                    >
                                        <div class="profile-form-grid">
                                            <label class="profile-form-field">
                                                Full Name
                                                <input v-model="editForm.name" type="text" required maxlength="255" />
                                                <small v-if="fieldError('name')" class="field-error">{{ fieldError('name') }}</small>
                                            </label>
                                            <label class="profile-form-field">
                                                Phone Number
                                                <input v-model="editForm.phone" type="tel" required maxlength="255" />
                                                <small v-if="fieldError('phone')" class="field-error">{{ fieldError('phone') }}</small>
                                            </label>
                                            <label class="profile-form-field">
                                                Email Address
                                                <input v-model="editForm.email" type="email" maxlength="255" />
                                                <small v-if="fieldError('email')" class="field-error">{{ fieldError('email') }}</small>
                                            </label>
                                            <label class="profile-form-field">
                                                NID Number
                                                <input v-model="editForm.nid_number" type="text" maxlength="255" />
                                                <small v-if="fieldError('nid_number')" class="field-error">{{ fieldError('nid_number') }}</small>
                                            </label>
                                            <label class="profile-form-field">
                                                Date of Birth
                                                <input v-model="editForm.date_of_birth" type="date" />
                                                <small v-if="fieldError('date_of_birth')" class="field-error">{{ fieldError('date_of_birth') }}</small>
                                            </label>
                                            <label class="profile-form-field">
                                                Occupation
                                                <input v-model="editForm.occupation" type="text" maxlength="255" />
                                                <small v-if="fieldError('occupation')" class="field-error">{{ fieldError('occupation') }}</small>
                                            </label>
                                        </div>
                                        <p v-if="saveError" class="profile-save-error" role="alert">{{ saveError }}</p>
                                        <div class="profile-form-actions">
                                            <button class="profile-action-btn profile-save-btn" type="submit" :disabled="savingProfile">
                                                {{ savingProfile ? 'Saving...' : 'Save Changes' }}
                                            </button>
                                            <button class="profile-action-btn profile-cancel-btn" type="button" :disabled="savingProfile" @click="cancelEditing">
                                                Cancel
                                            </button>
                                        </div>
                                    </form>

                                    <template v-else>
                                        <div class="info-row">
                                            <div class="info-icon"><i class="fa fa-user"></i></div>
                                            <div class="info-label">Full Name</div>
                                            <div class="info-value">{{ shareholder.name || 'N/A' }}</div>
                                        </div>
                                        <div class="info-row">
                                            <div class="info-icon"><i class="fa fa-mobile"></i></div>
                                            <div class="info-label">Phone Number</div>
                                            <div class="info-value">{{ shareholder.phone || 'N/A' }}</div>
                                        </div>
                                        <div class="info-row">
                                            <div class="info-icon"><i class="fa fa-envelope-o"></i></div>
                                            <div class="info-label">Email Address</div>
                                            <div class="info-value">{{ shareholder.email || 'N/A' }}</div>
                                        </div>
                                        <div class="info-row">
                                            <div class="info-icon"><i class="fa fa-id-card-o"></i></div>
                                            <div class="info-label">NID Number</div>
                                            <div class="info-value">{{ shareholder.nid_number || 'N/A' }}</div>
                                        </div>
                                        <div class="info-row">
                                            <div class="info-icon"><i class="fa fa-calendar"></i></div>
                                            <div class="info-label">Date of Birth</div>
                                            <div class="info-value">{{ formatDate(shareholder.date_of_birth) }}</div>
                                        </div>
                                        <div class="info-row">
                                            <div class="info-icon"><i class="fa fa-briefcase"></i></div>
                                            <div class="info-label">Occupation</div>
                                            <div class="info-value">{{ shareholder.occupation || 'N/A' }}</div>
                                        </div>
                                    </template>

                                </div>

                                <!-- Address Information -->
                                <div v-if="activeTab === 'address'">

                                    <div class="section-heading">
                                        <h4 class="section-title">
                                            <i class="fa fa-map-marker"></i>
                                            Address Details
                                        </h4>
                                        <button
                                            v-if="editingSection !== 'address'"
                                            class="profile-action-btn profile-edit-btn"
                                            type="button"
                                            @click="startEditing('address')"
                                        >
                                            <i class="fa fa-pencil"></i> Edit
                                        </button>
                                    </div>

                                    <p v-if="saveMessage" class="profile-save-message" role="status">
                                        {{ saveMessage }}
                                    </p>

                                    <form
                                        v-if="editingSection === 'address'"
                                        class="profile-edit-form"
                                        @submit.prevent="saveProfileSection('address')"
                                    >
                                        <label class="profile-form-field">
                                            Present Address
                                            <textarea v-model="editForm.present_address" rows="3"></textarea>
                                            <small v-if="fieldError('present_address')" class="field-error">{{ fieldError('present_address') }}</small>
                                        </label>
                                        <label class="profile-form-field">
                                            Permanent Address
                                            <textarea v-model="editForm.permanent_address" rows="3"></textarea>
                                            <small v-if="fieldError('permanent_address')" class="field-error">{{ fieldError('permanent_address') }}</small>
                                        </label>
                                        <p v-if="saveError" class="profile-save-error" role="alert">{{ saveError }}</p>
                                        <div class="profile-form-actions">
                                            <button class="profile-action-btn profile-save-btn" type="submit" :disabled="savingProfile">
                                                {{ savingProfile ? 'Saving...' : 'Save Changes' }}
                                            </button>
                                            <button class="profile-action-btn profile-cancel-btn" type="button" :disabled="savingProfile" @click="cancelEditing">
                                                Cancel
                                            </button>
                                        </div>
                                    </form>

                                    <template v-else>
                                        <div class="info-row">
                                            <div class="info-icon"><i class="fa fa-map-marker"></i></div>
                                            <div class="info-label">Present Address</div>
                                            <div class="info-value">{{ shareholder.present_address || 'N/A' }}</div>
                                        </div>
                                        <div class="info-row">
                                            <div class="info-icon"><i class="fa fa-map"></i></div>
                                            <div class="info-label">Permanent Address</div>
                                            <div class="info-value">{{ shareholder.permanent_address || 'N/A' }}</div>
                                        </div>
                                    </template>

                                </div>

                                <!-- Flats Information -->
                                <div v-if="activeTab === 'flats'">

                                    <h4 class="section-title">
                                        <i class="fa fa-home"></i>
                                        Assigned Flats
                                    </h4>

                                    <div class="table-responsive">
                                        <table class="profile-table">
                                            <thead>
                                                <tr>
                                                    <th>Flat</th>
                                                    <th>Project</th>
                                                    <th>Ownership</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                <tr v-for="(flat, index) in shareholder.flats" :key="index">
                                                    <td>
                                                        {{ flat.flat_name || flat.flat_number || 'N/A' }}
                                                    </td>
                                                    <td>{{ flat.project_name || 'N/A' }}</td>
                                                    <td>
                                                        {{ flat.ownership_percentage !== null && flat.ownership_percentage !== undefined
                                                            ? Number(flat.ownership_percentage).toFixed(2) + '%'
                                                            : 'N/A'
                                                        }}
                                                    </td>
                                                </tr>

                                                <tr v-if="shareholder.flats.length === 0">
                                                    <td colspan="3" class="empty-message">
                                                        No flats assigned to this shareholder.
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>

                                </div>

                                <!-- Installment Information -->
                                <div v-if="activeTab === 'installments'">

                                    <h4 class="section-title">
                                        <i class="fa fa-money"></i>
                                        Installment Schedule
                                    </h4>

                                    <div class="table-responsive">
                                        <table class="profile-table">
                                            <thead>
                                                <tr>
                                                    <th>Agreement</th>
                                                    <th>Installment</th>
                                                    <th>Due Date</th>
                                                    <th>Amount</th>
                                                    <th>Paid</th>
                                                    <th>Remaining</th>
                                                    <th>Status</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                <template
                                                    v-for="agreement in shareholder.investmentAgreements"
                                                    :key="agreement.agreement_no"
                                                >
                                                    <tr
                                                        v-for="installment in agreement.installments"
                                                        :key="installment.id"
                                                    >
                                                        <td>{{ agreement.agreement_no || 'N/A' }}</td>
                                                        <td>#{{ installment.installment_no }}</td>
                                                        <td>{{ formatDate(installment.due_date) }}</td>
                                                        <td>{{ formatAmount(installment.amount) }} BDT</td>
                                                        <td>{{ formatAmount(installment.paid_amount) }} BDT</td>
                                                        <td>
                                                            {{ formatAmount(
                                                                Math.max(
                                                                    0,
                                                                    Number(installment.amount || 0) -
                                                                    Number(installment.paid_amount || 0)
                                                                )
                                                            ) }} BDT
                                                        </td>
                                                        <td>
                                                            <span
                                                                class="installment-status"
                                                                :class="installmentStatusClass(installment.status)"
                                                            >
                                                                {{ installment.status || 'Unknown' }}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                </template>

                                                <tr v-if="!hasInstallments">
                                                    <td colspan="7" class="empty-message">
                                                        No installments scheduled for this shareholder.
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>

                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>

        <FooterComponent />
    </div>
</template>

<script>
import api from '@/api'
import HeaderComponent from '@/components/HeaderComponent.vue'
import NavComponent from '@/components/NavComponent.vue'
import FooterComponent from '@/components/FooterComponent.vue'

export default {
    name: 'ShareHolderDetails',

    components: {
        HeaderComponent,
        NavComponent,
        FooterComponent
    },

    data() {
        return {
            activeTab: 'personal',
            loading: true,
            errorMessage: '',
            editingSection: null,
            savingProfile: false,
            saveMessage: '',
            saveError: '',
            validationErrors: {},
            editForm: {
                name: '',
                phone: '',
                email: '',
                nid_number: '',
                date_of_birth: '',
                occupation: '',
                present_address: '',
                permanent_address: ''
            },

            tabs: [
                {
                    id: 'personal',
                    label: 'Personal Information',
                    icon: 'fa fa-user'
                },
                {
                    id: 'address',
                    label: 'Address Information',
                    icon: 'fa fa-map-marker'
                },
                {
                    id: 'flats',
                    label: 'Flats',
                    icon: 'fa fa-home'
                },
                {
                    id: 'installments',
                    label: 'Installments',
                    icon: 'fa fa-money'
                },
            ],

            shareholder: null
        }
    },

    computed: {
        hasInstallments() {
            return Boolean(this.shareholder?.investmentAgreements?.some(
                agreement => agreement.installments?.length > 0
            ))
        }
    },

    mounted() {
        const loader = document.getElementById('ftco-loader')
        if (loader) {
            loader.classList.remove('show')
        }

        this.loadProfile()
    },

    methods: {
        async loadProfile() {
            this.loading = true
            this.errorMessage = ''
            this.shareholder = null
            this.saveMessage = ''

            try {
                const response = await api.get('/shareholder/profile')
                const profile = response.data?.data

                if (
                    !profile
                    || !profile.overview
                    || !Array.isArray(profile.flats)
                    || !Array.isArray(profile.investment_agreements)
                ) {
                    throw new Error('The shareholder profile response is incomplete.')
                }

                this.shareholder = {
                    ...profile,
                    photo: this.resolvePhotoUrl(profile.photo),
                    investmentAgreements: profile.investment_agreements
                }
            } catch (error) {
                if (error.response?.status === 401) {
                    localStorage.removeItem('auth_token')
                    sessionStorage.removeItem('auth_token')
                    localStorage.removeItem('auth_user')
                    sessionStorage.removeItem('auth_user')
                    window.dispatchEvent(new Event('auth-changed'))
                    this.$router.replace({
                        path: '/login',
                        query: { redirect: '/shareholder-details' }
                    })
                } else {
                    this.errorMessage = error.response?.data?.message
                        || 'Unable to load your shareholder profile. Please try again.'
                }
            } finally {
                this.loading = false
            }
        },

        startEditing(section) {
            this.editForm = {
                name: this.shareholder.name || '',
                phone: this.shareholder.phone || '',
                email: this.shareholder.email || '',
                nid_number: this.shareholder.nid_number || '',
                date_of_birth: this.shareholder.date_of_birth
                    ? String(this.shareholder.date_of_birth).slice(0, 10)
                    : '',
                occupation: this.shareholder.occupation || '',
                present_address: this.shareholder.present_address || '',
                permanent_address: this.shareholder.permanent_address || ''
            }
            this.editingSection = section
            this.saveMessage = ''
            this.saveError = ''
            this.validationErrors = {}
        },

        cancelEditing() {
            if (this.savingProfile) return

            this.editingSection = null
            this.saveError = ''
            this.validationErrors = {}
        },

        fieldError(field) {
            return this.validationErrors[field]?.[0] || ''
        },

        async saveProfileSection(section) {
            const fieldsBySection = {
                personal: ['name', 'phone', 'email', 'nid_number', 'date_of_birth', 'occupation'],
                address: ['present_address', 'permanent_address']
            }
            const fields = fieldsBySection[section]

            if (!fields || this.savingProfile) return

            const payload = Object.fromEntries(fields.map(field => [field, this.editForm[field]]))
            this.savingProfile = true
            this.saveError = ''
            this.saveMessage = ''
            this.validationErrors = {}

            try {
                const response = await api.patch('/shareholder/profile', payload)
                this.shareholder = {
                    ...this.shareholder,
                    ...response.data.data
                }
                this.editingSection = null
                this.saveMessage = response.data.message || 'Your profile has been updated.'
            } catch (error) {
                if (error.response?.status === 401) {
                    localStorage.removeItem('auth_token')
                    sessionStorage.removeItem('auth_token')
                    localStorage.removeItem('auth_user')
                    sessionStorage.removeItem('auth_user')
                    window.dispatchEvent(new Event('auth-changed'))
                    this.$router.replace({
                        path: '/login',
                        query: { redirect: '/shareholder-details' }
                    })
                } else {
                    this.validationErrors = error.response?.data?.errors || {}
                    this.saveError = error.response?.data?.message
                        || 'Unable to save your changes. Please try again.'
                }
            } finally {
                this.savingProfile = false
            }
        },

        statusText(status) {
            const statuses = {
                1: 'Active',
                2: 'Inactive',
                3: 'Pending',
                4: 'Suspended'
            }

            return statuses[status] || 'Unknown'
        },

        resolvePhotoUrl(photo) {
            if (!photo || /^https?:\/\//i.test(photo)) return photo

            const backendUrl = (api.defaults.baseURL || '').replace(/\/api\/?$/, '')
            return `${backendUrl}${photo.startsWith('/') ? photo : `/${photo}`}`
        },

        statusClass(status) {
            const classes = {
                1: 'status-success',
                2: 'status-secondary',
                3: 'status-warning',
                4: 'status-danger'
            }

            return classes[status] || 'status-secondary'
        },

        installmentStatusClass(status) {
            const value = String(status || '').trim().toLowerCase().replace(/[\s-]+/g, '_')

            if (value === 'paid') return 'installment-paid'
            if (value === 'partial_paid') return 'installment-partial'
            if (value === 'pending') return 'installment-pending'
            if (value === 'overdue') return 'installment-overdue'

            return 'installment-pending'
        },

        formatDate(date) {
            if (!date) return 'N/A'

            const parsedDate = new Date(date)

            if (Number.isNaN(parsedDate.getTime())) return 'N/A'

            return parsedDate.toLocaleDateString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            })
        },

        formatAmount(amount) {
            return Number(amount || 0).toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            })
        }
    }
}
</script>

<style scoped>
.shareholder-profile-section {
    padding: 70px 0;
    background: #f8f8fc;
    min-height: 700px;
}

.profile-state {
    padding: 28px;
    background: #fff;
    border: 1px solid #eee;
    border-radius: 10px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, .04);
    color: #555;
    text-align: center;
}

.profile-error p {
    margin-bottom: 15px;
    color: #dc3545;
}

.profile-page-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
    margin-bottom: 30px;
    padding-bottom: 20px;
    border-bottom: 1px solid #e9e9e9;
}

.profile-page-heading h2 {
    font-size: 27px;
    font-weight: 700;
    color: #222;
    margin-bottom: 7px;
}

.profile-page-heading p {
    color: #777;
    font-size: 14px;
    margin-bottom: 0;
}

.back-btn {
    padding: 10px 18px;
    border: 1px solid #ddd;
    border-radius: 6px;
    background: #fff;
    color: #444;
    text-decoration: none;
    font-size: 13px;
    font-weight: 600;
}

.back-btn:hover {
    color: #7138e8;
    border-color: #7138e8;
}

.profile-card,
.overview-card,
.information-card {
    background: #fff;
    border: 1px solid #eee;
    border-radius: 10px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, .04);
}

.profile-card {
    padding: 30px 20px;
    text-align: center;
    height: 100%;
}

.profile-avatar {
    width: 135px;
    height: 135px;
    margin: 0 auto 20px;
    border-radius: 50%;
    background: linear-gradient(135deg, #e9dcff, #c5a7ff);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #7138e8;
    font-size: 48px;
    font-weight: 700;
    border: 5px solid #fff;
    box-shadow: 0 0 0 4px #eee5ff;
    overflow: hidden;
}

.profile-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.profile-card h3 {
    font-size: 21px;
    font-weight: 600;
    color: #222;
    margin-bottom: 7px;
    word-break: break-word;
}

.shareholder-code {
    color: #7138e8;
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 15px;
}

.status-badge,
.installment-status {
    display: inline-block;
    padding: 6px 13px;
    border-radius: 30px;
    font-size: 11px;
    font-weight: 600;
}

.status-badge {
    margin-bottom: 22px;
}

.status-success,
.installment-paid {
    background: #e4f7eb;
    color: #198754;
}

.status-secondary,
.installment-pending {
    background: #eee;
    color: #666;
}

.status-warning {
    background: #fff3cd;
    color: #856404;
}

.status-danger,
.installment-overdue {
    background: #fce4e4;
    color: #dc3545;
}

.installment-partial {
    background: #dff4f8;
    color: #138496;
}

.profile-meta {
    border-top: 1px solid #eee;
    padding-top: 20px;
    text-align: left;
}

.meta-item {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 17px;
    font-size: 12px;
}

.meta-item span {
    color: #777;
}

.meta-item span i {
    margin-right: 7px;
}

.meta-item strong {
    color: #222;
    text-align: right;
    word-break: break-word;
}

.overview-card {
    padding: 22px 20px;
}

.overview-item {
    text-align: center;
    padding: 10px 5px;
    border-right: 1px solid #eee;
}

.overview-item:last-child {
    border-right: none;
}

.overview-icon {
    width: 40px;
    height: 40px;
    margin: 0 auto 10px;
    border-radius: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 17px;
    color: #fff;
}

.overview-icon.purple {
    background: #7138e8;
}

.overview-icon.blue {
    background: #17a2b8;
}

.overview-item h5 {
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 7px;
    color: #555;
}

.overview-item h3 {
    font-size: 24px;
    font-weight: 700;
    color: #222;
    margin-bottom: 0;
}

.information-card {
    padding: 20px 22px;
}

.profile-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    border-bottom: 1px solid #eee;
}

.tab-button {
    background: transparent;
    border: none;
    border-bottom: 3px solid transparent;
    padding: 13px 12px;
    color: #777;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
}

.tab-button i {
    margin-right: 5px;
}

.tab-button:hover {
    color: #7138e8;
    background: #faf8ff;
}

.tab-button.active {
    color: #7138e8;
    border-bottom-color: #7138e8;
}

.tab-content {
    padding-top: 25px;
    min-height: 400px;
}

.section-title {
    font-size: 17px;
    font-weight: 700;
    color: #222;
    margin-bottom: 20px;
}

.section-heading {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
}

.section-heading .section-title {
    margin-bottom: 20px;
}

.section-title i {
    margin-right: 8px;
    color: #7138e8;
}

.profile-action-btn {
    border: 1px solid transparent;
    border-radius: 6px;
    padding: 9px 14px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
}

.profile-edit-btn {
    background: #f0e8ff;
    border-color: #e4d7ff;
    color: #7138e8;
}

.profile-save-btn {
    background: #7138e8;
    color: #fff;
}

.profile-cancel-btn {
    background: #fff;
    border-color: #ddd;
    color: #555;
}

.profile-action-btn:disabled {
    cursor: wait;
    opacity: .65;
}

.profile-edit-form {
    display: grid;
    gap: 16px;
}

.profile-form-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
}

.profile-form-field {
    display: grid;
    gap: 7px;
    color: #555;
    font-size: 12px;
    font-weight: 600;
}

.profile-form-field input,
.profile-form-field textarea {
    width: 100%;
    border: 1px solid #ddd;
    border-radius: 6px;
    padding: 10px 12px;
    color: #222;
    font: inherit;
    font-weight: 400;
}

.profile-form-field textarea {
    resize: vertical;
}

.profile-form-field input:focus,
.profile-form-field textarea:focus {
    outline: none;
    border-color: #7138e8;
    box-shadow: 0 0 0 3px rgba(113, 56, 232, .12);
}

.field-error,
.profile-save-error {
    color: #dc3545;
    font-size: 12px;
    font-weight: 400;
}

.profile-save-message {
    margin-bottom: 16px;
    color: #198754;
    font-size: 13px;
}

.profile-save-error {
    margin: 0;
}

.profile-form-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.info-row {
    display: flex;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid #eee;
    gap: 12px;
}

.info-row:last-child {
    border-bottom: none;
}

.info-icon {
    width: 38px;
    height: 38px;
    min-width: 38px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f0e8ff;
    color: #7138e8;
    border-radius: 7px;
    font-size: 16px;
}

.info-label {
    color: #555;
    font-size: 12px;
}

.info-value {
    margin-left: auto;
    text-align: right;
    color: #222;
    font-size: 12px;
    font-weight: 600;
    word-break: break-word;
    max-width: 55%;
}

.profile-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 12px;
    min-width: 550px;
}

.profile-table th,
.profile-table td {
    padding: 13px 10px;
    border-bottom: 1px solid #eee;
    text-align: left;
    vertical-align: middle;
}

.profile-table th {
    color: #555;
    font-weight: 700;
    background: #faf9fc;
}

.profile-table td {
    color: #555;
}

.empty-message {
    text-align: center !important;
    padding: 30px 10px !important;
    color: #888 !important;
}

@media (max-width: 767px) {
    .shareholder-profile-section {
        padding: 40px 0;
    }

    .profile-page-heading h2 {
        font-size: 23px;
    }

    .information-card {
        padding: 15px 12px;
    }

    .profile-form-grid {
        grid-template-columns: 1fr;
    }

    .profile-tabs {
        gap: 0;
    }

    .tab-button {
        padding: 11px 8px;
        font-size: 11px;
    }

    .info-row {
        flex-wrap: wrap;
    }

    .info-value {
        max-width: 60%;
    }

    .overview-item {
        border-right: none;
    }
}
</style>
