<script>
	import Child from './Child.svelte';
</script>

<div>
	<Child class="x">
		<span>hi</span>
	</Child>
</div>

<style>
	:global(.x) > span { color: green; }
	.x > span { color: red; }
</style>
