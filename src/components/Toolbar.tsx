import { memo, useState, type ChangeEvent } from 'react';
import type { Block } from '../types/block';
import { parseLayout, serializeLayout } from '../utils/serialize';
import ConfirmDialog from './ConfirmDialog';

const btn = 'cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm hover:border-indigo-400 disabled:opacity-50';

function Toolbar({ blocks, onLoad }: { blocks: Block[]; onLoad: (blocks: Block[]) => void }) {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  const exportJson = () => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([serializeLayout(blocks)], { type: 'application/json' }));
    link.download = 'layout.json';
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const importJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setLoading(true);
    try {
      const { blocks, skipped } = parseLayout(await file.text());
      onLoad(blocks);
      setMessage(skipped ? `${skipped} invalid block(s) ignored.` : '');
    } catch (err) {
      setMessage(err instanceof SyntaxError ? 'This file is not valid JSON.' : (err as Error).message);
    }
    setLoading(false);
  };

  return (
    <header className="flex flex-wrap items-center gap-2 bg-white px-3 py-2 shadow-sm sm:px-4 sm:py-3">
      <h1 className="me-auto font-bold">Page Builder</h1>
      {message && <p role="alert" className="order-last w-full text-sm text-red-600 sm:order-none sm:w-auto">{message}</p>}
      <button className={btn} onClick={exportJson} disabled={!blocks.length}>Export<span className="hidden sm:inline"> JSON</span></button>
      <label className={`${btn} ${loading ? 'pointer-events-none opacity-50' : ''}`}>
        {loading ? 'Importing…' : <>Import<span className="hidden sm:inline"> JSON</span></>}
        <input type="file" accept=".json,application/json" className="hidden" onChange={importJson} />
      </label>
      <button className={btn} onClick={() => setConfirmClear(true)} disabled={!blocks.length}>Clear</button>
      <ConfirmDialog
        open={confirmClear}
        title="Clear canvas?"
        message={`This removes all ${blocks.length} block(s). Export first if you want to keep them.`}
        confirmLabel="Clear"
        onCancel={() => setConfirmClear(false)}
        onConfirm={() => {
          onLoad([]);
          setConfirmClear(false);
        }}
      />
    </header>
  );
}

export default memo(Toolbar);
