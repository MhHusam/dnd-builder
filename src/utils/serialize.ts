import type { Block } from '../types/block';
import { BLOCK_TYPES } from './helpers';
import { normalizeProps } from './validate';

// Export only layout data: no ids, nothing executable.
export const serializeLayout = (blocks: Block[]) =>
  JSON.stringify({ version: 1, blocks: blocks.map(({ type, props }) => ({ type, props })) }, null, 2);

// Never trust imported JSON: check the shape, drop unknown blocks, re-validate every prop.
export function parseLayout(json: string) {
  if (json.length > 1_000_000) throw new Error('File is too large (max 1 MB).');
  const list = JSON.parse(json)?.blocks;
  if (!Array.isArray(list) || list.length > 500) throw new Error('This is not a valid layout file.');

  const valid = list.filter((b) => BLOCK_TYPES.includes(b?.type));
  if (list.length && !valid.length) throw new Error('No valid blocks found in this file.');

  const blocks: Block[] = valid.map((b) => ({ id: crypto.randomUUID(), type: b.type, props: normalizeProps(b.props, b.type) }));
  return { blocks, skipped: list.length - valid.length };
}
