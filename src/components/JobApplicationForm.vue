<template>
    <section class="application-card">
        <h2>{{ job ? 'Apply for this position' : 'General Application' }}</h2>
        <p v-if="job" class="application-position">{{ job.job_title }} · {{ job.department }}</p>
        <p v-else class="application-help">Share your details and the position you are interested in.</p>

        <div v-if="successMessage" class="application-alert success" role="status" aria-live="polite">
            {{ successMessage }}
        </div>
        <div v-if="submitError" class="application-alert error" role="alert">{{ submitError }}</div>

        <form v-if="!successMessage" @submit.prevent="submitApplication">
            <div v-if="!job" class="form-group">
                <label for="application-position">Position of interest *</label>
                <input id="application-position" v-model.trim="form.position_applied_for" class="form-control" maxlength="255" required>
                <small v-if="fieldError('position_applied_for')" class="field-error">{{ fieldError('position_applied_for') }}</small>
            </div>
            <div class="form-row">
                <div class="form-group col-md-6">
                    <label for="applicant-name">Full name *</label>
                    <input id="applicant-name" v-model.trim="form.applicant_name" class="form-control" maxlength="255" autocomplete="name" required>
                    <small v-if="fieldError('applicant_name')" class="field-error">{{ fieldError('applicant_name') }}</small>
                </div>
                <div class="form-group col-md-6">
                    <label for="applicant-email">Email *</label>
                    <input id="applicant-email" v-model.trim="form.email" class="form-control" type="email" maxlength="255" autocomplete="email" required>
                    <small v-if="fieldError('email')" class="field-error">{{ fieldError('email') }}</small>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group col-md-6">
                    <label for="applicant-phone">Phone *</label>
                    <input id="applicant-phone" v-model.trim="form.phone" class="form-control" maxlength="50" autocomplete="tel" required>
                    <small v-if="fieldError('phone')" class="field-error">{{ fieldError('phone') }}</small>
                </div>
                <div class="form-group col-md-6">
                    <label for="applicant-experience">Years of experience</label>
                    <input id="applicant-experience" v-model="form.years_of_experience" class="form-control" type="number" min="0" max="80" step="0.5">
                    <small v-if="fieldError('years_of_experience')" class="field-error">{{ fieldError('years_of_experience') }}</small>
                </div>
            </div>
            <div class="form-group">
                <label for="applicant-address">Address</label>
                <textarea id="applicant-address" v-model.trim="form.address" class="form-control" rows="2" maxlength="5000" autocomplete="street-address"></textarea>
                <small v-if="fieldError('address')" class="field-error">{{ fieldError('address') }}</small>
            </div>
            <div class="form-group">
                <label for="applicant-education">Educational qualification</label>
                <textarea id="applicant-education" v-model.trim="form.educational_qualification" class="form-control" rows="2" maxlength="1000"></textarea>
                <small v-if="fieldError('educational_qualification')" class="field-error">{{ fieldError('educational_qualification') }}</small>
            </div>
            <div class="form-group">
                <label for="applicant-cover-letter">Cover letter</label>
                <textarea id="applicant-cover-letter" v-model.trim="form.cover_letter" class="form-control" rows="5" maxlength="20000"></textarea>
                <small v-if="fieldError('cover_letter')" class="field-error">{{ fieldError('cover_letter') }}</small>
            </div>
            <div class="form-group">
                <label for="applicant-cv">CV (PDF, DOC, or DOCX; max 10 MB) *</label>
                <input id="applicant-cv" ref="cvInput" class="form-control-file" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required @change="selectCv">
                <small v-if="fieldError('cv')" class="field-error">{{ fieldError('cv') }}</small>
            </div>
            <button class="btn btn-primary" type="submit" :disabled="submitting">
                {{ submitting ? 'Submitting...' : 'Submit Application' }}
            </button>
        </form>
    </section>
</template>

<script>
import api from '@/api'

export default {
    name: 'JobApplicationForm',
    props: {
        job: {
            type: Object,
            default: null
        }
    },
    data() {
        return {
            form: {
                position_applied_for: '',
                applicant_name: '',
                email: '',
                phone: '',
                address: '',
                educational_qualification: '',
                years_of_experience: '',
                cover_letter: ''
            },
            cv: null,
            submitting: false,
            submitError: '',
            successMessage: '',
            validationErrors: {}
        }
    },
    methods: {
        selectCv(event) {
            this.validationErrors = { ...this.validationErrors, cv: [] }
            this.cv = event.target.files?.[0] || null
            if (this.cv && this.cv.size > 10 * 1024 * 1024) {
                this.cv = null
                event.target.value = ''
                this.validationErrors = { ...this.validationErrors, cv: ['Choose a CV no larger than 10 MB.'] }
            }
        },
        fieldError(field) {
            return this.validationErrors[field]?.[0] || ''
        },
        async submitApplication() {
            if (this.submitting || !this.cv) {
                if (!this.cv) this.validationErrors = { ...this.validationErrors, cv: ['Please attach your CV.'] }
                return
            }

            this.submitting = true
            this.submitError = ''
            this.validationErrors = {}
            const payload = new FormData()
            if (this.job) {
                payload.append('job_vacancy_id', this.job.id)
            } else {
                payload.append('position_applied_for', this.form.position_applied_for)
            }
            Object.entries(this.form).forEach(([key, value]) => {
                if (key !== 'position_applied_for' && value !== '') {
                    payload.append(key, value)
                }
            })
            payload.append('cv', this.cv)

            try {
                const response = await api.post('/public/job-applications', payload)
                this.successMessage = response.data.message || 'Your application has been submitted.'
                this.form = {
                    position_applied_for: '',
                    applicant_name: '',
                    email: '',
                    phone: '',
                    address: '',
                    educational_qualification: '',
                    years_of_experience: '',
                    cover_letter: ''
                }
                this.cv = null
                if (this.$refs.cvInput) this.$refs.cvInput.value = ''
            } catch (error) {
                this.validationErrors = error.response?.data?.errors || {}
                this.submitError = error.response?.status === 429
                    ? 'Too many applications were submitted recently. Please wait and try again.'
                    : error.response?.data?.message || 'Unable to submit your application. Please try again.'
            } finally {
                this.submitting = false
            }
        }
    }
}
</script>

<style scoped>
.application-card {
    padding: 24px;
    border: 1px solid #e8ebef;
    border-radius: 8px;
    background: #fff;
}

.application-card h2 {
    margin: 0 0 8px;
    color: #222;
    font-size: 21px;
}

.application-position,
.application-help {
    color: #777;
}

.field-error {
    display: block;
    margin-top: 5px;
    color: #dc3545;
}

.application-alert {
    margin: 14px 0;
    padding: 12px 14px;
    border-radius: 5px;
}

.application-alert.success {
    background: #e4f7eb;
    color: #198754;
}

.application-alert.error {
    background: #fce4e4;
    color: #b02a37;
}
</style>
