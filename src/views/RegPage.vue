<template>
    <div>
        <HeaderComponent />
        <NavComponent />

        <section class="register-section">
            <div class="container-fluid px-0">
                <div class="register-wrapper">

                    <!-- Left Image Section -->
                    <div class="register-visual" :style="{ backgroundImage: `url('/assets/images/project-3.jpg')` }">
                        <div class="visual-overlay"></div>
                        <div class="visual-content">
                            <h2>NIRMANIC</h2>

                            <div class="visual-line"></div>

                            <h1>Build Your Future With Us.</h1>

                            <p>
                                Discover better opportunities in real estate,
                                investment and property management with NIRMANIC.
                            </p>

                            <div class="visual-footer">
                                <span>Building Trust. Creating Value.</span>
                            </div>
                        </div>
                    </div>

                    <!-- Right Registration Section -->
                    <div class="register-form-section">
                        <div class="register-card">

                            <div class="form-heading">
                                <h2>Create Your Account</h2>
                                <p>Join NIRMANIC and get started today.</p>
                            </div>

                            <div v-if="successMessage" class="alert alert-success">
                                {{ successMessage }}
                            </div>

                            <div v-if="errorMessage" class="alert alert-danger">
                                {{ errorMessage }}
                            </div>

                            <form @submit.prevent="registerUser">

                                <div class="form-group">
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        class="form-control"
                                        v-model="form.name"
                                        placeholder="Enter your full name"
                                    >
                                    <small class="text-danger" v-if="errors.name">
                                        {{ errors.name[0] }}
                                    </small>
                                </div>

                                <div class="form-group">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        class="form-control"
                                        v-model="form.email"
                                        placeholder="Enter your email"
                                    >
                                    <small class="text-danger" v-if="errors.email">
                                        {{ errors.email[0] }}
                                    </small>
                                </div>

                                <div class="form-group">
                                    <label>Password</label>
                                    <input
                                        type="password"
                                        class="form-control"
                                        v-model="form.password"
                                        placeholder="Create a password"
                                    >
                                    <small class="text-danger" v-if="errors.password">
                                        {{ errors.password[0] }}
                                    </small>
                                </div>

                                <div class="form-group">
                                    <label>Confirm Password</label>
                                    <input
                                        type="password"
                                        class="form-control"
                                        v-model="form.password_confirmation"
                                        placeholder="Confirm your password"
                                    >
                                </div>

                                <button
                                    type="submit"
                                    class="btn btn-primary register-btn"
                                    :disabled="loading"
                                >
                                    {{ loading ? 'Creating Account...' : 'CREATE ACCOUNT' }}
                                </button>

                            </form>

                            <div class="login-text">
                                Already have an account?
                                <router-link to="/login">Login</router-link>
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
    name: 'RegPage',

    components: {
        HeaderComponent,
        NavComponent,
        FooterComponent
    },

    data() {
        return {
            form: {
                name: '',
                email: '',
                password: '',
                password_confirmation: ''
            },

            errors: {},
            errorMessage: '',
            successMessage: '',
            loading: false
        };
    },

    methods: {
        async registerUser() {
            this.errors = {};
            this.errorMessage = '';
            this.successMessage = '';

            this.loading = true;

            try {
                const response = await api.post('/register', this.form);

                this.successMessage = response.data.message;

                this.form = {
                    name: '',
                    email: '',
                    password: '',
                    password_confirmation: ''
                };

            } catch (error) {
                if (error.response?.status === 422) {
                    this.errors = error.response.data.errors || {};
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
        const loader = document.getElementById('ftco-loader')
        if (loader) {
            loader.classList.remove('show')
        }
    }
};
</script>

<style scoped>
.register-section {
    background: #f5f6f8;
    padding: 45px 30px;
}

.register-wrapper {
    display: flex;
    max-width: 1250px;
    min-height: 650px;
    margin: 0 auto;
    background: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 10px 45px rgba(0, 0, 0, 0.08);
}

/* Left Image */

.register-visual {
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

/* Right Form */

.register-form-section {
    width: 55%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 55px 65px;
}

.register-card {
    width: 100%;
    max-width: 440px;
}

.form-heading {
    margin-bottom: 32px;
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

.register-card label {
    color: #333;
    font-weight: 600;
    font-size: 14px;
    margin-bottom: 9px;
}

.register-card .form-group {
    margin-bottom: 21px;
}

.register-card .form-control {
    height: 50px;
    border: 1px solid #e5e5e5;
    border-radius: 3px;
    padding: 10px 15px;
    font-size: 14px;
}

.register-card .form-control:focus {
    border-color: #fd5f00;
    box-shadow: none;
}

.register-btn {
    width: 100%;
    height: 52px;
    background: #fd5f00;
    border: 1px solid #fd5f00;
    color: #fff;
    font-weight: 700;
    font-size: 13px;
    margin-top: 8px;
}

.register-btn:hover {
    background: #e65300;
    border-color: #e65300;
    color: #fff;
}

.register-btn:disabled {
    opacity: 0.7;
    cursor: not-allowed;
}

.login-text {
    text-align: center;
    margin-top: 27px;
    color: #999;
    font-size: 14px;
}

.login-text a {
    color: #fd5f00;
    font-weight: 700;
    margin-left: 3px;
}

/* Responsive */

@media (max-width: 991px) {
    .register-section {
        padding: 30px 20px;
    }

    .register-wrapper {
        min-height: auto;
    }

    .register-visual {
        padding: 35px;
    }

    .register-form-section {
        padding: 45px 35px;
    }

    .visual-content h1 {
        font-size: 30px;
    }
}

@media (max-width: 767px) {
    .register-section {
        padding: 20px 15px;
    }

    .register-wrapper {
        flex-direction: column;
    }

    .register-visual {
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

    .register-form-section {
        width: 100%;
        padding: 40px 25px;
    }

    .form-heading h2 {
        font-size: 25px;
    }
}
</style>
