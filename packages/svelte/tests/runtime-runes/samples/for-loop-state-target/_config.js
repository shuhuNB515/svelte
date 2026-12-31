import { flushSync } from 'svelte';
import { test } from '../../test';

export default test({
	html: `<button>pick</button><button>key</button><button>pair</button><p>none  0 0</p>`,

	test({ target, assert }) {
		const buttons = target.querySelectorAll('button');

		flushSync(() => buttons[0].click());
		flushSync(() => buttons[1].click());
		flushSync(() => buttons[2].click());

		assert.equal(target.querySelector('p')?.textContent, 'banana x 3 4');
	}
});
