import { arrayMove } from '@dnd-kit/sortable';
import type { Block } from '../types/block';
import { normalizeProps } from '../utils/validate';
import type { Action } from '../types/block';

export type State = { blocks: Block[]; selectedId: string | null };


// use useReducer so every change goes through one function. Add, move, update, remove, 

export function builderReducer(state: State, action: Action): State {
  const { blocks, selectedId } = state;
  const indexOf = (id?: string) => blocks.findIndex((b) => b.id === id);

  switch (action.type) {
    case 'add': {
      const at = indexOf(action.overId);
      return { blocks: blocks.toSpliced(at === -1 ? blocks.length : at, 0, action.block), selectedId: action.block.id };
    }
    case 'move': {
      const from = indexOf(action.activeId);
      const to = indexOf(action.overId);
      return from === -1 || to === -1 || from === to ? state : { blocks: arrayMove(blocks, from, to), selectedId };
    }
    case 'update':
      return {
        blocks: blocks.map((b) => (b.id === selectedId ? { ...b, props: normalizeProps({ ...b.props, ...action.props }, b.type) } : b)),
        selectedId,
      };
    case 'remove':
      return selectedId ? { blocks: blocks.filter((b) => b.id !== selectedId), selectedId: null } : state;
    case 'select':
      return { blocks, selectedId: action.id };
    case 'load':
      return { blocks: action.blocks, selectedId: null };
  }
}
