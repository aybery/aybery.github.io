<script lang="ts">
	let { email }: { email: string } = $props();

	let message = $state('');
	let timer: ReturnType<typeof setTimeout> | undefined;

	// Copying can be refused by the browser, so it is wrapped in try/catch.
	// "await" waits for the answer without freezing the page.
	async function copy() {
		try {
			await navigator.clipboard.writeText(email);
			message = 'Copied';
		} catch {
			message = 'Select the address to copy it';
		}
		clearTimeout(timer);
		timer = setTimeout(() => (message = ''), 2500);
	}
</script>

<div class="email">
	<a href="mailto:{email}">{email}</a>
	<button type="button" onclick={copy}>Copy address</button>
	<!-- Screen readers read this out when it changes. -->
	<span role="status">{message}</span>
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
		color: var(--brass);
		font-weight: 600;
	}
</style>
