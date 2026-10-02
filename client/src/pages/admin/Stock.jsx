import React, { useState } from 'react';
import { stock as initial } from '../../data/mock';
import { Card, Badge, StockDot, Button } from '../../components/ui';

const productionLog = [
  { date: '2026-09-19', product: 'Kashmiri Honey Kulfi', qty: 200, supervisor: 'Dnyaneshwar Powar', note: 'Morning batch' },
  { date: '2026-09-19', product: 'Mango Cup', qty: 150, supervisor: 'Vikram Bhosale', note: '' },
  { date: '2026-09-18', product: 'Chocobar', qty: 180, supervisor: 'Dnyaneshwar Powar', note: 'Replenishment batch' },
  { date: '2026-09-18', product: 'Kesar Pista Kulfi', qty: 100, supervisor: 'Vikram Bhosale', note: '' },
  { date: '2026-09-17', product: 'Vanilla Family Pack', qty: 60, supervisor: 'Dnyaneshwar Powar', note: '' },
];

export default function Stock() {
  const [items, setItems] = useState(initial.map(s => ({ ...s })));
  const [tab, setTab] = useState('stock');
  const [addForm, setAddForm] = useState({});

  const applyAdd = (id) => {
    const n = parseInt(addForm[id] || '0');
    if (n > 0) setItems(items.map(s => {
      if (s.id !== id) return s;
      const newQty = s.qty + n;
      const status = newQty >= s.minQty ? 'ok' : newQty >= s.minQty * 0.7 ? 'low' : 'critical';
      return { ...s, qty: newQty, status } ;
    }));
    setAddForm(f => ({ ...f, [id]: '' }));
  };

  return (
    <div className="page-enter p-6">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Stock & Production</h1>
          <p className="text-sm text-[#6b6680]">Factory stock levels and production log</p>
        </div>
        <div className="flex gap-2">
          {(['stock', 'log'] ).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-xl text-sm font-700 cursor-pointer transition-colors ${tab === t ? 'bg-[#d63384] text-white' : 'bg-white border border-[#f0d6e8] text-[#6b6680]'}`}>
              {t === 'stock' ? '🏭 Stock' : '📋 Production Log'}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-4 mb-5 text-xs font-700 text-[#6b6680]">
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" /> OK</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Low — reorder soon</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" /> Critical — reorder now</span>
      </div>

      {tab === 'stock' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(s => (
            <Card key={s.id} className={`p-5 border-l-4 ${s.status === 'critical' ? 'border-red-500' : s.status === 'low' ? 'border-amber-400' : 'border-green-500'}`}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <StockDot status={s.status } />
                    <p className="font-800 text-[#1a1127] text-sm">{s.name}</p>
                  </div>
                  <p className="text-xs text-[#6b6680]">{s.nameMr}</p>
                </div>
                <Badge color={s.status === 'critical' ? 'red' : s.status === 'low' ? 'amber' : 'green'}>
                  {s.status === 'critical' ? 'Critical' : s.status === 'low' ? 'Low' : 'OK'}
                </Badge>
              </div>

              <div className="mt-3 flex items-end justify-between">
                <div>
                  <p className="text-3xl font-900 text-[#1a1127]">{s.qty}</p>
                  <p className="text-xs text-[#6b6680]">{s.unit} in stock · min {s.minQty}</p>
                </div>
                {/* Progress bar */}
                <div className="w-20">
                  <div className="h-1.5 bg-[#f0d6e8] rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${s.status === 'critical' ? 'bg-red-500' : s.status === 'low' ? 'bg-amber-400' : 'bg-green-500'}`}
                      style={{ width: `${Math.min(100, (s.qty / (s.minQty * 2)) * 100)}%` }} />
                  </div>
                </div>
              </div>

              <div className="mt-3 flex gap-2">
                <input type="number" placeholder="Add qty" value={addForm[s.id] ?? ''} onChange={e => setAddForm(f => ({ ...f, [s.id]: e.target.value }))}
                  className="flex-1 px-2 py-1.5 rounded-lg border border-[#f0d6e8] text-xs font-600 focus:outline-none focus:border-[#d63384]" />
                <Button onClick={() => applyAdd(s.id)} size="sm" variant="secondary">Add Stock</Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'log' && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#f0d6e8] bg-[#fff5f8]">
                  {['Date', 'Product', 'Qty Produced', 'Supervisor', 'Note'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-700 text-[#6b6680] uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {productionLog.map((entry, i) => (
                  <tr key={i} className="border-b border-[#f0d6e8] hover:bg-[#fff5f8]">
                    <td className="px-4 py-3 text-[#6b6680]">{entry.date}</td>
                    <td className="px-4 py-3 font-700 text-[#1a1127]">{entry.product}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 bg-[#fce7f3] text-[#d63384] rounded-full text-xs font-800">+{entry.qty}</span>
                    </td>
                    <td className="px-4 py-3 text-[#6b6680]">{entry.supervisor}</td>
                    <td className="px-4 py-3 text-[#6b6680] text-xs">{entry.note || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
