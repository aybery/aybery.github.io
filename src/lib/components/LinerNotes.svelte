<script lang="ts">
	import type { CdInfo } from '$lib/shelves';

	let { cd }: { cd: CdInfo } = $props();
</script>

<div class="notes">
	<div>
		<h3>{cd.title}</h3>
		<p class="status">{cd.status}</p>
		<p class="description">{cd.description}</p>

		{#if cd.note}
			<h4>{cd.note.heading}</h4>
			<p>{cd.note.text}</p>
		{/if}

		{#if cd.link}
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- always another website -->
			<a href={cd.link.href}>{cd.link.text}</a>
		{/if}
	</div>

	<div>
		<h4 class="first">{cd.tracksHeading}</h4>
		<ol>
			{#each cd.tracks as track, i (track.name)}
				<li>
					<span class="quiet">{i + 1}</span>
					<span class:quiet={track.done === false}>{track.name}</span>
					{#if track.done !== undefined}
						<span class="quiet">{track.done ? 'Done' : 'To do'}</span>
					{/if}
				</li>
			{/each}
		</ol>

		{#if cd.builtWith}
			<h4>Built with</h4>
			<p>{cd.builtWith}</p>
		{/if}
	</div>
</div>

<style>
	.notes {
		display: grid;
		grid-template-columns: 1fr 1.15fr;
		gap: 22px 8%;
		animation: arrive var(--notes-duration) var(--open-easing);
	}

	@keyframes arrive {
		from {
			opacity: 0;
			translate: 0 8px;
		}
	}

	h3 {
		font-size: 32px;
		font-weight: 720;
		line-height: 1.08;
		letter-spacing: -0.02em;
	}

	h4 {
		margin-top: 20px;
		font-weight: 650;
	}

	h4.first {
		margin-top: 0;
	}

	p {
		max-width: 42ch;
	}

	.status {
		margin-top: 4px;
		color: var(--brass);
		font-weight: 600;
	}

	.description {
		margin-top: 10px;
	}

	a {
		display: inline-block;
		margin-top: 16px;
	}

	li {
		display: grid;
		grid-template-columns: 2em 1fr auto;
		padding: 8px 0;
		border-bottom: 1px solid var(--line);
	}

	.quiet {
		color: var(--soft);
	}

	@media (max-width: 700px) {
		.notes {
			grid-template-columns: 1fr;
		}
	}
</style>
