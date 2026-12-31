/** @import { Expression, ForInStatement, ForOfStatement, Pattern, Statement, VariableDeclaration } from 'estree' */
/** @import { Context } from '../types' */
import * as b from '#compiler/builders';
import { visit_for_of_statement } from '../../shared/assignments.js';
import { dev, is_ignored } from '../../../../state.js';
import { unwrap_pattern } from '../../../../utils/ast.js';
import { get_state_field } from '../../../nodes.js';

/**
 * @param {ForInStatement | ForOfStatement} node
 * @param {Context} context
 */
function needs_assignment_transform(node, context) {
	const { left } = node;
	if (left.type === 'VariableDeclaration') return false;

	for (const target of unwrap_pattern(left)) {
		if (target.type === 'Identifier') {
			if (context.state.transform[target.name]?.assign) return true;
		} else if (target.type === 'MemberExpression') {
			if (get_state_field(context.state.state_fields, target)) return true;
		}
	}

	return false;
}

/**
 * Rewrites `for (x of y)` / `for (x in y)` where `x` is an existing binding that
 * needs an assignment transform (such as `$state`) into a loop over a temporary
 * that assigns to `x` at the top of the body, so that the assignment is
 * transformed like any other assignment.
 * @param {ForInStatement | ForOfStatement} node
 * @param {Context} context
 */
export function visit_for_loop(node, context) {
	if (!needs_assignment_transform(node, context)) {
		return context.next();
	}

	const value = b.id('$$value');
	const init = b.stmt(
		b.assignment('=', /** @type {Pattern} */ (/** @type {unknown} */ (node.left)), value)
	);
	const right = /** @type {Expression} */ (context.visit(node.right));
	const body = /** @type {Statement} */ (context.visit(node.body));
	const loop_body = b.block([/** @type {Statement} */ (context.visit(init)), body]);

	if (node.type === 'ForInStatement') {
		return /** @type {ForInStatement} */ ({
			type: 'ForInStatement',
			left: b.const(value, null),
			right,
			body: loop_body
		});
	}

	return b.for_of(b.const(value, null), right, loop_body, node.await);
}

/**
 * @param {ForOfStatement} node
 * @param {Context} context
 */
export function ForOfStatement(node, context) {
	if (node.await) {
		if (
			context.state.in_async &&
			dev &&
			!is_ignored(node, 'await_reactivity_loss') &&
			context.state.options.experimental.async
		) {
			const left = /** @type {VariableDeclaration | Pattern} */ (context.visit(node.left));
			const argument = /** @type {Expression} */ (context.visit(node.right));
			const body = /** @type {Statement} */ (context.visit(node.body));
			const right = b.call('$.for_await_track_reactivity_loss', argument);
			return b.for_of(left, right, body, true);
		}

		const target =
			node.left.type === 'VariableDeclaration' ? node.left.declarations[0].id : node.left;
		const lexical = node.left.type === 'VariableDeclaration' && node.left.kind !== 'var';

		// `visit_for_of_statement` handles top-level `for await` in the instance script,
		// where the loop body is moved into an async thunk. Everywhere else, rewrite
		// reactive targets so the assignment goes through the assignment transform.
		const handled_by_async_transform =
			context.state.is_instance &&
			context.state.scope.function_depth === 1 &&
			!(lexical && target.type === 'Identifier');

		if (!handled_by_async_transform && needs_assignment_transform(node, context)) {
			return visit_for_loop(node, context);
		}

		return visit_for_of_statement(node, context);
	}

	return visit_for_loop(node, context);
}
