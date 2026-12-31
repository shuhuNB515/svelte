/** @import { ForInStatement } from 'estree' */
/** @import { Context } from '../types' */
import { visit_for_loop } from './ForOfStatement.js';

/**
 * @param {ForInStatement} node
 * @param {Context} context
 */
export function ForInStatement(node, context) {
	return visit_for_loop(node, context);
}
