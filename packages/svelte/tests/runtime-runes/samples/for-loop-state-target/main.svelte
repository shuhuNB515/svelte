<script>
	const items = ['apple', 'banana', 'cherry'];
	const object = { x: 1, y: 2 };

	let selected = $state('none');
	let awaited = $state(0);
	let key = $state('');
	let [first, second] = $state([0, 0]);

	function pick() {
		for (selected of items) if (selected.startsWith('b')) break;
	}

	function reset() {
		selected = 'none';
	}

	async function pick_awaited() {
		for await (awaited of [Promise.resolve(7), Promise.resolve(8)]) {
			break;
		}
	}

	function pick_key() {
		for (key in object) break;
	}

	function pick_pair() {
		for ([first, second] of [[1, 2], [3, 4]]) {
			if (first === 3) break;
		}
	}
</script>

<button onclick={pick}>pick</button>
<button onclick={reset}>reset</button>
<button onclick={pick_awaited}>awaited</button>
<button onclick={pick_key}>key</button>
<button onclick={pick_pair}>pair</button>
<p>{selected} {awaited} {key} {first} {second}</p>
