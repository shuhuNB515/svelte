<script>
	export let a; let b = 0;
	const c = 1; export let d = 2;
	$: sum = b + a + d;
</script>

<p>{a} {b} {c} {d} {sum}</p>
