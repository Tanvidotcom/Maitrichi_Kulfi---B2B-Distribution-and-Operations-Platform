import React, { useState } from 'react';
import { franchiseStock } from '../../data/mock';
import { Card, Button } from '../../components/ui';

export default function DailyClosing() {
  const [counts, setCounts] = useState(
    Object.fromEntries(franchiseStock.map(f => [f.id, String(f.left)]))
  );
  const [state, setState] = useState('form');

  const handleSubmit = (e) => {
    e.preventDefault();
    setState('loading');
    setTimeout(() => setState('success'), 1200);
  };

  if (state === 'success') {
    return (
      <div className="page-enter p-6">
        <div className="max-w-md mx-auto text-center py-16">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-900 text-[#1a1127]">Closing Submitted!</h2>
          <p className="text-[#6b6680] mt-2 text-sm">Daily closing for <strong>19 September 2026</strong> submitted successfully. Synced to admin.</p>
          <div className="mt-6 p-4 bg-[#f0fdf4] rounded-2xl border border-green-200 text-left">
            {franchiseStock.map(f => (
              <div key={f.id} className="flex justify-between text-sm py-1.5 border-b border-green-100 last:border-0">
                <span className="text-[#1a1127] font-600">{f.name}</span>
                <span className="font-800 text-[#1a1127]">{counts[f.id]} left</span>
              </div>
            ))}
          </div>
          <Button onClick={() => setState('form')} variant="outline" className="mt-6">Submit Another</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-900 text-[#1a1127]">Daily Closing</h1>
        <p className="text-sm text-[#6b6680]">Enter closing count for each product · 19 September 2026</p>
      </div>

      <Card className="max-w-xl p-6">
        <p className="text-sm font-700 text-[#1a1127] mb-4">Count the remaining stock at end of day and enter below:</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {franchiseStock.map(f => (
            <div key={f.id} className="flex items-center gap-4">
              <div className="flex-1">
                <p className="text-sm font-700 text-[#1a1127]">{f.name}</p>
                <p className="text-xs text-[#6b6680]">Opened with {f.left} units</p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number" min={0} value={counts[f.id]}
                  onChange={e => setCounts(c => ({ ...c, [f.id]: e.target.value }))}
                  className="w-20 px-3 py-2 rounded-xl border-2 border-[#f0d6e8] text-sm font-700 text-center focus:outline-none focus:border-[#d63384] transition-colors"
                />
                <span className="text-xs text-[#6b6680] font-600">left</span>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#6b6680]">Sold today</p>
                <p className="text-sm font-800 text-[#d63384]">
                  {Math.max(0, f.left - parseInt(counts[f.id] || '0'))}
                </p>
              </div>
            </div>
          ))}

          <div className="border-t border-[#f0d6e8] pt-4 mt-2 flex justify-between text-sm font-800 text-[#1a1127]">
            <span>Total sold today</span>
            <span className="text-[#d63384]">
              {franchiseStock.reduce((s, f) => s + Math.max(0, f.left - parseInt(counts[f.id] || '0')), 0)} units
            </span>
          </div>

          <Button type="submit" size="lg" className="w-full mt-2" disabled={state === 'loading'}>
            {state === 'loading' ? '⏳ Submitting…' : '✅ Submit Daily Closing'}
          </Button>
        </form>
      </Card>
    </div>
  );
}
