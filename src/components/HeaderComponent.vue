<template>
<div class="py-1 top">
		<div class="container">
			<div class="row">
				<div class="col-sm text-center text-md-left mb-md-0 mb-2 pr-md-4 d-flex topper align-items-center">
					<p class="mb-0 w-100">
						<span class="fa fa-envelope"></span>
						<span class="text"> nirmanic@example.com</span>
					</p>
				</div>
				<div class="col-sm justify-content-center d-flex mb-md-0 mb-2">
					<div class="social-media">
						<p class="mb-0 d-flex">
							<a href="#" class="d-flex align-items-center justify-content-center"><span class="fa fa-facebook" title="Facebook"><i class="sr-only">Facebook</i></span></a>
							<a href="#" class="d-flex align-items-center justify-content-center"><span class="fa fa-twitter" title="Twitter"><i class="sr-only">Twitter</i></span></a>
							<a href="#" class="d-flex align-items-center justify-content-center"><span class="fa fa-instagram" title="Instagram"><i class="sr-only">Instagram</i></span></a>
							<a href="#" class="d-flex align-items-center justify-content-center"><span class="fa fa-dribbble" title="Dribbble"><i class="sr-only">Dribbble</i></span></a>
						</p>
					</div>
				</div>
				<div class="col-sm-12 col-md-6 col-lg-7 d-flex topper align-items-center text-lg-right justify-content-end">
					<p class="mb-0 register-link">
						<button v-if="isLoggedIn" @click="logout" class="btn btn-primary">Sign Out</button>
						<router-link v-else to="/register" class="btn btn-primary">Login / Sign Up</router-link>
					</p>
				</div>
			</div>
		</div>
	</div>
	<div class="pt-4 pb-5">
		<div class="container">
			<div class="row d-flex align-items-start align-items-center px-3 px-md-0">
				<div class="col-md-4 d-flex mb-2 mb-md-0">
					<a class="navbar-brand d-flex flex-column align-items-center" href="index.html">
						<img src="/assets/images/logo.svg" alt="Logo" style="width: 150px;">
						<span><small>Construction Company</small></span>
					</a>
				</div>
                <div class="col-md-4 d-flex topper mb-md-0 mb-2 align-items-center">
                    <a href="tel:+123445678910"
                    class="d-flex align-items-center"
                    style="color: inherit; text-decoration: none;">

                        <div class="icon d-flex justify-content-center align-items-center">
                            <span class="fa fa-phone"></span>
                        </div>

                        <div class="pr-md-4 pl-md-3 pl-3 text">
                            <p class="con">
                                <span>Free Call</span>
                                <span> +1 234 456 78910</span>
                            </p>
                            <p class="con">Call Us Now 24/7 Customer Support</p>
                        </div>

                    </a>
                </div>
				<div class="col-md-4 d-flex topper mb-md-0 align-items-center">
                    <a href="https://www.google.com/maps/search/?api=1&query=General+Post+Office+GPO+New+Market+Chattogram"
                            target="_blank"
                            style="color: inherit; text-decoration: none;" class="d-flex align-items-center">
                        <div class="icon d-flex justify-content-center align-items-center"><span class="fa fa-map-marker"></span>
                        </div>
                        <div class="text pl-3 pl-md-3">
                            <p class="hr"><span>Our Location</span></p>
                            <p class="con">General Post Office (GPO), New Market, Chattogram
                            </p>
                        </div>
                    </a>
				</div>
			</div>
		</div>
	</div>
</template>


<script>
export default {
    name: 'HeaderComponent',

    data() {
        return {
            isLoggedIn: false
        };
    },

    methods: {
        checkLoginStatus() {
            this.isLoggedIn = !!(
                localStorage.getItem('auth_token') ||
                sessionStorage.getItem('auth_token')
            );
        },

        logout() {
			const confirmed = window.confirm(
				'Are you sure you want to sign out?'
			);

			if (!confirmed) {
				return;
			}

			localStorage.removeItem('auth_token');
			sessionStorage.removeItem('auth_token');

			localStorage.removeItem('auth_user');
			sessionStorage.removeItem('auth_user');

			this.isLoggedIn = false;

			window.dispatchEvent(new Event('auth-changed'));

			this.$router.push('/login');
		}
    },

    mounted() {
        this.checkLoginStatus();

        window.addEventListener(
            'auth-changed',
            this.checkLoginStatus
        );
    },

    beforeUnmount() {
        window.removeEventListener(
            'auth-changed',
            this.checkLoginStatus
        );
    }
};
</script>


<style scoped>

</style>