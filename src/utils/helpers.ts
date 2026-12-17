import type { Block, BlockProps, BlockType } from '../types/block';

const base: BlockProps = { text: '', url: '', color: '#1e293b', background: '#ffffff', fontSize: 16, align: 'left' };

export const DEFAULTS: Record<BlockType, BlockProps> = {
  text: { ...base, text: 'New text', fontSize: 18 },
  image: { ...base, text: 'Image', align: 'center' },
  button: { ...base, text: 'Click me', url: 'https://example.com/', color: '#ffffff', background: '#4f46e5' },
  container: { ...base, text: 'New section', background: '#eef2ff', fontSize: 22, align: 'center' },
};

export const BLOCK_TYPES = Object.keys(DEFAULTS) as BlockType[];

export const createBlock = (type: BlockType): Block => ({ id: crypto.randomUUID(), type, props: { ...DEFAULTS[type] } });
