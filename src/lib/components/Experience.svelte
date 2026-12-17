<script lang="ts">
	import { experience, skills } from '$lib/experience';
</script>

<section id="experience" class="column">
	<h2>Experience</h2>

	{#each experience as group (group.heading)}
		<div class="group">
			<h3>{group.heading}</h3>
			<ul>
				{#each group.rows as row (row.what)}
					<li class:dated={row.when}>
						<strong>{row.what}</strong>
						<span class="where">{row.where}</span>
						{#if row.when}
							<span class="when">{row.when}</span>
						{/if}
					</li>
				{/each}
			</ul>
		</div>
	{/each}

	<p class="skills"><strong>Skills:</strong> {skills.join(', ')}</p>
</section>

<style>
	section {
		padding-bottom: 50px;
	}

	.skills strong {
		font-weight: 640;
	}

	h2 {
		margin-bottom: 22px;
	}

	.group {
		display: grid;
		grid-template-columns: 1fr 3.1fr;
		gap: 6px 5%;
		padding-bottom: 34px;
	}

	h3 {
		max-width: 15ch;
		padding-top: 11px;
		color: var(--brass);
		font-weight: 620;
	}

	/* Skills: what on the left, where on the right. */
	li {
		display: grid;
		grid-template-columns: 1.25fr 1fr;
		gap: 0 28px;
		padding: 11px 0;
		border-bottom: 1px solid var(--line);
	}

	/* Everything else: "where" sits under "what", with the date on the right. */
	.dated {
		grid-template-columns: 1fr auto;
	}

	.dated .where {
		grid-row: 2;
	}

	strong {
		font-weight: 640;
	}

	.where {
		max-width: 54ch;
		color: var(--soft);
	}

	.when {
		color: var(--soft);
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}

	@media (max-width: 700px) {
		.group {
			grid-template-columns: 1fr;
		}

		h3 {
			max-width: none;
		}

		li:not(.dated) {
			grid-template-columns: 1fr;
		}

		li {
			column-gap: 16px;
		}

		.dated .where {
			grid-column: 1 / -1;
		}
	}
</style>
