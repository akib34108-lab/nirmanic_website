
<template>
    <div>
        <HeaderComponent />
        <NavComponent />

        <section class="login-section">
            <div class="container-fluid px-0">
                <div class="login-wrapper">

                    <!-- Left Image Section -->
                    <div
                        class="login-visual"
                        :style="{ backgroundImage: `url('/assets/images/project-3.jpg')` }"
                    >
                        <div class="visual-overlay"></div>

                        <div class="visual-content">
                            <h2>NIRMANIC</h2>

                            <div class="visual-line"></div>

                            <h1>Welcome Back!</h1>

                            <p>
                                Access your real estate projects, investments
                                and property management information with NIRMANIC.
                            </p>

                            <div class="visual-footer">
                                <span>Building Trust. Creating Value.</span>
                            </div>
                        </div>
                    </div>

                    <!-- Right Login Section -->
                    <div class="login-form-section">
                        <div class="login-card">

                            <div class="form-heading">
                                <h2>Welcome Back</h2>
                                <p>Login to your NIRMANIC account.</p>
                            </div>

                            <!-- Success Message -->
                            <div v-if="successMessage" class="alert alert-success">
                                {{ successMessage }}
                            </div>

                            <!-- Error Message -->
                            <div v-if="errorMessage" class="alert alert-danger">
                                {{ errorMessage }}
                            </div>

                            <form @submit.prevent="loginUser">

                                <!-- Email -->
                                <div class="form-group">
                                    <label>Email Address</label>

                                    <input
                                        type="email"
                                        class="form-control"
                                        v-model="form.email"
                                        placeholder="Enter your email"
                                        autocomplete="email"
                                        required
                                    >

                                    <small class="text-danger" v-if="errors.email">
                                        {{ errors.email[0] }}
                                    </small>
                                </div>

                                <!-- Password -->
                                <div class="form-group">
                                    <label>Password</label>

                                    <div class="password-wrapper">
                                        <input
                                            :type="showPassword ? 'text' : 'password'"
                                            class="form-control"
                                            v-model="form.password"
                                            placeholder="Enter your password"
                                            autocomplete="current-password"
                                            required
                                        >

                                        <button
                                            type="button"
                                            class="password-toggle"
                                            @click="showPassword = !showPassword"
                                            :aria-label="showPassword ? 'Hide password' : 'Show password'"
                                        >
                                            <!-- Eye Icon -->
                                            <svg
                                                v-if="!showPassword"
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="20"
                                                height="20"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                stroke-width="1.8"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            >
                                                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
                                                <circle cx="12" cy="12" r="3"/>
                                            </svg>

                                            <!-- Eye Off Icon -->
                                            <svg
                                                v-else
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="20"
                                                height="20"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                stroke-width="1.8"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            >
                                                <path d="m3 3 18 18"/>
                                                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/>
                                                <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a15.5 15.5 0 0 1-3.2 4.1"/>
                                                <path d="M6.6 6.6C3.6 8.5 2 12 2 12s3.5 7 10 7c1.2 0 2.3-.2 3.3-.6"/>
                                            </svg>
                                        </button>
                                    </div>

                                    <small class="text-danger" v-if="errors.password">
                                        {{ errors.password[0] }}
                                    </small>
                                </div>

                                <!-- Remember & Forgot Password -->
                                <div class="login-options">
                                    <label class="remember-label">
                                        <input
                                            type="checkbox"
                                            v-model="form.remember"
                                        >
                                        <span>Remember Me</span>
                                    </label>

                                    <router-link
                                        to="/forgot-password"
                                        class="forgot-link"
                                    >
                                        Forgot Password?
                                    </router-link>
                                </div>

                                <!-- Login Button -->
                                <button
                                    type="submit"
                                    class="btn btn-primary login-btn"
                                    :disabled="loading"
                                >
                                    {{ loading ? 'Logging In...' : 'LOGIN TO ACCOUNT' }}
                                </button>

                            </form>

                            <!-- Register Link -->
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
import axios from 'axios';
import api from '@/api';

import HeaderComponent from '@/components/HeaderComponent.vue';
import NavComponent from '@/components/NavComponent.vue';
import FooterComponent from '@/components/FooterComponent.vue';

