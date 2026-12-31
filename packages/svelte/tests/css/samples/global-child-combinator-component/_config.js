import { test } from '../../test';

export default test({
	warnings: [
		{
			code: 'css_unused_selector',
			message: 'Unused CSS selector ".x > span"',
			start: { character: 165, column: 1, line: 13 },
			end: { character: 174, column: 10, line: 13 }
		}
	]
});
