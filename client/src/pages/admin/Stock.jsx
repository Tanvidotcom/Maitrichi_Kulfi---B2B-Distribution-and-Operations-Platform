import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { Card, Badge, StockDot, Button } from '../../components/ui';
import * as config from '../../config';

const fmtDate = (d) =>
  new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

// Owner's WhatsApp number from client/src/config.js (digits only, with country code).
const ownerNumber = String(config.WHATSAPP_NUMBER ?? config.BUSINESS?.whatsapp ?? '').replace(/\D/g, '');

// Builds the message that lists the low products.
const buildAlert = (low) => {
  const line = (s) => `- ${s.name}: ${s.qty} ${s.unit} left (minimum ${s.minQty})`;
  const critical = low.filter((s) => s.status === 'critical');
  const lowOnly = low.filter((s) => s.status === 'low');
  const parts = ['*Low stock alert - Maitrichi Kulfi*', fmtDate(new Date()), ''];
  if (critical.length) parts.push('*CRITICAL (reorder now):*', ...critical.map(line), '');
  if (lowOnly.length) parts.push('*LOW (reorder soon):*', ...lowOnly.map(line), '');
  parts.push('Please plan production.');
  return parts.join('\n');
};

export default function Stock() {
  const [items, setItems] = useState([]);
  const [log, setLog] = useState([]);
  const [tab, setTab] = useState('stock');
  const [addForm, setAddForm] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState(null);

  // Load the real stock list and the production log from the server.
  const load = async () => {
    try {
      const [s, l] = await Promise.all([api('/stock'), api('/stock/log')]);
      setItems(s);
      setLog(l);
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Add production: the server raises the stock and saves a log row together.
  const applyAdd = async (id) => {
    const qty = parseInt(addForm[id] || '0', 10);
    if (!(qty > 0)) {
      setError('Enter a quantity of 1 or more');
      return;
    }
    setBusyId(id);
    setError('');
    try {
      await api('/stock/production', {
        method: 'POST',
        body: JSON.stringify({ productId: id, qty }),
      });
      setAddForm((f) => ({ ...f, [id]: '' }));
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusyId(null);
    }
  };

  // Products (shown on the website) that are below their minimum.
  const lowItems = items.filter((s) => s.active && s.status !== 'ok');

  // Opens WhatsApp with a ready message to the owner. No paid service needed.
  const sendAlert = () => {
    if (!ownerNumber) {
      setError('The WhatsApp number is missing in client/src/config.js');
      return;
    }
    const url = `https://wa.me/${ownerNumber}?text=${encodeURIComponent(buildAlert(lowItems))}`;
    window.open(url, '_blank');
  };

  return (
    <div className="page-enter p-6">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Stock & Production</h1>
          <p className="text-sm text-[#6b6680]">Factory stock levels and production log</p>
        </div>
        <div className="flex gap-2">
          {['stock', 'log'].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-xl text-sm font-700 cursor-pointer transition-colors ${
                tab === t
                  ? 'bg-[#d63384] text-white'
                  : 'bg-white border border-[#f0d6e8] text-[#6b6680]'
              }`}
            >
              {t === 'stock' ? '🏭 Stock' : '📋 Production Log'}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-4 mb-5 text-xs font-700 text-[#6b6680] flex-wrap">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" /> OK
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Low — reorder soon
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" /> Critical — reorder now
        </span>
      </div>

      {lowItems.length > 0 && (
        <div className="mb-4 px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3 flex-wrap">
          <p className="text-sm font-700 text-amber-800">
            ⚠️ {lowItems.length} product{lowItems.length > 1 ? 's' : ''} running low
          </p>
          <Button onClick={sendAlert} size="sm">
            📱 Send low-stock alert on WhatsApp
          </Button>
        </div>
      )}

      {error && (
        <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-sm font-600 text-red-600">
          {error}
        </div>
      )}

      {loading && <p className="text-sm text-[#6b6680]">Loading…</p>}

      {!loading && tab === 'stock' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((s) => (
            <Card
              key={s.id}
              className={`p-5 border-l-4 ${
                s.status === 'critical'
                  ? 'border-red-500'
                  : s.status === 'low'
                  ? 'border-amber-400'
                  : 'border-green-500'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <StockDot status={s.status} />
                    <p className="font-800 text-[#1a1127] text-sm">{s.name}</p>
                  </div>
                  <p className="text-xs text-[#6b6680]">{s.nameMr}</p>
                  {!s.active && (
                    <p className="text-xs font-700 text-[#6b6680] mt-1">Hidden on the website</p>
                  )}
                </div>
                <Badge
                  color={s.status === 'critical' ? 'red' : s.status === 'low' ? 'amber' : 'green'}
                >
                  {s.status === 'critical' ? 'Critical' : s.status === 'low' ? 'Low' : 'OK'}
                </Badge>
              </div>

              <div className="mt-3 flex items-end justify-between">
                <div>
                  <p className="text-3xl font-900 text-[#1a1127]">{s.qty}</p>
                  <p className="text-xs text-[#6b6680]">
                    {s.unit} in stock · min {s.minQty}
                  </p>
                </div>
                {/* Progress bar */}
                <div className="w-20">
                  <div className="h-1.5 bg-[#f0d6e8] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        s.status === 'critical'
                          ? 'bg-red-500'
                          : s.status === 'low'
                          ? 'bg-amber-400'
                          : 'bg-green-500'
                      }`}
                      style={{
                        width: `${s.minQty ? Math.min(100, (s.qty / (s.minQty * 2)) * 100) : 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-3 flex gap-2">
                <input
                  type="number"
                  min="1"
                  placeholder="Add qty"
                  value={addForm[s.id] ?? ''}
                  onChange={(e) => setAddForm((f) => ({ ...f, [s.id]: e.target.value }))}
                  className="flex-1 px-2 py-1.5 rounded-lg border border-[#f0d6e8] text-xs font-600 focus:outline-none focus:border-[#d63384]"
                />
                <Button
                  onClick={() => applyAdd(s.id)}
                  size="sm"
                  variant="secondary"
                  disabled={busyId === s.id}
                >
                  {busyId === s.id ? 'Saving…' : 'Add Stock'}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {!loading && tab === 'log' && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#f0d6e8] bg-[#fff5f8]">
                  {['Date', 'Product', 'Qty Produced', 'Supervisor', 'Note'].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-3 text-xs font-700 text-[#6b6680] uppercase tracking-wide"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {log.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-[#6b6680]">
                      No production saved yet
                    </td>
                  </tr>
                )}
                {log.map((entry) => (
                  <tr key={entry.id} className="border-b border-[#f0d6e8] hover:bg-[#fff5f8]">
                    <td className="px-4 py-3 text-[#6b6680]">{fmtDate(entry.date)}</td>
                    <td className="px-4 py-3 font-700 text-[#1a1127]">{entry.product}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 bg-[#fce7f3] text-[#d63384] rounded-full text-xs font-800">
                        +{entry.qty}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[#6b6680]">{entry.supervisor || '—'}</td>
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
