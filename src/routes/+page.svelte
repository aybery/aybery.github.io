<script lang="ts">
	import CopyEmail from '$lib/components/CopyEmail.svelte';
	import Shelf from '$lib/components/Shelf.svelte';
	import { music, projects } from '$lib/shelves';
</script>

<main>
	<header class="column">
		<h1>Louis Abery</h1>
		<div>
			<p>
				I write software and make music. This is my shelf :)
			</p>
			<nav>
				<a href="#projects">Projects</a>
				<a href="https://github.com/aybery">GitHub</a>
				<a href="#contact">Contact</a>
			</nav>
		</div>
	</header>

	<Shelf
		id="projects"
		heading="Projects"
		lead="Press a CD to open it, then press the disc to give it a spin."
		cds={projects}
	/>
	<Shelf
		id="music"
		heading="Music"
		lead="Some music stuff here!"
		cds={music}
	/>

	<section id="contact" class="column">
		<h2>Say hello</h2>
		<p>About a job, a project or a CD I should own.</p>
		<CopyEmail email="louis@abery.com" />
	</section>
</main>

<style>
	header {
		display: grid;
		/* min-content is as wide as the longest word, so the name stacks on two lines. */
		grid-template-columns: min-content 1fr;
		align-items: last baseline;
		gap: 20px clamp(36px, 8vw, 112px);
		padding-top: 62px;
		padding-bottom: 64px;
	}

	h1 {
		margin: -0.06em 0 0 -0.045em;
		font-size: clamp(54px, 13.4vw, 138px);
		font-stretch: 88%;
		line-height: 0.86;
		letter-spacing: -0.04em;
	}

	header p {
		max-width: 36ch;
		font-size: clamp(19px, 2vw, 23px);
		line-height: 1.42;
	}

	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 8px 26px;
		margin-top: 22px;
	}

	#contact {
		padding-bottom: 64px;
	}

	#contact h2 {
		font-size: clamp(38px, 7vw, 60px);
		font-weight: 750;
		font-stretch: 88%;
		line-height: 1;
		letter-spacing: -0.035em;
	}

	#contact p {
		margin: 10px 0 22px;
		font-size: 19px;
	}

	@media (max-width: 700px) {
		header {
			grid-template-columns: 1fr;
			padding-top: 34px;
			padding-bottom: 46px;
		}

		h1 {
			font-size: 15.4vw;
			white-space: nowrap;
		}
	}
</style>
