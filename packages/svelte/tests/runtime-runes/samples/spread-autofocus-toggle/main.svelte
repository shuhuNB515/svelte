<script>
	let autofocus = $state(true);
</script>

<button onclick={() => (autofocus = !autofocus)}>toggle</button>
<input {...{ autofocus }} />
