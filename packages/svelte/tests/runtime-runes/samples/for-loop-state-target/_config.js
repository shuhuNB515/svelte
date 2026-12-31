import { flushSync, tick } from 'svelte';
import { test } from '../../test';

export default test({
	html: `<button>pick</button><button>reset</button><button>awaited</button><button>key</button><button>pair</button><p>none 0  0 0</p>`,

	async test({ target, assert }) {
		const buttons = target.querySelectorAll('button');
		const p = target.querySelector('p');

		flushSync(() => buttons[0].click());
		assert.equal(p?.textContent, 'banana 0  0 0');

		flushSync(() => buttons[1].click());
		assert.equal(p?.textContent, 'none 0  0 0');

		flushSync(() => buttons[2].click());
		await tick();
		assert.equal(p?.textContent, 'none 7  0 0');

		flushSync(() => buttons[3].click());
		flushSync(() => buttons[4].click());
		assert.equal(p?.textContent, 'none 7 x 3 4');
	}
});
