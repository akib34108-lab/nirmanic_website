
<template>
    <div>
        <HeaderComponent />
        <NavComponent />

        <section class="forgot-section">
            <div class="container-fluid px-0">
                <div class="forgot-wrapper">

                    <!-- Left Image Section -->
                    <div
                        class="forgot-visual"
                        :style="{ backgroundImage: `url('/assets/images/project-3.jpg')` }"
                    >
                        <div class="visual-overlay"></div>

                        <div class="visual-content">
                            <h2>NIRMANIC</h2>

                            <div class="visual-line"></div>

                            <h1>Forgot Your Password?</h1>

                            <p>
                                Don't worry! It happens. Recover access to your
                                NIRMANIC account and continue managing your
                                properties and investments.
                            </p>

                            <div class="visual-footer">
                                <span>Building Trust. Creating Value.</span>
                            </div>
                        </div>
                    </div>

                    <!-- Right Forgot Password Section -->
                    <div class="forgot-form-section">
                        <div class="forgot-card">

                            <div class="form-heading">
                                <div class="forgot-icon">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="32"
                                        height="32"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="1.7"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    >
                                        <rect x="3" y="5" width="18" height="14" rx="2"/>
                                        <path d="m3 7 9 6 9-6"/>
                                    </svg>
                                </div>

                                <h2>Forgot Password?</h2>

                                <p>
                                    Enter your registered email address.
                                    We'll send you a password reset link.
                                </p>
                            </div>

                            <!-- Success Message -->
                            <div v-if="successMessage" class="alert alert-success">
                                {{ successMessage }}
                            </div>

                            <!-- Error Message -->
                            <div v-if="errorMessage" class="alert alert-danger">
                                {{ errorMessage }}
                            </div>

                            <form @submit.prevent="sendResetLink">

                                <div class="form-group">
                                    <label>Email Address</label>

                                    <input
                                        type="email"
                                        class="form-control"
                                        v-model="form.email"
                                        placeholder="Enter your registered email"
                                        autocomplete="email"
                                        required
                                    >

                                    <small
                                        class="text-danger"
                                        v-if="errors.email"
                                    >
                                        {{ errors.email[0] }}
                                    </small>
                                </div>

                                <button
                                    type="submit"
                                    class="btn btn-primary forgot-btn"
                                    :disabled="loading"
                                >
                                    {{ loading ? 'Sending...' : 'SEND RESET LINK' }}
                                </button>

                            </form>

                            <div class="back-login">
                                <router-link to="/login">
                                    <span class="back-arrow">←</span>
                                    Back to Login
                                </router-link>
                            </div>

                            <div class="register-text">
                                Don't have an account?
                                <router-link to="/register">
                                    Create Account
                                </router-link>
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
import api from '@/api';

import HeaderComponent from '@/components/HeaderComponent.vue';
import NavComponent from '@/components/NavComponent.vue';
import FooterComponent from '@/components/FooterComponent.vue';

