import React, { useState } from 'react';
import { dispatches as initial, products } from '../../data/mock';
import { Card, Badge, Button, Input } from '../../components/ui';

export default function Dispatch() {
  const [tab, setTab] = useState('list');
  const [dispatches, setDispatches] = useState(initial.map(d => ({ ...d })));
  const [form, setForm] = useState({ destination: '', driver: '', vehicle: '', items: [{ name: '', qty: '' }] });
  const [confirmId, setConfirmId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [confirmForm, setConfirmForm] = useState({ received: '', damaged: '', cash: '' });

  const addItem = () => setForm(f => ({ ...f, items: [...f.items, { name: '', qty: '' }] }));
  const updateItem = (i, k, v) => {
    setForm(f => { const items = [...f.items]; items[i] = { ...items[i], [k]: v }; return { ...f, items }; });
  };

  const handleCreate = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSaved(true);
      const newD = {
        id: `D00${dispatches.length + 1}`,
        destination: form.destination, date: '2026-09-19',
        driver: form.driver, vehicle: form.vehicle,
        items: form.items.filter(i => i.name).map(i => ({ name: i.name, qty: parseInt(i.qty) || 0 })),
        status: 'Created',
      };
      setDispatches(d => [newD, ...d]);
      setTimeout(() => { setSaved(false); setTab('list'); setForm({ destination: '', driver: '', vehicle: '', items: [{ name: '', qty: '' }] }); }, 1500);
    }, 1000);
  };

  const statusColor = { 'In Transit': 'amber', Delivered: 'green', Created: 'blue', Cancelled: 'gray' };

  const confirmDispatch = dispatches.find(d => d.id === confirmId);

  return (
    <div className="page-enter p-6">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Dispatch</h1>
          <p className="text-sm text-[#6b6680]">Manage outgoing dispatches and delivery confirmations</p>
        </div>
        <div className="flex gap-2">
          {(['list', 'create'] ).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-xl text-sm font-700 cursor-pointer transition-colors ${tab === t ? 'bg-[#d63384] text-white' : 'bg-white border border-[#f0d6e8] text-[#6b6680] hover:border-[#f9a8d4]'}`}>
              {t === 'list' ? '📋 All Dispatches' : '+ Create Dispatch'}
            </button>
          ))}
        </div>
      </div>

      {tab === 'list' && (
        <div className="flex flex-col gap-3">
          {dispatches.map(d => (
            <Card key={d.id} className="p-5">
              <div className="flex items-start justify-between flex-wrap gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <code className="text-xs bg-[#fce7f3] text-[#d63384] px-2 py-0.5 rounded-lg font-800">{d.id}</code>
                    <Badge color={statusColor[d.status] ?? 'gray'}>{d.status}</Badge>
                  </div>
                  <p className="font-800 text-[#1a1127]">{d.destination}</p>
                  <p className="text-xs text-[#6b6680] mt-1">📅 {d.date} · 🚗 {d.vehicle} · 👤 {d.driver}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {d.items.map((item, i) => (
                      <span key={i} className="text-xs bg-[#fff5f8] border border-[#f0d6e8] px-2 py-0.5 rounded-full text-[#1a1127] font-600">
                        {item.name} × {item.qty}
                      </span>
                    ))}
                  </div>
                </div>
                {d.status === 'In Transit' && (
                  <Button onClick={() => { setConfirmId(d.id); setTab('confirm'); }} size="sm" variant="outline">Confirm Delivery</Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'create' && (
        <Card className="p-6 max-w-2xl">
          <h2 className="text-lg font-800 text-[#1a1127] mb-5">Create New Dispatch</h2>
          {saved ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-3">✅</div>
              <p className="font-800 text-[#1a1127]">Dispatch created successfully!</p>
            </div>
          ) : (
            <form onSubmit={handleCreate} className="flex flex-col gap-4">
              <Input label="Destination (Distributor + City)" value={form.destination} onChange={v => setForm(f => ({ ...f, destination: v }))} placeholder="Pune – Vijay Kulkarni" required />
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="Driver Name" value={form.driver} onChange={v => setForm(f => ({ ...f, driver: v }))} placeholder="Sunil Kamble" required />
                <Input label="Vehicle Number" value={form.vehicle} onChange={v => setForm(f => ({ ...f, vehicle: v }))} placeholder="MH-12 AB 3456" required />
              </div>
              <div>
                <p className="text-sm font-700 text-[#1a1127] mb-2">Items</p>
                {form.items.map((item, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <select value={item.name} onChange={e => updateItem(i, 'name', e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl border-2 border-[#f0d6e8] text-sm font-600 focus:outline-none focus:border-[#d63384]">
                      <option value="">Select product…</option>
                      {products.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                    </select>
                    <input type="number" value={item.qty} onChange={e => updateItem(i, 'qty', e.target.value)} placeholder="Qty"
                      className="w-20 px-3 py-2 rounded-xl border-2 border-[#f0d6e8] text-sm font-600 focus:outline-none focus:border-[#d63384]" />
                  </div>
                ))}
                <button type="button" onClick={addItem} className="text-sm text-[#d63384] font-700 cursor-pointer hover:underline">+ Add item</button>
              </div>
              <Button type="submit" size="lg" className="w-full" disabled={loading}>{loading ? '⏳ Creating…' : 'Create Dispatch'}</Button>
            </form>
          )}
        </Card>
      )}

      {tab === 'confirm' && confirmDispatch && (
        <Card className="p-6 max-w-xl">
          <button onClick={() => setTab('list')} className="text-sm text-[#d63384] font-700 cursor-pointer mb-4">← Back</button>
          <h2 className="text-lg font-800 text-[#1a1127] mb-1">Delivery Confirmation</h2>
          <p className="text-sm text-[#6b6680] mb-5">{confirmDispatch.id} · {confirmDispatch.destination}</p>
          <div className="mb-4">
            <p className="text-xs font-700 text-[#6b6680] uppercase mb-2">Items Sent</p>
            {confirmDispatch.items.map((item, i) => (
              <div key={i} className="flex justify-between text-sm py-1 border-b border-[#f0d6e8]">
                <span className="font-600">{item.name}</span>
                <span className="font-700">× {item.qty}</span>
              </div>
            ))}
          </div>
          <div className="grid gap-3">
            <Input label="Received (units)" value={confirmForm.received} onChange={v => setConfirmForm(f => ({ ...f, received: v }))} placeholder="e.g. 345" type="number" />
            <Input label="Damaged / Returned (units)" value={confirmForm.damaged} onChange={v => setConfirmForm(f => ({ ...f, damaged: v }))} placeholder="e.g. 5" type="number" />
            <Input label="Cash Collected (₹)" value={confirmForm.cash} onChange={v => setConfirmForm(f => ({ ...f, cash: v }))} placeholder="e.g. 13800" type="number" />
          </div>
          <Button onClick={() => { setDispatches(d => d.map(x => x.id === confirmId ? { ...x, status: 'Delivered' } : x)); setTab('list'); }} size="lg" className="w-full mt-5">
            ✅ Confirm Delivery
          </Button>
        </Card>
      )}
    </div>
  );
}
