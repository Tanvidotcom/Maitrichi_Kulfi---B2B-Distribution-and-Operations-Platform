import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { Card, Badge, Button, Input } from '../../components/ui';

const fmtDate = (d) =>
  new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

// status coming from the server -> [label, badge colour]
const STATUS = {
  CREATED: ['Created', 'blue'],
  IN_TRANSIT: ['In Transit', 'amber'],
  DELIVERED: ['Delivered', 'green'],
};

const emptyForm = {
  destination: '',
  driver: '',
  vehicle: '',
  distributorId: '',
  items: [{ productId: '', qty: '' }],
};

const selectClass =
  'px-3 py-2 rounded-xl border-2 border-[#f0d6e8] text-sm font-600 focus:outline-none focus:border-[#d63384]';

export default function Dispatch() {
  const [tab, setTab] = useState('list');
  const [dispatches, setDispatches] = useState([]);
  const [products, setProducts] = useState([]);
  const [distributors, setDistributors] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [confirmId, setConfirmId] = useState(null);
  const [confirmForm, setConfirmForm] = useState({ received: '', damaged: '', cash: '' });
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  // Load the real dispatches, the product list (with stock) and the distributors.
  const load = async () => {
    try {
      const [d, s, dist] = await Promise.all([
        api('/dispatch'),
        api('/stock'),
        api('/dispatch/distributors'),
      ]);
      setDispatches(d);
      setProducts(s.filter((p) => p.active));
      setDistributors(dist);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const goTab = (t) => {
    setError('');
    setTab(t);
  };

  const addItem = () => setForm((f) => ({ ...f, items: [...f.items, { productId: '', qty: '' }] }));
  const removeItem = (i) =>
    setForm((f) => ({ ...f, items: f.items.filter((_, idx) => idx !== i) }));
  const updateItem = (i, k, v) => {
    setForm((f) => {
      const items = [...f.items];
      items[i] = { ...items[i], [k]: v };
      return { ...f, items };
    });
  };

  // Choosing a distributor fills the destination if it is still empty.
  const pickDistributor = (id) => {
    setForm((f) => {
      const d = distributors.find((x) => String(x.id) === String(id));
      const suggested = d ? `${d.business || d.name}${d.city ? ` – ${d.city}` : ''}` : '';
      return { ...f, distributorId: id, destination: f.destination || suggested };
    });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    const items = form.items
      .filter((i) => i.productId && i.qty)
      .map((i) => ({ productId: Number(i.productId), qty: parseInt(i.qty, 10) }));
    if (items.length === 0) {
      setError('Add at least one product with a quantity');
      return;
    }
    if (items.some((i) => Number.isNaN(i.qty))) {
      setError('Enter a valid quantity');
      return;
    }
    setBusy(true);
    try {
      await api('/dispatch', {
        method: 'POST',
        body: JSON.stringify({
          destination: form.destination,
          driver: form.driver,
          vehicle: form.vehicle,
          distributorId: form.distributorId ? Number(form.distributorId) : null,
          items,
        }),
      });
      setSaved(true);
      await load();
      setTimeout(() => {
        setSaved(false);
        setTab('list');
        setForm(emptyForm);
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleConfirm = async () => {
    setError('');
    if (confirmForm.received === '' || confirmForm.cash === '') {
      setError('Enter the received units and the cash collected');
      return;
    }
    const received = parseInt(confirmForm.received, 10);
    const damaged = parseInt(confirmForm.damaged || '0', 10);
    const cashCollected = parseInt(confirmForm.cash, 10);
    if ([received, damaged, cashCollected].some((n) => Number.isNaN(n))) {
      setError('Enter valid numbers');
      return;
    }
    setBusy(true);
    try {
      await api(`/dispatch/${confirmId}/confirm`, {
        method: 'POST',
        body: JSON.stringify({ received, damaged, cashCollected }),
      });
      await load();
      setTab('list');
      setConfirmId(null);
      setConfirmForm({ received: '', damaged: '', cash: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const confirmDispatch = dispatches.find((d) => d.id === confirmId);

  const errorBox = error && (
    <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-sm font-600 text-red-600">
      {error}
    </div>
  );

  return (
    <div className="page-enter p-6">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Dispatch</h1>
          <p className="text-sm text-[#6b6680]">Manage outgoing dispatches and delivery confirmations</p>
        </div>
        <div className="flex gap-2">
          {['list', 'create'].map((t) => (
            <button
              key={t}
              onClick={() => goTab(t)}
              className={`px-4 py-2 rounded-xl text-sm font-700 cursor-pointer transition-colors ${
                tab === t
                  ? 'bg-[#d63384] text-white'
                  : 'bg-white border border-[#f0d6e8] text-[#6b6680] hover:border-[#f9a8d4]'
              }`}
            >
              {t === 'list' ? '📋 All Dispatches' : '+ Create Dispatch'}
            </button>
          ))}
        </div>
      </div>

      {loading && <p className="text-sm text-[#6b6680]">Loading…</p>}

      {!loading && tab === 'list' && (
        <div className="flex flex-col gap-3">
          {errorBox}
          {dispatches.length === 0 && (
            <Card className="p-6 text-center text-[#6b6680]">No dispatches yet</Card>
          )}
          {dispatches.map((d) => {
            const [label, color] = STATUS[d.status] ?? [d.status, 'gray'];
            return (
              <Card key={d.id} className="p-5">
                <div className="flex items-start justify-between flex-wrap gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <code className="text-xs bg-[#fce7f3] text-[#d63384] px-2 py-0.5 rounded-lg font-800">
                        {d.code}
                      </code>
                      <Badge color={color}>{label}</Badge>
                    </div>
                    <p className="font-800 text-[#1a1127]">{d.destination}</p>
                    {d.distributor && (
                      <p className="text-xs text-[#6b6680] mt-0.5">
                        Distributor: {d.distributor.business || d.distributor.name}
                      </p>
                    )}
                    <p className="text-xs text-[#6b6680] mt-1">
                      📅 {fmtDate(d.date)} · 🚗 {d.vehicle} · 👤 {d.driver}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {d.items.map((item, i) => (
                        <span
                          key={i}
                          className="text-xs bg-[#fff5f8] border border-[#f0d6e8] px-2 py-0.5 rounded-full text-[#1a1127] font-600"
                        >
                          {item.name} × {item.qty}
                        </span>
                      ))}
                    </div>
                    {d.status === 'DELIVERED' && (
                      <p className="text-xs text-[#6b6680] mt-2 font-600">
                        ✅ Delivered {d.deliveredAt ? fmtDate(d.deliveredAt) : ''} · Received {d.received} ·
                        Damaged {d.damaged} · Cash ₹{d.cashCollected}
                      </p>
                    )}
                  </div>
                  {d.status !== 'DELIVERED' && (
                    <Button
                      onClick={() => {
                        setError('');
                        setConfirmId(d.id);
                        setTab('confirm');
                      }}
                      size="sm"
                      variant="outline"
                    >
                      Confirm Delivery
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {!loading && tab === 'create' && (
        <Card className="p-6 max-w-2xl">
          <h2 className="text-lg font-800 text-[#1a1127] mb-5">Create New Dispatch</h2>
          {saved ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-3">✅</div>
              <p className="font-800 text-[#1a1127]">Dispatch created successfully!</p>
              <p className="text-sm text-[#6b6680] mt-1">The stock has been reduced.</p>
            </div>
          ) : (
            <form onSubmit={handleCreate} className="flex flex-col gap-4">
              {errorBox}
              <div>
                <p className="text-sm font-700 text-[#1a1127] mb-2">Distributor (optional)</p>
                <select
                  value={form.distributorId}
                  onChange={(e) => pickDistributor(e.target.value)}
                  className={`w-full ${selectClass}`}
                >
                  <option value="">— Not a registered distributor —</option>
                  {distributors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.business || d.name}
                      {d.city ? ` – ${d.city}` : ''}
                    </option>
                  ))}
                </select>
              </div>
              <Input
                label="Destination (Distributor + City)"
                value={form.destination}
                onChange={(v) => setForm((f) => ({ ...f, destination: v }))}
                placeholder="Pune – Vijay Kulkarni"
                required
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label="Driver Name"
                  value={form.driver}
                  onChange={(v) => setForm((f) => ({ ...f, driver: v }))}
                  placeholder="Sunil Kamble"
                  required
                />
                <Input
                  label="Vehicle Number"
                  value={form.vehicle}
                  onChange={(v) => setForm((f) => ({ ...f, vehicle: v }))}
                  placeholder="MH-12 AB 3456"
                  required
                />
              </div>
              <div>
                <p className="text-sm font-700 text-[#1a1127] mb-2">Items</p>
                {form.items.map((item, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <select
                      value={item.productId}
                      onChange={(e) => updateItem(i, 'productId', e.target.value)}
                      className={`flex-1 ${selectClass}`}
                    >
                      <option value="">Select product…</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} (in stock: {p.qty})
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min="1"
                      value={item.qty}
                      onChange={(e) => updateItem(i, 'qty', e.target.value)}
                      placeholder="Qty"
                      className={`w-24 ${selectClass}`}
                    />
                    {form.items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem(i)}
                        className="text-[#6b6680] hover:text-red-500 cursor-pointer px-1"
                        aria-label="Remove item"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addItem}
                  className="text-sm text-[#d63384] font-700 cursor-pointer hover:underline"
                >
                  + Add item
                </button>
              </div>
              <Button type="submit" size="lg" className="w-full" disabled={busy}>
                {busy ? '⏳ Creating…' : 'Create Dispatch'}
              </Button>
            </form>
          )}
        </Card>
      )}

      {!loading && tab === 'confirm' && confirmDispatch && (
        <Card className="p-6 max-w-xl">
          <button
            onClick={() => goTab('list')}
            className="text-sm text-[#d63384] font-700 cursor-pointer mb-4"
          >
            ← Back
          </button>
          <h2 className="text-lg font-800 text-[#1a1127] mb-1">Delivery Confirmation</h2>
          <p className="text-sm text-[#6b6680] mb-5">
            {confirmDispatch.code} · {confirmDispatch.destination}
          </p>
          {errorBox}
          <div className="mb-4">
            <p className="text-xs font-700 text-[#6b6680] uppercase mb-2">Items Sent</p>
            {confirmDispatch.items.map((item, i) => (
              <div key={i} className="flex justify-between text-sm py-1 border-b border-[#f0d6e8]">
                <span className="font-600">{item.name}</span>
                <span className="font-700">× {item.qty}</span>
              </div>
            ))}
            <p className="text-xs text-[#6b6680] mt-2">
              Total sent: {confirmDispatch.items.reduce((sum, i) => sum + i.qty, 0)} units
            </p>
          </div>
          <div className="grid gap-3">
            <Input
              label="Received (units)"
              value={confirmForm.received}
              onChange={(v) => setConfirmForm((f) => ({ ...f, received: v }))}
              placeholder="e.g. 345"
              type="number"
            />
            <Input
              label="Damaged / Returned (units)"
              value={confirmForm.damaged}
              onChange={(v) => setConfirmForm((f) => ({ ...f, damaged: v }))}
              placeholder="e.g. 5"
              type="number"
            />
            <Input
              label="Cash Collected (₹)"
              value={confirmForm.cash}
              onChange={(v) => setConfirmForm((f) => ({ ...f, cash: v }))}
              placeholder="e.g. 13800"
              type="number"
            />
          </div>
          <Button onClick={handleConfirm} size="lg" className="w-full mt-5" disabled={busy}>
            {busy ? '⏳ Saving…' : '✅ Confirm Delivery'}
          </Button>
        </Card>
      )}
    </div>
  );
}
