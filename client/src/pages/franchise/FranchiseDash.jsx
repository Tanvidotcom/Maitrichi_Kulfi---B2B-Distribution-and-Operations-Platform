import React, { useEffect, useState } from 'react';
import { Card } from '../../components/ui';

const fmtDate = (s) =>
  new Date(s + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
const rupees = (n) => '₹' + Number(n).toLocaleString('en-IN');

// No props  -> the logged-in franchise sees its own numbers.
// franchiseId -> the Admin sees that franchise, view only (there is nothing to edit here).
export default function FranchiseDash({ franchiseId, onBack }) {
  const isAdminView = Boolean(franchiseId);
  const [days, setDays] = useState(7);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setData(null);
    setError('');
    fetch(`/api/franchise-view/${isAdminView ? franchiseId : 'me'}?days=${days}`)
      .then(async (r) => {
        const j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(j.error || 'Could not load the dashboard');
        return j;
      })
      .then((j) => !cancelled && setData(j))
      .catch((e) => !cancelled && setError(e.message));
    return () => { cancelled = true; };
  }, [franchiseId, days]);

  if (error) return <div className="p-6"><p className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm font-700">{error}</p></div>;
  if (!data) return <div className="p-6 text-[#6b6680]">Loading…</div>;

  const f = data.franchise;
  const t = data.totals;
  const stats = [
    { label: 'Stock Received', value: t.received, icon: '📦' },
    { label: 'Sold', value: t.sold, icon: '✅' },
    { label: 'Left in Stock', value: t.leftQty, icon: '🏷️' },
    { label: 'Sales Value', value: rupees(t.salesValue), icon: '💰' },
    { label: 'Stock Value', value: rupees(t.stockValue), icon: '🧊' },
  ];

    // Products that have sales, soonest stock-out first.
  const predictions = data.products
    .filter((p) => p.daysLeft !== null)
    .sort((a, b) => a.daysLeft - b.daysLeft);
  const tones = {
    red: 'bg-red-50 text-red-700 border-red-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    green: 'bg-green-50 text-green-700 border-green-200',
  };

  return (
    <div className="page-enter p-6 space-y-6">
      {isAdminView && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl px-5 py-3 flex items-center justify-between gap-3">
          <p className="text-sm font-700 text-blue-800">
            👁 View Only — Admin viewing franchise: <strong>{f.business || f.name}, {f.city}</strong>
          </p>
          {onBack && (
            <button onClick={onBack} className="text-xs font-700 text-[#d63384] hover:underline cursor-pointer">← Back to Franchises</button>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Franchise Dashboard</h1>
          <p className="text-sm text-[#6b6680]">
            {f.name} · {f.business} · {f.city} ·{' '}
            {data.lastClosingDate ? `Last closing: ${fmtDate(data.lastClosingDate)}` : 'No closing saved yet'}
          </p>
        </div>
        <div className="flex gap-2">
          {[7, 14, 30].map((d) => (
            <button
              key={d}
              onClick={() => setDays(d)}
              className={`px-3 py-1.5 rounded-full text-xs font-700 border cursor-pointer ${
                days === d ? 'bg-[#d63384] text-white border-[#d63384]' : 'bg-white text-[#6b6680] border-[#f0d6e8]'
              }`}
            >
              Last {d} days
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-4 text-center">
            <span className="text-2xl">{s.icon}</span>
            <p className="text-xl font-900 text-[#d63384] mt-1">{s.value}</p>
            <p className="text-xs text-[#6b6680] font-600 mt-0.5">{s.label}</p>
          </Card>
        ))}
      </div>


            {predictions.length > 0 && (
        <Card className="p-5 bg-gradient-to-r from-[#fff5f8] to-white">
          <p className="font-800 text-[#1a1127]">⏳ Stock-out Prediction</p>
          <p className="text-xs text-[#6b6680] mb-3">
            Simple placeholder estimate: average sold per saved day over the last {days} days. It will improve once real sales history exists.
            Delivery time and franchise price terms are not decided yet, so they are not used.
          </p>
          <div className="space-y-2">
            {predictions.map((p) => {
              const level = p.leftQty === 0 || p.daysLeft <= 1 ? 'red' : p.daysLeft <= 4 ? 'amber' : 'green';
              const when =
                p.leftQty === 0
                  ? 'Out of stock now'
                  : p.daysLeft === 0
                  ? 'Will run out in less than 1 day'
                  : `Will run out in about ${p.daysLeft} day${p.daysLeft > 1 ? 's' : ''}`;
              return (
                <div key={p.productId} className={`px-4 py-3 rounded-xl border text-sm flex flex-wrap items-center justify-between gap-2 ${tones[level]}`}>
                  <span className="font-800">{p.name}</span>
                  <span>{when} · sells ~{p.avgDailySold}/day · {p.leftQty} left</span>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-[#6b6680] mt-3">
            {isAdminView
              ? 'Plan the next dispatch for the red and amber products before they run out.'
              : 'Ask for a new dispatch for the red and amber products before they run out.'}
          </p>
        </Card>
      )}
      
      {data.products.length === 0 ? (
        <Card className="p-6 text-center text-[#6b6680]">
          No daily closing saved in the last {days} days{isAdminView ? '.' : '. Save one on the Daily Closing page.'}
        </Card>
      ) : (
        <>
          <Card>
            <div className="p-4 border-b border-[#f0d6e8]">
              <p className="font-800 text-[#1a1127]">By Product · last {days} days</p>
              <p className="text-xs text-[#6b6680]">Received and Sold are added up. Left is the number from the latest saved day.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#f0d6e8] bg-[#fff5f8]">
                    {['Product', 'Received', 'Sold', 'Left', 'Sales Value', 'Stock Value'].map((h) => (
                      <th key={h} className="text-left px-4 py-3 text-xs font-700 text-[#6b6680] uppercase tracking-wide whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.products.map((p) => (
                    <tr key={p.productId} className="border-b border-[#f0d6e8] hover:bg-[#fff5f8]">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={p.img} alt="" className="w-10 h-10 rounded-lg object-cover" />
                          <span className="font-700 text-[#1a1127]">{p.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[#6b6680]">{p.received}</td>
                      <td className="px-4 py-3 text-[#6b6680]">{p.sold}</td>
                      <td className={`px-4 py-3 font-800 ${p.leftQty === 0 ? 'text-red-600' : 'text-[#1a1127]'}`}>{p.leftQty}</td>
                      <td className="px-4 py-3 text-[#6b6680]">{rupees(p.salesValue)}</td>
                      <td className="px-4 py-3 text-[#6b6680]">{rupees(p.stockValue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card>
            <div className="p-4 border-b border-[#f0d6e8]"><p className="font-800 text-[#1a1127]">Day by Day</p></div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#f0d6e8] bg-[#fff5f8]">
                    {['Date', 'Received', 'Sold', 'Left', 'Sales Value'].map((h) => (
                      <th key={h} className="text-left px-4 py-3 text-xs font-700 text-[#6b6680] uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.daily.map((d) => (
                    <tr key={d.date} className="border-b border-[#f0d6e8]">
                      <td className="px-4 py-3 font-700 text-[#1a1127]">{fmtDate(d.date)}</td>
                      <td className="px-4 py-3 text-[#6b6680]">{d.received}</td>
                      <td className="px-4 py-3 text-[#6b6680]">{d.sold}</td>
                      <td className="px-4 py-3 text-[#6b6680]">{d.leftQty}</td>
                      <td className="px-4 py-3 text-[#6b6680]">{rupees(d.salesValue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
