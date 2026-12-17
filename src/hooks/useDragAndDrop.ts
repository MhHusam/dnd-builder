import { useCallback } from 'react';
import { KeyboardSensor, PointerSensor, pointerWithin, useSensor, useSensors, type CollisionDetection, type DragEndEvent } from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import type { BlockType } from '../types/block';

export const CANVAS_ID = 'canvas';

const collisionDetection: CollisionDetection = (args) =>
  pointerWithin(args).sort((a, b) => Number(a.id === CANVAS_ID) - Number(b.id === CANVAS_ID));

type Handlers = {
  add: (type: BlockType, overId?: string) => void;
  move: (activeId: string, overId: string) => void;
};

export function useDragAndDrop({ add, move }: Handlers) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const onDragEnd = useCallback(
    ({ active, over }: DragEndEvent) => {
      if (!over) return;
      const type = active.data.current?.type as BlockType | undefined;
      if (type) add(type, String(over.id));
      else move(String(active.id), String(over.id));
    },
    [add, move],
  );

  return { sensors, collisionDetection, onDragEnd };
}
