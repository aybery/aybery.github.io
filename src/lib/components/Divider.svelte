<!--
	A line between two sections of the page, matching the one above the footer.
	The .column wrapper paints the green wall behind it, so it never floats on the gingham.
-->
<div class="column">
	<hr />
</div>

<style>
	/*
		The space goes on the wrapper, not as a margin on the hr. A margin would leak out
		of the wrapper and leave a gap where the gingham shows through.
		The sections above already end with padding, so the space only goes below.
	*/
	div {
		padding-bottom: 48px;
	}

	hr {
		margin: 0;
		border-color: var(--line);
	}
</style>
