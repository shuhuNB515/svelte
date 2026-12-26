<script>
	 let b = 0;
	const c = 1; 
	/**
	 * @typedef {Object} Props
	 * @property {any} a
	 * @property {number} [d]
	 */

	/** @type {Props} */
	let { a, d = 2 } = $props();
	let sum = $derived(b + a + d);
</script>

<p>{a} {b} {c} {d} {sum}</p>