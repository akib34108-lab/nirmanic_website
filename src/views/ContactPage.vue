<template>
    <HeaderComponent />
    <NavComponent />
	<section class="hero-wrap hero-wrap-2" style="background-image: url('/assets/images/bg_2.jpg');" data-stellar-background-ratio="0.5">
		<div class="overlay"></div>
		<div class="container">
			<div class="row no-gutters slider-text align-items-end justify-content-start">
				<div class="col-md-9 ftco-animate pb-5">
					<p class="breadcrumbs"><span class="mr-2"><a href="index.html">Home <i class="fa fa-chevron-right"></i></a></span> <span>Contact us <i class="fa fa-chevron-right"></i></span></p>
					<h1 class="mb-3 bread">Contact us</h1>
				</div>
			</div>
		</div>
	</section>

	<section class="ftco-section contact-section ftco-no-pb" id="contact-section">
		<div class="container">
			<div class="row justify-content-center mb-5 pb-3">
				<div class="col-md-7 heading-section text-center ftco-animate">
					<span class="subheading">Contact us</span>
					<h2 class="mb-4">Message us for more details</h2>
					<p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
				</div>
			</div>

			<div class="row block-9">
				<div class="col-md-8">
					<form @submit.prevent="submitInquiry" class="p-4 p-md-5 contact-form" novalidate>
						<div v-if="successMessage" class="alert alert-success" role="alert">{{ successMessage }}</div>
						<div v-if="errorMessage" class="alert alert-danger" role="alert">{{ errorMessage }}</div>
						<div class="row">
							<div class="col-md-6">
								<div class="form-group">
									<input v-model.trim="form.name" type="text" class="form-control" :class="{ 'is-invalid': errors.name }" placeholder="Your Name" maxlength="150" :disabled="submitting">
									<small v-if="errors.name" class="text-danger">{{ errors.name[0] }}</small>
								</div>
							</div>
							<div class="col-md-6">
								<div class="form-group">
									<input v-model.trim="form.email" type="email" class="form-control" :class="{ 'is-invalid': errors.email }" placeholder="Your Email" maxlength="150" :disabled="submitting">
									<small v-if="errors.email" class="text-danger">{{ errors.email[0] }}</small>
								</div>
							</div>
							<div class="col-md-12">
								<div class="form-group">
									<input v-model.trim="form.subject" type="text" class="form-control" :class="{ 'is-invalid': errors.subject }" placeholder="Subject" maxlength="255" :disabled="submitting">
									<small v-if="errors.subject" class="text-danger">{{ errors.subject[0] }}</small>
								</div>
							</div>
							<div class="col-md-12">
								<div class="form-group">
									<textarea v-model.trim="form.message" name="message" id="message" cols="30" rows="7" class="form-control" :class="{ 'is-invalid': errors.message }" placeholder="Message" :disabled="submitting"></textarea>
									<small v-if="errors.message" class="text-danger">{{ errors.message[0] }}</small>
								</div>
							</div>
							<div class="col-md-12">
								<div class="form-group">
									<input type="submit" :value="submitting ? 'Sending...' : 'Send Message'" class="btn btn-primary py-3 px-5" :disabled="submitting">
								</div>
							</div>
						</div>
					</form>
					
				</div>

				<div class="col-md-4 d-flex pl-md-5">
					<div class="row">
						<div class="dbox w-100 d-flex ftco-animate">
							<div class="icon d-flex align-items-center justify-content-center">
								<span class="fa fa-map-marker"></span>
							</div>
							<div class="text">
								<p><span>Address:</span> General Post Office (GPO), New Market, Chattogram</p>
							</div>
						</div>
						<div class="dbox w-100 d-flex ftco-animate">
							<div class="icon d-flex align-items-center justify-content-center">
								<span class="fa fa-phone"></span>
							</div>
							<div class="text">
								<p><span>Phone:</span> <a href="tel://1234567920">+ 1235 2355 98</a></p>
							</div>
						</div>
						<div class="dbox w-100 d-flex ftco-animate">
							<div class="icon d-flex align-items-center justify-content-center">
								<span class="fa fa-paper-plane"></span>
							</div>
							<div class="text">
								<p><span>Email:</span> <a href="mailto:nirmanic@yoursite.com">nirmanic@example.com</a></p>
							</div>
						</div>
						<div class="dbox w-100 d-flex ftco-animate">
							<div class="icon d-flex align-items-center justify-content-center">
								<span class="fa fa-globe"></span>
							</div>
							<div class="text">
								<p><span>Go to Admin panel</span> <a href="https://nirmanic.blognest.tech/">nirmanic.blognest.tech</a></p>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div class="row mt-5">
				<div class="col-md-12">
					<div class="contact-location-map">
						<iframe
							title="Nirmanic location map"
							src="https://www.google.com/maps?q=General+Post+Office+(GPO),+New+Market,+Chattogram&output=embed"
							width="100%"
							height="450"
							style="border:0;"
							loading="lazy"
							referrerpolicy="no-referrer-when-downgrade"
							allowfullscreen
						></iframe>
					</div>
				</div>
			</div>
		</div>
	</section>
	<FooterComponent />
</template>

<script>
import FooterComponent from '@/components/FooterComponent.vue';
import HeaderComponent from '@/components/HeaderComponent.vue'
import NavComponent from '@/components/NavComponent.vue'
import api from '@/api'

export default {
    name: 'ContactPage',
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
				subject: '',
				message: ''
			},
			errors: {},
			successMessage: '',
			errorMessage: '',
			submitting: false
		}
	},
	methods: {
		validateForm() {
			const errors = {}
			if (!this.form.name) errors.name = ['Name is required.']
			else if (this.form.name.length > 150) errors.name = ['Name may not be greater than 150 characters.']

			if (!this.form.email) errors.email = ['Email is required.']
			else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.form.email)) errors.email = ['Please enter a valid email address.']
			else if (this.form.email.length > 150) errors.email = ['Email may not be greater than 150 characters.']

			if (!this.form.subject) errors.subject = ['Subject is required.']
			else if (this.form.subject.length > 255) errors.subject = ['Subject may not be greater than 255 characters.']

			if (!this.form.message) errors.message = ['Message is required.']

			this.errors = errors
			return Object.keys(errors).length === 0
		},
		async submitInquiry() {
			if (this.submitting || !this.validateForm()) return

			this.submitting = true
			this.successMessage = ''
			this.errorMessage = ''

			try {
				const response = await api.post('/public/contact-inquiries', this.form)
				this.successMessage = response.data.message || 'Your message has been sent successfully.'
				this.form = { name: '', email: '', subject: '', message: '' }
				this.errors = {}
			} catch (error) {
				if (error.response?.status === 422) {
					this.errors = error.response.data.errors || {}
					this.errorMessage = 'Please correct the highlighted fields.'
				} else {
					this.errorMessage = error.response?.data?.message || 'Unable to send your inquiry. Please try again.'
				}
			} finally {
				this.submitting = false
			}
		}
	},
	mounted() {
		const script = document.createElement('script')
		script.src = '/assets/js/main.js'
		document.body.appendChild(script)
	}
}

</script>

<style scoped>
.contact-location-map {
	width: 100%;
	margin-bottom: 3rem;
	border-radius: 4px;
	overflow: hidden;
	box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
}

.contact-location-map iframe {
	display: block;
}

@media (max-width: 767.98px) {
	.contact-location-map iframe {
		height: 320px;
	}
}
</style>