import { memo, useState, type ReactNode } from 'react';
import type { Align, Block, BlockProps } from '../types/block';
import { safeUrl } from '../utils/validate';


const input = 'w-full rounded-lg border border-slate-200 px-3 py-2 text-base sm:text-sm';

const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <label className="block space-y-1 text-sm font-medium">
    <span>{label}</span>
    {children}
  </label>
);

function UrlInput({ value, onCommit }: { value: string; onCommit: (url: string) => void }) {
  const [draft, setDraft] = useState(value);
  const [error, setError] = useState(false);
  const commit = () => {
    const url = safeUrl(draft);
    setError(url === null);
    if (url !== null) onCommit(url);
  };
  return (
    <Field label="URL">
      <input className={input} value={draft} placeholder="https://…" onChange={(e) => setDraft(e.target.value)} onBlur={commit} onKeyDown={(e) => e.key === 'Enter' && commit()} />
      {error && <span className="text-xs text-red-600">Only http(s) links are allowed.</span>}
    </Field>
  );
}

type PropertiesPanelProps = { block?: Block; onChange: (props: Partial<BlockProps>) => void; onRemove: () => void; onClose: () => void };

function PropertiesPanel({ block, onChange: set, onRemove, onClose }: PropertiesPanelProps) {
  if (!block) return <aside className="hidden rounded-xl bg-white p-4 text-sm text-slate-500 shadow-sm lg:block">Select a block to edit it.</aside>;
  const { type, props: p } = block;

  return (
    // mobile mode 
    <aside className="fixed inset-x-0 bottom-0 z-30 max-h-[55vh] space-y-4 overflow-y-auto rounded-t-2xl bg-white p-4 shadow-[0_-4px_24px_rgb(0_0_0/0.12)] lg:static lg:max-h-none lg:rounded-xl lg:shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold capitalize">{type} properties</h2>
        <button onClick={onClose} className="rounded-lg px-3 py-1 text-sm font-medium text-indigo-600 lg:hidden">Done</button>
      </div>
      <Field label={type === 'image' ? 'Alt text' : 'Text'}>
        <textarea className={input} rows={3} maxLength={1000} value={p.text} onChange={(e) => set({ text: e.target.value })} />
      </Field>
      {(type === 'image' || type === 'button') && <UrlInput key={block.id + p.url} value={p.url} onCommit={(url) => set({ url })} />}
      {type !== 'image' && (
        <>
          <Field label={`Font size: ${p.fontSize}px`}>
            <input type="range" min={10} max={72} className="w-full" value={p.fontSize} onChange={(e) => set({ fontSize: +e.target.value })} />
          </Field>
          <div className="flex gap-4">
            <Field label="Text colour"><input type="color" value={p.color} onChange={(e) => set({ color: e.target.value })} /></Field>
            <Field label="Background"><input type="color" value={p.background} onChange={(e) => set({ background: e.target.value })} /></Field>
          </div>
        </>
      )}
      <Field label="Alignment">
        <select className={`${input} capitalize`} value={p.align} onChange={(e) => set({ align: e.target.value as Align })}>
          {['left', 'center', 'right'].map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
      </Field>
      <button onClick={onRemove} className="w-full rounded-lg bg-red-600 py-2.5 text-sm font-medium text-white">Delete block</button>
    </aside>
  );
}

export default memo(PropertiesPanel);
