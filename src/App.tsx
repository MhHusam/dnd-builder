import { DndContext } from '@dnd-kit/core';
import { useBuilder } from './hooks/useBuilder';
import { useDragAndDrop } from './hooks/useDragAndDrop';
import Toolbar from './components/Toolbar';
import Palette from './components/Palette';
import Canvas from './components/Canvas';
import PropertiesPanel from './components/PropertiesPanel';

export default function App() {
  const { blocks, selectedId, selected, actions } = useBuilder();
  const dnd = useDragAndDrop(actions);

  return (
    <DndContext {...dnd}>
      <Toolbar blocks={blocks} onLoad={actions.load} />
      <div className={`grid gap-3 p-3 sm:gap-4 sm:p-4 lg:grid-cols-[180px_1fr_280px] lg:items-start lg:pb-4 ${selected ? 'pb-[60vh]' : ''}`}>
        <Palette onAdd={actions.add} />
        <Canvas blocks={blocks} selectedId={selectedId} onSelect={actions.select} />
        <PropertiesPanel block={selected} onChange={actions.update} onRemove={actions.remove} onClose={actions.deselect} />
      </div>
    </DndContext>
  );
}
