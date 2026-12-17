import { useEffect, useMemo, useReducer } from 'react';
import { builderReducer, type State } from '../state/builderReducer';
import { parseLayout, serializeLayout } from '../utils/serialize';
import { createBlock } from '../utils/helpers';
import type { Block, BlockProps, BlockType } from '../types/block';
import { useDebounce } from './useDebounce';

const KEY = 'dnd-builder-layout';

function loadSaved(): State {
  try {
    return { blocks: parseLayout(localStorage.getItem(KEY) ?? '').blocks, selectedId: null };
  } catch {
    return { blocks: [], selectedId: null };
  }
}

const save = (json: string) => {
  try {
    localStorage.setItem(KEY, json);
  } catch {
  }
};

export function useBuilder() {
  const [state, dispatch] = useReducer(builderReducer, undefined, loadSaved);

  const savedBlocks = useDebounce(state.blocks, 300);
  useEffect(() => save(serializeLayout(savedBlocks)), [savedBlocks]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, textarea, select, dialog')) return;
      if (e.key === 'Delete' || e.key === 'Backspace') dispatch({ type: 'remove' });
      if (e.key === 'Escape') dispatch({ type: 'select', id: null });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const selected = useMemo(() => state.blocks.find((b) => b.id === state.selectedId), [state.blocks, state.selectedId]);

   const actions = useMemo(
    () => ({
      add: (type: BlockType, overId?: string) => dispatch({ type: 'add', block: createBlock(type), overId }),
      move: (activeId: string, overId: string) => dispatch({ type: 'move', activeId, overId }),
      select: (id: string | null) => dispatch({ type: 'select', id }),
      deselect: () => dispatch({ type: 'select', id: null }),
      update: (props: Partial<BlockProps>) => dispatch({ type: 'update', props }),
      remove: () => dispatch({ type: 'remove' }),
      load: (blocks: Block[]) => dispatch({ type: 'load', blocks }),
    }),
    [],
  );

  return { ...state, selected, actions };
}
