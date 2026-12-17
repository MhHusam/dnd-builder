import { memo } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Block as BlockData } from '../types/block';

//I Memoized here also  so the content doesn't re-render on every drag tick.

const Content = memo(function Content({ block: { type, props: p } }: { block: BlockData }) {
  const style = { color: p.color, background: p.background, fontSize: p.fontSize };
  return (
    <div style={{ textAlign: p.align }}>
      {type === 'image' ? (
        p.url ? (
          <img src={p.url} alt={p.text} className="inline-block max-w-full rounded-lg" referrerPolicy="no-referrer" />
        ) : (
          <p className="rounded-lg border-2 border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
            Add an image URL in the properties panel
          </p>
        )
      ) : type === 'button' ? (
        <a href={p.url || undefined} rel="noopener noreferrer" onClick={(e) => e.preventDefault()} className="inline-block max-w-full rounded-lg px-5 py-2.5 font-semibold wrap-break-word" style={style}>
          {p.text}
        </a>
      ) : (
        <div className={`rounded-lg wrap-break-word whitespace-pre-wrap ${type === 'container' ? 'p-4 sm:p-8' : ''}`} style={style}>
          {p.text}
        </div>
      )}
    </div>
  );
});

type BlockProps = { block: BlockData; selected: boolean; onSelect: (id: string) => void };

function Block({ block, selected, onSelect }: BlockProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: block.id });
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(block.id);
      }}
      className={`flex gap-1 rounded-lg bg-white p-1 sm:gap-2 sm:p-2 ${selected ? 'ring-2 ring-indigo-500' : 'hover:ring-1 hover:ring-slate-300'} ${isDragging ? 'relative z-10 opacity-60' : ''}`}
    >
      <button {...attributes} {...listeners} aria-label="Drag block" className="cursor-grab touch-none self-start rounded px-2 py-1 text-lg text-slate-400 hover:bg-slate-100">⠿</button>
      <div className="min-w-0 flex-1"><Content block={block} /></div>
    </div>
  );
}

export default memo(Block);
