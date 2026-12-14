<script lang="ts">
	import type { CdInfo } from '$lib/shelves';
	import Cd from './Cd.svelte';
	import LinerNotes from './LinerNotes.svelte';

	interface Props {
		id: string;
		heading: string;
		lead: string;
		cds: CdInfo[];
	}

	let { id, heading, lead, cds }: Props = $props();

	// The shelf remembers one number. The open CD and its notes follow from it.
	let openIndex = $state(0);
	let openCd = $derived(cds[openIndex]);

	// Becomes true the first time the shelf is on screen, which starts the hop.
	let seen = $state(false);

	// The browser tells us when the shelf appears, so we never listen to scrolling.
	function watch(shelf: HTMLElement) {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				seen = true;
				observer.disconnect();
			},
			{ threshold: 0.6 }
		);
		observer.observe(shelf);
		return () => observer.disconnect();
	}
</script>

<section {id}>
	<div class="intro column">
		<h2>{heading}</h2>
		<p>{lead}</p>
	</div>

	<div class="window">
		<div {@attach watch}>
			<div class={['case', { crowded: cds.length > 4, seen }]} style:--count={cds.length}>
				{#each cds as cd, i (cd.title)}
					<div class="slot" style:--order={i}>
						<Cd
							{cd}
							{seen}
							open={i === openIndex}
							onopen={() => (openIndex = i)}
							notesId="{id}-notes"
						/>
					</div>
				{/each}
			</div>
		</div>
	</div>

	<div class="notes column" id="{id}-notes" aria-live="polite">
		<!-- #key rebuilds the notes when the CD changes, which replays their animation. -->
		{#key openCd}
			<LinerNotes cd={openCd} />
		{/key}
	</div>
</section>

<style>
	.intro {
		padding-bottom: 24px;
	}

	.intro p {
		margin-top: 4px;
		max-width: 56ch;
		color: var(--soft);
	}

	/*
		A gap in the solid panel, so the page's own gingham shows through the shelf.
		Only the strips either side of the shelf are painted.
	*/
	.window {
		position: relative;
		display: grid;
		grid-template-columns: 1fr min(940px, 93%) 1fr;
	}

	.window::before,
	.window::after {
		content: '';
		background: var(--wall);
	}

	.case {
		--spine-width: 38px;
		container-type: inline-size; /* lets the CDs measure the shelf with cqw */
		display: flex;
		align-items: flex-end;
		gap: 2px;
		height: 270px;
		padding: 0 8px;
		overflow: hidden;
		/* One flat colour. There is no back, so the cloth shows through. */
		border: 5px solid var(--shelf);
		border-bottom-width: 12px;
	}

	/* Each CD hops in turn, to show they can be pressed. */
	.slot {
		display: contents;
	}

	.seen .slot > :global(.cd) {
		animation: hop var(--hop-duration) calc(var(--hop-delay) + var(--order) * var(--hop-gap))
			ease-in-out;
	}

	@keyframes hop {
		35% {
			transform: translateY(calc(-1 * var(--hop-height)));
		}
		65% {
			transform: translateY(0);
		}
		82% {
			transform: translateY(calc(-0.25 * var(--hop-height)));
		}
	}

	.notes {
		min-height: 400px;
		padding-top: 34px;
		padding-bottom: 74px;
	}

	/* The music notes are shorter, so they need less room kept for them. */
	section:has(.crowded) .notes {
		min-height: 304px;
	}

	@media (max-width: 700px) {
		.case {
			--spine-width: 30px;
			height: 212px;
			padding: 0 4px;
		}

		.crowded {
			--spine-width: 24px;
			--peek: 36px;
		}

		.notes {
			padding-top: 28px;
		}
	}
</style>
