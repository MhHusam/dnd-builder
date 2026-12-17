import { memo, useMemo } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext } from '@dnd-kit/sortable';
import Block from './Block';
import { CANVAS_ID } from '../hooks/useDragAndDrop';
import type { Block as BlockData } from '../types/block';

 

type CanvasProps = { blocks: BlockData[];
     selectedId: string | null; onSelect: 
     (id: string | null) => void };

// use memo here : it skips re-renders when App re-renders with unchanged props 
// so if the blocks array is the same, the canvas won't re-render

function Canvas({ blocks, selectedId, onSelect }: CanvasProps) {
  const { setNodeRef, isOver } = useDroppable({ id: CANVAS_ID });
  const ids = useMemo(() => blocks.map((b) => b.id), [blocks]);

  return (
    <main
      ref={setNodeRef}
      onClick={() => onSelect(null)}
      className={`min-h-[50vh] space-y-2 rounded-xl bg-white p-2 shadow-sm sm:p-4 lg:min-h-[60vh] ${isOver ? 'ring-2 ring-indigo-400' : ''}`}
    >
      {blocks.length === 0 && (
        <p className="grid h-60 place-items-center rounded-lg border-2 border-dashed border-slate-300 p-4 text-center text-slate-500">
          Drag a block here, or tap one in the palette.
        </p>
      )}
      <SortableContext items={ids}>
        {blocks.map((b) => <Block key={b.id} block={b} selected={b.id === selectedId} onSelect={onSelect} />)}
      </SortableContext>
    </main>
  );
}


export default memo(Canvas);
