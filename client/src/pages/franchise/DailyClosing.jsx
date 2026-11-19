import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { Card, Button } from '../../components/ui';

// Today's date in India as YYYY-MM-DD.
const todayIST = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

const prettyDate = (s) =>
  new Date(`${s}T00:00:00`).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

// Blank or invalid -> 0
const toNum = (v) => {
  const n = parseInt(v, 10);
  return Number.isNaN(n) ? 0 : n;
};

const FIELDS = [
  ['received', 'Received'],
  ['sold', 'Sold'],
  ['leftQty', 'Left'],
];

export default function DailyClosing() {
  const [date, setDate] = useState(todayIST());
  const [rows, setRows] = useState([]); // products + saved numbers from the server
  const [vals, setVals] = useState({}); // what is typed: { productId: { received, sold, leftQty } }
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const load = async (d) => {
    setLoading(true);
    setError('');
    try {
      const data = await api(`/franchise/closing?date=${d}`);
      setRows(data.entries);
      setVals(
        Object.fromEntries(
          data.entries.map((e) => [
            e.productId,
            e.saved
              ? { received: String(e.received), sold: String(e.sold), leftQty: String(e.leftQty) }
              : { received: '', sold: '', leftQty: '' },
          ]),
        ),
      );
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setMsg('');
    load(date);
  }, [date]);

  const setField = (id, key, v) =>
    setVals((all) => ({ ...all, [id]: { ...all[id], [key]: v } }));

  const handleSave = async () => {
    setError('');
    setMsg('');
    // Save the products you typed something for, plus any that were already saved
    // (so you can correct a saved number, even back to 0).
    const touched = rows.filter(
      (r) => r.saved || Object.values(vals[r.productId] ?? {}).some((v) => v !== ''),
    );
    if (touched.length === 0) {
      setError('Enter the numbers for at least one product');
      return;
    }
    const entries = touched.map((r) => ({
      productId: r.productId,
      received: toNum(vals[r.productId]?.received),
      sold: toNum(vals[r.productId]?.sold),
      leftQty: toNum(vals[r.productId]?.leftQty),
    }));

    setBusy(true);
    try {
      await api('/franchise/closing', {
        method: 'PUT',
        body: JSON.stringify({ date, entries }),
      });
      await load(date);
      setMsg(`Daily closing saved for ${prettyDate(date)}`);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  // Totals from what is typed on screen
  const totals = rows.reduce(
    (t, r) => {
      const v = vals[r.productId] ?? {};
      t.received += toNum(v.received);
      t.sold += toNum(v.sold);
      t.left += toNum(v.leftQty);
      t.value += toNum(v.sold) * r.price;
      return t;
    },
    { received: 0, sold: 0, left: 0, value: 0 },
  );

  return (
    <div className="page-enter p-6">
      <div className="mb-6 flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Daily Closing</h1>
          <p className="text-sm text-[#6b6680]">
            Enter stock received, sold and left for each product · {prettyDate(date)}
          </p>
        </div>
        <label className="flex flex-col gap-1 text-xs font-700 text-[#6b6680]">
          Date
          <input
            type="date"
            value={date}
            max={todayIST()}
            onChange={(e) => e.target.value && setDate(e.target.value)}
            className="px-3 py-2 rounded-xl border-2 border-[#f0d6e8] text-sm font-700 text-[#1a1127] focus:outline-none focus:border-[#d63384]"
          />
        </label>
      </div>

      {msg && (
        <div className="mb-4 px-4 py-3 rounded-xl bg-green-50 border border-green-200 text-sm font-700 text-green-700">
          ✅ {msg}
        </div>
      )}
      {error && (
        <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-sm font-600 text-red-600">
          {error}
        </div>
      )}

      <Card className="max-w-3xl p-6">
        {loading ? (
          <p className="text-sm text-[#6b6680]">Loading…</p>
        ) : (
          <>
            <p className="text-xs text-[#6b6680] mb-2">
              Leave a product empty if you did not stock it. Saving the same day again updates the numbers.
            </p>
            {rows.map((r) => (
              <div
                key={r.productId}
                className="flex flex-col sm:flex-row sm:items-center gap-3 py-3 border-b border-[#f0d6e8] last:border-0"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  {r.img && (
                    <img src={r.img} alt="" className="w-12 h-12 rounded-xl object-cover bg-[#fff5f8]" />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-800 text-[#1a1127] leading-snug">{r.name}</p>
                    <p className="text-xs text-[#6b6680]">
                      {r.weight} · ₹{r.price}
                      {r.saved && <span className="ml-2 text-green-600 font-700">Saved ✓</span>}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 sm:w-72">
                  {FIELDS.map(([key, label]) => (
                    <label key={key} className="flex flex-col gap-1 text-xs font-700 text-[#6b6680]">
                      {label}
                      <input
                        type="number"
                        min="0"
                        inputMode="numeric"
                        placeholder="0"
                        value={vals[r.productId]?.[key] ?? ''}
                        onChange={(e) => setField(r.productId, key, e.target.value)}
                        className="w-full px-2 py-2 rounded-xl border-2 border-[#f0d6e8] text-sm font-700 text-center text-[#1a1127] focus:outline-none focus:border-[#d63384] transition-colors"
                      />
                    </label>
                  ))}
                </div>
              </div>
            ))}

            <div className="border-t-2 border-[#f0d6e8] pt-4 mt-2 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              <div>
                <p className="text-xs text-[#6b6680]">Received</p>
                <p className="font-900 text-[#1a1127]">{totals.received}</p>
              </div>
              <div>
                <p className="text-xs text-[#6b6680]">Sold</p>
                <p className="font-900 text-[#d63384]">{totals.sold}</p>
              </div>
              <div>
                <p className="text-xs text-[#6b6680]">Left</p>
                <p className="font-900 text-[#1a1127]">{totals.left}</p>
              </div>
              <div>
                <p className="text-xs text-[#6b6680]">Sales value</p>
                <p className="font-900 text-[#1a1127]">₹{totals.value}</p>
              </div>
            </div>

            <Button onClick={handleSave} size="lg" className="w-full mt-5" disabled={busy}>
              {busy ? '⏳ Saving…' : '✅ Save Daily Closing'}
            </Button>
          </>
        )}
      </Card>
    </div>
  );
}
