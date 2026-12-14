<script lang="ts">
	import type { CdInfo } from '$lib/shelves';

	let { cd }: { cd: CdInfo } = $props();

	const range = (n: number) => [...Array(n).keys()];

	// 24 points along a wobbly line, for the Training log.
	const paceLine = (y: number, height: number, speed: number, shift: number) =>
		range(24)
			.map((i) => `${i * 10},${(y - height * Math.abs(Math.sin(i * speed + shift))).toFixed(1)}`)
			.join(' ');

	const waveHeight = (i: number) => 6 + 58 * Math.abs(Math.sin(i * 0.47) * Math.cos(i * 0.13));
	const spineTop = (i: number) => [0, 9, 3, 14, 6, 0, 20][i % 7];
</script>

<svg viewBox="0 0 226 226" aria-hidden="true">
	{#if cd.sleeve === 'groove'}
		{#each range(17) as i (i)}
			<circle cx="226" cy="0" r={38 + i * 8.2} class="line" stroke-width={i % 5 ? 1.1 : 3.4} />
		{/each}
	{:else if cd.sleeve === 'spines'}
		{#each range(34) as i (i)}
			<rect
				x={16 + i * 5.8}
				y={18 + spineTop(i)}
				width="3.4"
				height={122 - spineTop(i)}
				opacity={i === 21 ? 1 : 0.42}
			/>
		{/each}
	{:else if cd.sleeve === 'pace'}
		<polyline points={paceLine(44, 4, 0.9, 0)} class="line" stroke-width="2" />
		<polyline points={paceLine(84, 15, 0.35, 1)} class="line" stroke-width="3.5" />
		<polyline points={paceLine(124, 9, 1.5, 2)} class="line" stroke-width="2" />
	{:else if cd.sleeve === 'java'}
		<rect x="16" y="18" width="194" height="126" class="line" stroke-dasharray="3 5" />
	{:else if cd.sleeve === 'wave'}
		{#each range(48) as i (i)}
			<rect
				x={(16 + i * 4.1).toFixed(1)}
				y={(80 - waveHeight(i)).toFixed(1)}
				width="2"
				height={(waveHeight(i) * 2).toFixed(1)}
			/>
		{/each}
	{:else if cd.sleeve === 'strings'}
		{#each range(6) as i (i)}
			<!-- The third string is being plucked. -->
			<path
				d={i === 2 ? 'M98 0V40Q113 75 98 110V150' : `M${40 + i * 29} 0V150`}
				class="line"
				stroke-width={4.2 - i * 0.6}
			/>
		{/each}
	{/if}

	<text x="16" y={cd.sleeve === 'album' ? 42 : 188} class="title">{cd.title}</text>
	<text x="16" y={cd.sleeve === 'album' ? 62 : 209} class="byline">{cd.byline}</text>
</svg>

<style>
	svg {
		display: block;
		width: 100%;
		height: 100%;
		fill: currentColor;
	}

	.line {
		fill: none;
		stroke: currentColor;
		stroke-linejoin: round;
	}

	.title {
		font-size: 23px;
		font-weight: 720;
		letter-spacing: -0.6px;
	}

	.byline {
		font-size: 12px;
		font-weight: 500;
	}
</style>
