<script lang="ts">
	let { email }: { email: string } = $props();

	let message = $state('Copy address');
	let timer: ReturnType<typeof setTimeout> | undefined;

	// Copying can be refused by the browser, so it is wrapped in try/catch.
	// "await" waits for the answer without freezing the page.
	async function copy() {
		try {
			await navigator.clipboard.writeText(email);
			message = 'Copied!';
		} catch {
			message = 'Select the address to copy it';
		}
		clearTimeout(timer);
		timer = setTimeout(() => (message = 'Copy address'), 2500);
	}
</script>

<div class="email">
	<a href="mailto:{email}">{email}</a>
	<!--
		Both labels sit in the same grid cell. The hidden "Copy address" holds the button
		at its full width, so it doesn't shrink when the shorter "Copied!" shows.
	-->
	<button type="button" onclick={copy}>
		<span class="sizer" aria-hidden="true">Copy address</span>
		<!-- aria-live makes screen readers read the new label out when it changes. -->
		<span aria-live="polite">{message}</span>
	</button>
</div>

<style>
	.email {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 14px 22px;
	}

	a {
		font-size: clamp(22px, 3vw, 28px);
	}

	button {
		display: inline-grid;
		justify-items: center;
		align-items: center;
		min-height: 46px;
		padding: 0 20px;
		border: 1px solid #6b8a7a;
		border-radius: 4px;
		font-size: 16px;
		font-weight: 600;
		cursor: pointer;
		transition:
			background 0.2s,
			color 0.2s;
	}

	button:hover {
		border-color: var(--ink);
		background: var(--ink);
		color: var(--wall);
	}

	span {
		grid-area: 1 / 1;
	}

	.sizer {
		visibility: hidden;
	}
</style>
