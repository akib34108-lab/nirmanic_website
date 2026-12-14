<template>
	<nav class="navbar navbar-expand-lg navbar-dark bg-dark ftco-navbar-light" id="ftco-navbar">
		<div class="container d-flex align-items-center">
			<button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#ftco-nav" aria-controls="ftco-nav" aria-expanded="false" aria-label="Toggle navigation">
				<span class="fa fa-bars"></span> Menu
			</button>
			<div class="collapse navbar-collapse" id="ftco-nav">
				<ul class="navbar-nav mr-auto">
					<li class="nav-item">
						<router-link to="/" class="nav-link" active-class="active">Home</router-link>
					</li>
					<li class="nav-item">
						<router-link to="/features" class="nav-link" active-class="active">Features</router-link>
					</li>
					<li class="nav-item">
						<router-link to="/how-it-works" class="nav-link" active-class="active">How It Works</router-link>
					</li>
					<li class="nav-item">
						<router-link to="/projects" class="nav-link" active-class="active">Projects</router-link>
					</li>
					<li class="nav-item">
						<router-link to="/about" class="nav-link" active-class="active">About</router-link>
					</li>
					<li class="nav-item">
						<router-link to="/contact" class="nav-link" active-class="active">Contact</router-link>
					</li>
				</ul>
				<a href="#" class="btn-custom" data-toggle="modal" data-target="#exampleModalCenter">Inquire Now</a>
			</div>
		</div>
	</nav>
</template>

<script>
export default {
    name: 'NavComponent'
}
</script>

<style scoped>

</style>