// export all types from this file  

export type BlockType = 'text' | 'image' | 'button' | 'container';
export type Align = 'left' | 'center' | 'right';
export type BlockProps = { text: string; url: string; color: string; background: string; fontSize: number; align: Align };
export type Block = { id: string; type: BlockType; props: BlockProps };

export type Action =
  | { type: 'add'; block: Block; overId?: string }
  | { type: 'move'; activeId: string; overId: string }
  | { type: 'update'; props: Partial<BlockProps> }
  | { type: 'remove' }
  | { type: 'select'; id: string | null }
  | { type: 'load'; blocks: Block[] };
