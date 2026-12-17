<script lang="ts">
	import CopyEmail from '$lib/components/CopyEmail.svelte';
	import Divider from '$lib/components/Divider.svelte';
	import Experience from '$lib/components/Experience.svelte';
	import Shelf from '$lib/components/Shelf.svelte';
	import { offTheClock, projects } from '$lib/shelves';
</script>

<main>
	<header class="column">
		<h1>Louis Abery</h1>
		<div>
			<p>I write software and make music.</p>
			<p class="looking">
				Computer Science and Music Production graduate, looking for a graduate or junior role.
				Currently based near London.
			</p>
			<nav>
				<a href="https://github.com/aybery">GitHub&#8599&#xFE0E</a>
				<a href="#projects">Projects</a>
				<a href="#experience">Experience</a>
				<a href="#contact">Contact</a>
			</nav>
		</div>
	</header>

	<Divider />

	<Shelf
		id="projects"
		heading="Projects"
		lead="Press a CD to open it, then press the disc to give it a spin."
		cds={projects}
	/>

	<Divider />

	<Experience />

	<Divider />

	<Shelf
		id="off-the-clock"
		heading="Off the clock"
		lead="What I do when I'm not at a computer, and sometimes when I am."
		cds={offTheClock}
	/>

	<section id="contact" class="column">
		<h2>Say hello</h2>
		<p>
			About a job, a project or a CD I should own. Email me or connect on <a
				href="https://www.linkedin.com/in/louisabery/">Linkedin</a
			>.
		</p>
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

	header .looking {
		max-width: 46ch;
		margin-top: 12px;
		color: var(--soft);
		font-size: 17px;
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

		nav {
			column-gap: 18px;
		}
	}
</style>
