<script lang="ts">
	import type { CdInfo } from '$lib/shelves';
	import Sleeve from './Sleeve.svelte';

	interface Props {
		cd: CdInfo;
		/** The Shelf decides this, so only one CD can be open at a time. */
		open: boolean;
		/** True once the shelf has scrolled into view. The disc waits for it. */
		seen: boolean;
		/** Called when the spine is pressed, like a listener in Java. */
		onopen: () => void;
		/** The id of the notes this CD controls, for screen readers. */
		notesId: string;
	}

	let { cd, open, seen, onopen, notesId }: Props = $props();

	// Only ever goes up. CSS animates from the old angle to the new one.
	let turns = $state(0);
</script>

<article
	class={['cd', { open, out: open && seen }]}
	style:--colour={cd.colour}
	style:--print={cd.ink}
	style:--turns={turns}
>
	<button type="button" class="spine" aria-expanded={open} aria-controls={notesId} onclick={onopen}>
		{cd.title}
	</button>

	<!-- The sleeve is part of the button too, so there is plenty to press on a phone. -->
	<button
		type="button"
		class="inside"
		aria-label="Spin the {cd.title} disc"
		onclick={() => (turns += 3)}
	>
		<span class="disc"></span>
		<span class="sleeve"><Sleeve {cd} /></span>
	</button>
</article>

<style>
	/* The timings and sizes to tinker with are in src/routes/layout.css. */
	.cd {
		--height: 226px;
		/* Square if it fits, otherwise whatever the closed CDs leave free (100cqw is the shelf). */
		--sleeve-width: min(
			var(--height),
			100cqw - var(--count) * (var(--spine-width) + 2px) - var(--peek)
		);
		display: flex;
		flex: 0 0 var(--spine-width);
		min-width: 0;
		height: var(--height);
		transition: flex-basis var(--open-duration) var(--open-easing);
	}

	.cd.open {
		/* Room for the spine, the sleeve and the bit of disc that shows. */
		flex-basis: calc(var(--spine-width) + var(--sleeve-width) + var(--peek));
	}

	button {
		cursor: pointer;
	}

	.spine {
		flex: 0 0 var(--spine-width);
		writing-mode: vertical-rl;
		display: flex;
		align-items: center;
		padding: 13px 0;
		overflow: hidden;
		border-radius: 1px;
		/* Light catching the edge of the plastic, over the CD's own colour. */
		background:
			linear-gradient(90deg, #fff5 0 1px, #fff2 1px 4px, #0000 5px 88%, #0005), var(--colour);
		color: var(--print);
		font-size: 15px;
		font-weight: 620;
		font-stretch: 84%;
		white-space: nowrap;
		transition: translate var(--hover-duration) var(--hover-easing);
	}

	button:focus-visible {
		outline-color: var(--print);
		outline-offset: -5px;
	}

	@media (hover: hover) {
		.cd:not(.open) .spine:hover {
			translate: 0 calc(-1 * var(--hover-lift));
		}
	}

	.cd:not(.open) .spine:active {
		translate: 0 calc(-1.5 * var(--hover-lift));
	}

	.inside {
		flex: 1;
		min-width: 0;
		position: relative;
		overflow: hidden;
		/* Hidden also takes this out of the Tab order while the CD is shut. */
		visibility: hidden;
		transition: visibility var(--open-duration);
	}

	.open .inside {
		visibility: visible;
	}

	.sleeve {
		position: absolute;
		inset: 0 auto 0 0;
		width: var(--sleeve-width);
		background: var(--colour);
		color: var(--print);
		box-shadow: 3px 0 6px #0008;
		text-align: left;
	}

	.disc {
		--size: calc(var(--height) - 10px);
		position: absolute;
		top: 5px;
		/* Measured from the left, which never moves, so it stays behind the sleeve. */
		left: calc(var(--sleeve-width) + var(--peek) - var(--size) - 4px);
		width: var(--size);
		height: var(--size);
		border-radius: 50%;
		/* Tucked inside the sleeve, wound back a few turns. */
		translate: calc(-1 * var(--peek));
		rotate: calc((var(--turns) - var(--entry-turns)) * 1turn);
		transition:
			translate var(--slide-duration) var(--slide-easing),
			rotate var(--spin-duration) var(--spin-easing);
		background:
			/* Rings, from the hub out to the rim. */
			radial-gradient(
				circle closest-side,
				#b9bfc2 10%,
				#dfe3e5e6 10.5% 22%,
				#9ba2a6 22.6% 23.5%,
				#cfd4d6 24% 26%,
				#0000 26.6% 96.5%,
				#c3c9cc 97.3% 99%,
				#8c9498 99.8%
			),
			/* White glare. */
			conic-gradient(
					from 30deg,
					#fff0 0 5%,
					#fffd 8%,
					#fff0 11.5% 54%,
					#fffb 58%,
					#fff0 62% 80%,
					#0003 88%,
					#fff0 96%
				),
			/* Rainbow. */
			conic-gradient(
					from 30deg,
					#c3c8cb 0 1%,
					#d9a9bd 5%,
					#e6d3a0 7.5%,
					#a9d3be 10%,
					#9dbcdc 13%,
					#b7aed6 16%,
					#c3c8cb 22% 49%,
					#b7aed6 53%,
					#9dbcdc 56.5%,
					#a9d3be 59.5%,
					#e6d3a0 62%,
					#d9a9bd 65%,
					#b4babd 72% 88%,
					#c3c8cb
				);
		/* Cuts a real hole in the middle. */
		mask: radial-gradient(circle closest-side, #0000 8.5%, #000 9%);
	}

	/* Rolls out of the sleeve and slows to a stop. */
	.out .disc {
		translate: calc(-1 * var(--nudge));
		rotate: calc(var(--turns) * 1turn);
	}

	@media (hover: hover) {
		.out .inside:hover .disc {
			translate: 0;
		}
	}

	/* Phones: smaller, and the sleeve takes the open spine's place. */
	@media (max-width: 700px) {
		.cd {
			--height: 168px;
			/* The open spine folds away here, so there is one fewer to leave room for. */
			--sleeve-width: min(
				var(--height),
				100cqw - (var(--count) - 1) * (var(--spine-width) + 2px) - var(--peek)
			);
		}

		.cd.open {
			flex-basis: calc(var(--sleeve-width) + var(--peek));
		}

		.spine {
			padding: 10px 0;
			font-size: 14px;
			transition:
				translate var(--hover-duration) var(--hover-easing),
				flex-basis var(--open-duration) var(--open-easing);
		}

		.open .spine {
			flex-basis: 0;
			padding-inline: 0;
		}

		.sleeve {
			display: grid;
			align-items: end;
		}

		.sleeve :global(svg) {
			height: auto;
		}

		/* The open spine has no width here, so its sleeve shows the focus instead. */
		.spine:focus-visible + .inside .sleeve {
			outline: 2px solid var(--print);
			outline-offset: -5px;
		}
	}
</style>
