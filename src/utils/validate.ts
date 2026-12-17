import type { Align, BlockProps, BlockType } from '../types/block';
import { DEFAULTS } from './helpers';

export function safeUrl(value: string) {
  if (!value.trim()) return '';
  try {
    const url = new URL(value.trim());
    return /^https?:$/.test(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

const isColor = (v: unknown): v is string => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);

export function normalizeProps(raw: unknown, type: BlockType): BlockProps {
  const p = (raw ?? {}) as Record<string, unknown>;
  const d = DEFAULTS[type];
  return {
    text: typeof p.text === 'string' ? p.text.slice(0, 1000) : d.text,
    url: typeof p.url === 'string' ? (safeUrl(p.url) ?? '') : d.url,
    color: isColor(p.color) ? p.color : d.color,
    background: isColor(p.background) ? p.background : d.background,
    fontSize: typeof p.fontSize === 'number' && Number.isFinite(p.fontSize) ? Math.round(Math.min(72, Math.max(10, p.fontSize))) : d.fontSize,
    align: ['left', 'center', 'right'].includes(p.align as string) ? (p.align as Align) : d.align,
  };
}
