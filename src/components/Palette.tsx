import { memo } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import type { BlockType } from '../types/block';
import { BLOCK_TYPES } from '../utils/helpers';

type Props = { onAdd: (type: BlockType) => void };

function Item({ type, onAdd }: Props & { type: BlockType }) {
  const { setNodeRef, listeners, attributes, transform } = useDraggable({ id: `palette-${type}`, data: { type } });
  return (
    <button
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={() => onAdd(type)}
      style={{ transform: CSS.Translate.toString(transform) }}
      className="relative z-10 touch-none rounded-lg border border-slate-200 bg-white px-2 py-2 text-center text-sm capitalize hover:border-indigo-400 lg:px-3 lg:text-left"
    >
      {type}
    </button>
  );
}

// Mobile: a compact bar that stays at the top while scrolling. Desktop: a sidebar.
function Palette({ onAdd }: Props) {
  return (
    <aside className="sticky top-0 z-20 rounded-xl bg-white p-2 shadow-sm lg:static lg:p-3">
      <h2 className="mb-2 hidden text-sm font-semibold lg:block">Blocks</h2>
      <div className="grid grid-cols-4 gap-2 lg:grid-cols-1">
        {BLOCK_TYPES.map((type) => <Item key={type} type={type} onAdd={onAdd} />)}
      </div>
      <p className="mt-2 hidden text-xs text-slate-500 lg:block">Drag to the canvas or click to add.</p>
    </aside>
  );
}

export default memo(Palette);
