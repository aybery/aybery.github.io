<script lang="ts" module>
	// Collects every SVG file in the sleeves folder, as text, when the site is built.
	const files = import.meta.glob<string>('$lib/sleeves/*.svg', {
		query: '?raw',
		import: 'default',
		eager: true
	});
</script>

<script lang="ts">
	import type { CdInfo } from '$lib/shelves';

	let { cd }: { cd: CdInfo } = $props();

	const art = $derived(files[`/src/lib/sleeves/${cd.sleeve}.svg`]);
</script>

<svg viewBox="0 0 226 226" aria-hidden="true">
	<!-- {@html} trusts whatever it is given, so only use it with our own files. -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html art}

	<text x="16" y="188" class="title">{cd.title}</text>
	<text x="16" y="209" class="byline">{cd.byline}</text>
</svg>

<style>
	svg {
		display: block;
		width: 100%;
		height: 100%;
		fill: currentColor;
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