export default {
    name: 'LoginPage',

    components: {
        HeaderComponent,
        NavComponent,
        FooterComponent
    },

    data() {
        return {
            form: {
                email: '',
                password: '',
                remember: false
            },

            showPassword: false,
            errors: {},
            errorMessage: '',
            successMessage: '',
            loading: false
        };
    },

    methods: {
        async loginUser() {
            this.errors = {};
            this.errorMessage = '';
            this.successMessage = '';
            this.loading = true;

            try {
                const response = await api.post('/login', {
                    email: this.form.email,
                    password: this.form.password
                });

                const token = response.data.token;
                const user = response.data.user;

                // Remove previous login data
                localStorage.removeItem('auth_token');
                sessionStorage.removeItem('auth_token');

                localStorage.removeItem('auth_user');
                sessionStorage.removeItem('auth_user');

                // Remember Me storage
                const storage = this.form.remember
                    ? localStorage
                    : sessionStorage;

                storage.setItem('auth_token', token);
                storage.setItem('auth_user', JSON.stringify(user));
                window.dispatchEvent(new Event('auth-changed'));

                // Set Axios authorization header
                axios.defaults.headers.common['Authorization'] =
                    `Bearer ${token}`;

                this.successMessage = 'Login successful!';

                const redirect = this.$route.query.redirect;
                const destination = typeof redirect === 'string'
                    && redirect.startsWith('/')
                    && !redirect.startsWith('//')
                    ? redirect
                    : '/';

                this.$router.replace(destination);

            } catch (error) {
                if (error.response?.status === 422) {
                    this.errors = error.response.data.errors || {};
                } else {
                    this.errorMessage =
                        error.response?.data?.message ||
                        'Login failed. Please check your credentials.';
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
.login-section {
    background: #f5f6f8;
    padding: 45px 30px;
}

.login-wrapper {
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

.login-visual {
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

/* Right Login Section */

.login-form-section {
    width: 55%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 55px 65px;
}

.login-card {
    width: 100%;
    max-width: 440px;
}

.form-heading {
    margin-bottom: 35px;
}

.form-heading h2 {
    color: #222;
    font-size: 29px;
    font-weight: 700;
    margin-bottom: 10px;
}

.form-heading p {
    color: #999;
    font-size: 14px;
}

.login-card label {
    color: #333;
    font-weight: 600;
    font-size: 14px;
    margin-bottom: 9px;
}

.login-card .form-group {
    margin-bottom: 25px;
}

.login-card .form-control {
    height: 50px;
    border: 1px solid #e5e5e5;
    border-radius: 3px;
    padding: 10px 15px;
    font-size: 14px;
}

.login-card .form-control:focus {
    border-color: #fd5f00;
    box-shadow: none;
}

/* Password Eye Button */

.password-wrapper {
    position: relative;
}

.password-wrapper .form-control {
    padding-right: 50px;
}

.password-toggle {
    position: absolute;
    top: 50%;
    right: 13px;
    transform: translateY(-50%);
    border: none;
    background: transparent;
    color: #888;
    padding: 5px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
}

.password-toggle:hover {
    color: #fd5f00;
}

.password-toggle:focus {
    outline: none;
}

/* Remember & Forgot Password */

.login-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 5px 0 25px;
    gap: 10px;
}

.remember-label {
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 0;
    cursor: pointer;
    font-weight: 400 !important;
}

.remember-label input {
    accent-color: #fd5f00;
    width: 15px;
    height: 15px;
    cursor: pointer;
}

.remember-label span {
    color: #777;
    font-size: 13px;
}

.forgot-link {
    color: #fd5f00;
    font-size: 13px;
    font-weight: 600;
}

.forgot-link:hover {
    text-decoration: underline;
}

/* Login Button */

.login-btn {
    width: 100%;
    height: 52px;
    background: #fd5f00;
    border: 1px solid #fd5f00;
    color: #fff;
    font-weight: 700;
    font-size: 13px;
    margin-top: 5px;
}

.login-btn:hover {
    background: #e65300;
    border-color: #e65300;
    color: #fff;
}

.login-btn:disabled {
    opacity: 0.7;
    cursor: not-allowed;
}

/* Register Link */

.register-text {
    text-align: center;
    margin-top: 30px;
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
    .login-section {
        padding: 30px 20px;
    }

    .login-wrapper {
        min-height: auto;
    }

    .login-visual {
        padding: 35px;
    }

    .login-form-section {
        padding: 45px 35px;
    }

    .visual-content h1 {
        font-size: 30px;
    }
}

@media (max-width: 767px) {
    .login-section {
        padding: 20px 15px;
    }

    .login-wrapper {
        flex-direction: column;
    }

    .login-visual {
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

    .login-form-section {
        width: 100%;
        padding: 40px 25px;
    }

    .form-heading h2 {
        font-size: 25px;
    }
}
</style>