export default {
    name: 'ForgotPassword',

    components: {
        HeaderComponent,
        NavComponent,
        FooterComponent
    },

    data() {
        return {
            form: {
                email: ''
            },

            errors: {},
            errorMessage: '',
            successMessage: '',
            loading: false
        };
    },

    methods: {
        async sendResetLink() {
            this.errors = {};
            this.errorMessage = '';
            this.successMessage = '';

            this.loading = true;

            try {
                const response = await api.post('/forgot-password', this.form);

                this.successMessage =
                    response.data.message ||
                    'Password reset link has been sent to your email.';

            } catch (error) {
                if (error.response?.status === 422) {
                    this.errors = error.response.data.errors || {};

                    if (!this.errors.email) {
                        this.errorMessage =
                            error.response.data.message ||
                            'Unable to process your request.';
                    }
                } else {
                    this.errorMessage =
                        error.response?.data?.message ||
                        'Something went wrong. Please try again.';
                }
            } finally {
                this.loading = false;
            }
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
.forgot-section {
    background: #f5f6f8;
    padding: 45px 30px;
}

.forgot-wrapper {
    display: flex;
    max-width: 1250px;
    min-height: 650px;
    margin: 0 auto;
    background: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 10px 45px rgba(0, 0, 0, 0.08);
}

/* Left Image Section */

.forgot-visual {
    width: 45%;
    min-height: 650px;
    position: relative;
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: flex-end;
    padding: 55px;
}

.visual-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
        180deg,
        rgba(0, 0, 0, 0.25),
        rgba(0, 0, 0, 0.82)
    );
}

.visual-content {
    position: relative;
    z-index: 1;
    color: #fff;
}

.visual-content h2 {
    font-size: 25px;
    font-weight: 800;
    color: #fff;
    letter-spacing: 2px;
    margin-bottom: 25px;
}

.visual-line {
    width: 55px;
    height: 4px;
    background: #fd5f00;
    margin-bottom: 25px;
}

.visual-content h1 {
    color: #fff;
    font-size: 39px;
    line-height: 1.3;
    font-weight: 700;
    margin-bottom: 20px;
}

.visual-content p {
    color: rgba(255, 255, 255, 0.85);
    font-size: 15px;
    line-height: 1.9;
    max-width: 400px;
}

.visual-footer {
    margin-top: 55px;
    color: #fff;
    font-size: 13px;
    letter-spacing: 1px;
}

/* Right Form Section */

.forgot-form-section {
    width: 55%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 55px 65px;
}

.forgot-card {
    width: 100%;
    max-width: 440px;
}

.form-heading {
    margin-bottom: 35px;
}

.forgot-icon {
    width: 65px;
    height: 65px;
    background: rgba(253, 95, 0, 0.09);
    color: #fd5f00;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 25px;
}

.form-heading h2 {
    color: #222;
    font-size: 29px;
    font-weight: 700;
    margin-bottom: 12px;
}

.form-heading p {
    color: #999;
    font-size: 14px;
    line-height: 1.8;
}

.forgot-card label {
    color: #333;
    font-weight: 600;
    font-size: 14px;
    margin-bottom: 9px;
}

.forgot-card .form-group {
    margin-bottom: 27px;
}

.forgot-card .form-control {
    height: 50px;
    border: 1px solid #e5e5e5;
    border-radius: 3px;
    padding: 10px 15px;
    font-size: 14px;
}

.forgot-card .form-control:focus {
    border-color: #fd5f00;
    box-shadow: none;
}

/* Submit Button */

.forgot-btn {
    width: 100%;
    height: 52px;
    background: #fd5f00;
    border: 1px solid #fd5f00;
    color: #fff;
    font-weight: 700;
    font-size: 13px;
    margin-top: 5px;
}

.forgot-btn:hover {
    background: #e65300;
    border-color: #e65300;
    color: #fff;
}

.forgot-btn:disabled {
    opacity: 0.7;
    cursor: not-allowed;
}

/* Back to Login */

.back-login {
    text-align: center;
    margin-top: 30px;
}

.back-login a {
    color: #555;
    font-size: 14px;
    font-weight: 600;
}

.back-login a:hover {
    color: #fd5f00;
}

.back-arrow {
    margin-right: 7px;
    font-size: 18px;
}

/* Register Link */

.register-text {
    text-align: center;
    margin-top: 25px;
    color: #999;
    font-size: 14px;
}

.register-text a {
    color: #fd5f00;
    font-weight: 700;
    margin-left: 3px;
}

.register-text a:hover {
    text-decoration: underline;
}

/* Responsive */

@media (max-width: 991px) {
    .forgot-section {
        padding: 30px 20px;
    }

    .forgot-wrapper {
        min-height: auto;
    }

    .forgot-visual {
        padding: 35px;
    }

    .forgot-form-section {
        padding: 45px 35px;
    }

    .visual-content h1 {
        font-size: 30px;
    }
}

@media (max-width: 767px) {
    .forgot-section {
        padding: 20px 15px;
    }

    .forgot-wrapper {
        flex-direction: column;
    }

    .forgot-visual {
        width: 100%;
        min-height: 300px;
        padding: 30px;
    }

    .visual-content h2 {
        font-size: 21px;
    }

    .visual-content h1 {
        font-size: 28px;
    }

    .visual-footer {
        margin-top: 25px;
    }

    .forgot-form-section {
        width: 100%;
        padding: 40px 25px;
    }

    .form-heading h2 {
        font-size: 25px;
    }
}
</style>
