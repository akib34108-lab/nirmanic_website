<template>
    <HeaderComponent />
    <NavComponent />
	<section class="hero-wrap js-fullheight" style="background-image: url('/assets/images/bg_1.jpg');" data-stellar-background-ratio="0.5">
		<div class="overlay"></div>
		<div class="container">
			<div class="row no-gutters slider-text js-fullheight align-items-center" data-scrollax-parent="true">
				<div class="col-lg-6 ftco-animate">
					<div class="mt-5">
						<h1 class="mb-4">We Build <br>Great Projects</h1>
						<p class="mb-4">Nirmanic is a smart real estate investment and construction management platform that brings shareholders, investments, and building development together. We make project management more transparent, organized, and efficient from investment to completion.</p>
						<p>
							<router-link to="/our-services" class="btn btn-primary">Our Services</router-link>
							<router-link to="/contact" class="btn btn-white ml-2">Message Us</router-link>
						</p>
					</div>
				</div>
			</div>
		</div>
	</section>

	<section class="ftco-section ftco-no-pt ftco-no-pb ftco-services-2">
		<div class="container">
			<div class="row no-gutters d-flex">
				<div class="col-lg-4 d-flex align-self-stretch ftco-animate">
					<div class="media block-6 services d-flex">
						<div class="icon justify-content-center align-items-center d-flex"><span class="flaticon-engineer-1"></span></div>
						<div class="media-body pl-4">
							<h3 class="heading mb-3">Quality Construction</h3>
							<p>We focus on quality construction, modern building
                            standards and reliable solutions to create durable
                            and sustainable properties.</p>
						</div>
					</div>      
				</div>
				<div class="col-lg-4 d-flex align-self-stretch ftco-animate">
					<div class="media block-6 services services-2 d-flex">
						<div class="icon justify-content-center align-items-center d-flex"><span class="flaticon-worker-1"></span></div>
						<div class="media-body pl-4">
							<h3 class="heading mb-3">Professional Liability</h3>
							<p>Our professional approach ensures proper planning,
                            efficient project coordination and responsible
                            execution throughout every development stage.</p>
						</div>
					</div>      
				</div>
				<div class="col-lg-4 d-flex align-self-stretch ftco-animate">
					<div class="media block-6 services d-flex">
						<div class="icon justify-content-center align-items-center d-flex"><span class="flaticon-engineer"></span></div>
						<div class="media-body pl-4">
							<h3 class="heading mb-3">Dedicated To Our Clients</h3>
							<p>We prioritize customer needs, transparent
                            communication and dependable service to build
                            lasting relationships with our clients.</p>
						</div>
					</div>      
				</div>
			</div>
		</div>
	</section>

	<section class="ftco-section" id="about-section">
		<div class="container">
			<div class="row">
				<div class="col-md-6 d-flex align-items-stretch">
					<div class="about-wrap img w-100" style="background-image: url(/assets/images/about.jpg);">
						<div class="icon d-flex align-items-center justify-content-center"><span class="flaticon-crane"></span></div>
					</div>
				</div>
				<div class="col-md-6 py-5 pl-md-5">
					<div class="row justify-content-center mb-4 pt-md-4">
						<div class="col-md-12 heading-section ftco-animate">
							<span class="subheading">Welcome to NIRMANIC</span>
							<h2 class="mb-4">NIRMANIC A Construction Company</h2>
							<div class="d-flex about">
								<div class="icon"><span class="flaticon-hammer"></span></div>
								<h3>We're in this business since 2015 and We provide the best insdustrial services</h3>
							</div>
							<p>NIRMANIC is committed to delivering reliable real estate and construction solutions through quality workmanship, professional expertise and transparent practices. We strive to turn our clients' visions into reality by creating sustainable properties and building lasting relationships based on trust and satisfaction.</p>
							<div class="d-flex video-image align-items-center mt-md-4">
								<a href="https://www.youtube.com/watch?v=2JflEdGVSmM" class="video img d-flex align-items-center justify-content-center popup-youtube" style="background-image: url(/assets/images/about-2.jpg);">
									<span class="fa fa-play-circle"></span>
								</a>
								<h4 class="ml-4">This is how we work on our projects, Watch video</h4>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<section class="ftco-intro mb-4">
		<div class="container">
			<div class="row justify-content-center">
				<div class="col-md-12 text-center">
					<div class="img"  style="background-image: url(/assets/images/bg_2.jpg);">
						<div class="overlay"></div>
						<h2>Providing Personalized and High Quality Services</h2>
						<p>We turn your dream building into reality with quality and trust.</p>
						<p class="mb-0"><router-link to="/contact" class="btn btn-primary px-4 py-3">Message Us</router-link></p>
					</div>
				</div>
			</div>
		</div>
	</section>

	<section class="ftco-section ftco-no-pt ftco-no-pb ftco-counter">
		<div class="img image-overlay" style="background-image: url(/assets/images/about-3.jpg);"></div>
		<div class="container">
			<div class="row no-gutters">
				<div class="col-md-6 py-5 bg-secondary aside-stretch">
					<div class="heading-section heading-section-white p-4 pl-md-0 py-md-5 pr-md-5">
						<span class="subheading">NIRMANIC A Construction Company</span>
						<h2 class="mb-4">Best Provider for Industrial Services</h2>
						<h4>Building quality properties with trust and excellence.</h4>
						<p>We deliver reliable real estate and construction solutions tailored to your needs.</p>
					</div>
				</div>
				<div class="col-md-6 d-flex align-items-center">
					<div class="row">
						<div class="col-md-12 d-flex counter-wrap ftco-animate">
							<div class="block-18 bg-primary d-flex align-items-center justify-content-between">
								<div class="icon d-flex align-items-center justify-content-center"><span class="flaticon-engineer"></span></div>
								<div class="text">
									<strong class="number" :data-number="projectCount">{{ projectCount }}</strong>
                                    <span>Projects Completed</span>
								</div>
							</div>
						</div>
						<div class="col-md-12 d-flex counter-wrap ftco-animate">
							<div class="block-18 d-flex align-items-center justify-content-between">
								<div class="icon d-flex align-items-center justify-content-center"><span class="flaticon-worker-1"></span></div>
								<div class="text">
									<strong class="number" :data-number="clientCount">{{ clientCount }}</strong>
                                    <span>Happy Clients</span>
								</div>
							</div>
						</div>
						<div v-if="countsError" class="col-md-12 text-center">
                            <p>{{ countsError }}</p>
                        </div>
					</div>
				</div>
			</div>
		</div>
	</section>
	<section class="ftco-section ftco-no-pt ftco-no-pb testimony-section img">
		<div class="overlay"></div>
		<div class="container">
			<div class="row ftco-animate justify-content-center">
				<div class="col-md-6 p-4 pl-md-0 py-md-5 pr-md-5 aside-stretch d-flex align-items-center">
					<div class="heading-section heading-section-white">
						<span class="subheading" style="color:#fff;">Read Testimonials</span>
						<h2 class="mb-4" style="font-size: 50px;">It's always a joy to hear that the work we do has positively reviews</h2>
					</div>
				</div>
				<div class="col-md-6 pl-md-5 py-4 py-md-5 aside-stretch-right">
					<div class="carousel-testimony owl-carousel ftco-owl">

						<div class="item">
							<div class="testimony-wrap py-4 pb-5 d-flex justify-content-between align-items-end">
								<div class="user-img" style="background-image: url(/assets/images/person_1.jpg)">
									<span class="quote d-flex align-items-center justify-content-center">
										<i class="fa fa-quote-left"></i>
									</span>
								</div>
								<div class="text">
									<p class="mb-4">NIRMANIC made our apartment buying experience smooth and transparent. Highly recommended!</p>
									<p class="name">Rahim Ahmed</p>
									<span class="position">Apartment Buyer</span>
								</div>
							</div>
						</div>

						<div class="item">
							<div class="testimony-wrap py-4 pb-5 d-flex justify-content-between align-items-end">
								<div class="user-img" style="background-image: url(/assets/images/person_2.jpg)">
									<span class="quote d-flex align-items-center justify-content-center">
										<i class="fa fa-quote-left"></i>
									</span>
								</div>
								<div class="text">
									<p class="mb-4">Excellent construction quality and professional service. Truly satisfied with their work.</p>
									<p class="name">Nusrat Jahan</p>
									<span class="position">Property Owner</span>
								</div>
							</div>
						</div>

						<div class="item">
							<div class="testimony-wrap py-4 pb-5 d-flex justify-content-between align-items-end">
								<div class="user-img" style="background-image: url(/assets/images/person_3.jpg)">
									<span class="quote d-flex align-items-center justify-content-center">
										<i class="fa fa-quote-left"></i>
									</span>
								</div>
								<div class="text">
									<p class="mb-4">Their team maintained clear communication and handled everything professionally.</p>
									<p class="name">Tanvir Hasan</p>
									<span class="position">Investor</span>
								</div>
							</div>
						</div>

						<div class="item">
							<div class="testimony-wrap py-4 pb-5 d-flex justify-content-between align-items-end">
								<div class="user-img" style="background-image: url(/assets/images/person_1.jpg)">
									<span class="quote d-flex align-items-center justify-content-center">
										<i class="fa fa-quote-left"></i>
									</span>
								</div>
								<div class="text">
									<p class="mb-4">A reliable team with quality service and great attention to customer needs.</p>
									<p class="name">Sadia Islam</p>
									<span class="position">Client</span>
								</div>
							</div>
						</div>

						<div class="item">
							<div class="testimony-wrap py-4 pb-5 d-flex justify-content-between align-items-end">
								<div class="user-img" style="background-image: url(/assets/images/person_3.jpg)">
									<span class="quote d-flex align-items-center justify-content-center">
										<i class="fa fa-quote-left"></i>
									</span>
								</div>
								<div class="text">
									<p class="mb-4">Professional planning, transparent process and a wonderful overall experience.</p>
									<p class="name">Imran Hossain</p>
									<span class="position">Shareholder</span>
								</div>
							</div>
						</div>

					</div>
				</div>
			</div>
		</div>
	</section>

	<section class="ftco-section bg-light">
		<div class="container">
			<div class="row justify-content-center mb-5 pb-3">
				<div class="col-md-10 heading-section text-center ftco-animate">
					<span class="subheading">Our Blog</span>
					<h2 class="mb-4">Latest Blog Updates</h2>
				</div>
			</div>
			<div class="row d-flex">
				<div class="col-lg-4 ftco-animate">
					<div class="blog-entry">
						<a href="blog-single.html" class="block-20" style="background-image: url('/assets/images/image_1.jpg');">
						</a>
						<div class="text d-block">
							<div class="meta">
								<p>
									<a href="#"><span class="fa fa-calendar mr-2"></span>Sept. 06, 2020</a>
									<a href="#"><span class="fa fa-user mr-2"></span>Admin</a>
									<a href="#" class="meta-chat"><span class="fa fa-comment mr-2"></span> 3</a>
								</p>
							</div>
							<h3 class="heading"><a href="#">Best for any industrial &amp; business solution</a></h3>
							<p><a href="blog.html" class="btn btn-secondary py-2 px-3">Read more</a></p>
						</div>
					</div>
				</div>

				<div class="col-lg-4 ftco-animate">
					<div class="blog-entry">
						<a href="blog-single.html" class="block-20" style="background-image: url('/assets/images/image_2.jpg');">
						</a>
						<div class="text d-block">
							<div class="meta">
								<p>
									<a href="#"><span class="fa fa-calendar mr-2"></span>Sept. 06, 2020</a>
									<a href="#"><span class="fa fa-user mr-2"></span>Admin</a>
									<a href="#" class="meta-chat"><span class="fa fa-comment mr-2"></span> 3</a>
								</p>
							</div>
							<h3 class="heading"><a href="#">Best for any industrial &amp; business solution</a></h3>
							<p><a href="blog.html" class="btn btn-secondary py-2 px-3">Read more</a></p>
						</div>
					</div>
				</div>
				<div class="col-lg-4 ftco-animate">
					<div class="blog-entry">
						<a href="blog-single.html" class="block-20" style="background-image: url('/assets/images/image_3.jpg');">
						</a>
						<div class="text d-block">
							<div class="meta">
								<p>
									<a href="#"><span class="fa fa-calendar mr-2"></span>Sept. 06, 2020</a>
									<a href="#"><span class="fa fa-user mr-2"></span>Admin</a>
									<a href="#" class="meta-chat"><span class="fa fa-comment mr-2"></span> 3</a>
								</p>
							</div>
							<h3 class="heading"><a href="#">Best for any industrial &amp; business solution</a></h3>
							<p><a href="blog.html" class="btn btn-secondary py-2 px-3">Read more</a></p>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
	<FooterComponent />
</template>

<script>
import api from '@/api'
import FooterComponent from '@/components/FooterComponent.vue';
import HeaderComponent from '@/components/HeaderComponent.vue'
import NavComponent from '@/components/NavComponent.vue'

export default {
    name: 'HomePage',
    components: {
        HeaderComponent,
        NavComponent,
        FooterComponent
    },
	data() {
        return {
            projectCount: 0,
            clientCount: 0,
            countsError: null,
        }
    },

    methods: {
        async getAboutCounts() {
            try {
                const response = await api.get('/public/projects')

                this.projectCount = response.data.project_count
                this.clientCount = response.data.client_count

            } catch (error) {
                console.error('About counts API error:', error)
                this.countsError = 'Unable to load company statistics.'
            }
        },
    },

    async mounted() {
        await Promise.all([
            this.getAboutCounts()
        ])

        const script = document.createElement('script')
        script.src = '/assets/js/main.js'
        document.body.appendChild(script)
    }
}

</script>

<style scoped>

</style>