import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { api } from '../../lib/api';
import { Card, Spinner } from '../../components/ui';

const COLORS = ['#d63384', '#f472b6', '#f9a8d4', '#ec4899', '#be185d', '#fbcfe8'];

// 112000 -> ₹1.12L   45000 -> ₹45.0K   800 -> ₹800
const money = (n) =>
  n >= 100000 ? `₹${(n / 100000).toFixed(2)}L` : n >= 1000 ? `₹${(n / 1000).toFixed(1)}K` : `₹${n}`;

const periodName = { month: 'This Month', quarter: 'Last 3 Months', year: 'Last 12 Months' };

export default function Reports() {
  const [period, setPeriod] = useState('month');
  const [data, setData] = useState(null);
  const [stock, setStock] = useState([]);
  const [error, setError] = useState('');

  // Stock list: loaded once
  useEffect(() => {
    api('/stock').then(setStock).catch((e) => setError(e.message));
  }, []);

  // Sales numbers: reloaded whenever the period button changes
  useEffect(() => {
    setData(null);
    api(`/reports/sales?period=${period}`)
      .then((d) => { setData(d); setError(''); })
      .catch((e) => setError(e.message));
  }, [period]);

  const yearAverage = data ? data.monthly.reduce((s, m) => s + m.sales, 0) / 12 : 0;

  return (
    <div className="page-enter p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Reports</h1>
          <p className="text-sm text-[#6b6680]">On-screen analytics only — no download · sales = value of goods dispatched</p>
        </div>
        <div className="flex gap-2">
          {['month', 'quarter', 'year'].map((p) => (
            <button key={p} onClick={() => setPeriod(p)}
              className={`px-4 py-2 rounded-xl text-sm font-700 cursor-pointer transition-colors ${period === p ? 'bg-[#d63384] text-white' : 'bg-white border border-[#f0d6e8] text-[#6b6680]'}`}>
              {periodName[p]}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="text-sm font-bold text-red-600">{error}</p>}

      {!data ? (
        <div className="flex justify-center py-16"><Spinner /></div>
      ) : (
        <>
          {/* Summary KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Revenue', value: money(data.revenue), sub: periodName[period] },
              { label: 'Monthly Avg', value: money(data.avgMonthly), sub: 'Average per month in this period' },
              { label: 'Units Dispatched', value: data.units.toLocaleString('en-IN'), sub: periodName[period] },
              {
                label: 'Peak Month',
                value: data.peakMonth ? data.peakMonth.month : '-',
                sub: data.peakMonth ? `${money(data.peakMonth.sales)} · last 12 months` : 'No dispatches yet',
              },
            ].map((k) => (
              <Card key={k.label} className="p-4">
                <p className="text-xs font-700 text-[#6b6680] uppercase tracking-wide">{k.label}</p>
                <p className="text-2xl font-900 text-[#d63384] mt-1">{k.value}</p>
                <p className="text-xs text-[#6b6680] mt-0.5">{k.sub}</p>
              </Card>
            ))}
          </div>

          {/* Sales trend */}
          <Card className="p-5">
            <p className="font-800 text-[#1a1127] mb-1">Sales Trend</p>
            <p className="text-xs text-[#6b6680] mb-4">Value dispatched (₹) across the last 12 months · darker bars are above the 12-month average</p>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={data.monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0d6e8" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b6680', fontWeight: 600 }} />
                <YAxis tick={{ fontSize: 11, fill: '#6b6680' }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
                <Tooltip formatter={(v) => [`₹${Number(v).toLocaleString('en-IN')}`, 'Revenue']} contentStyle={{ borderRadius: 12, border: '1px solid #f0d6e8', fontSize: 12 }} />
                <Bar dataKey="sales" radius={[8, 8, 0, 0]}>
                  {data.monthly.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.sales > 0 && entry.sales >= yearAverage ? '#d63384' : '#f9a8d4'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Product mix */}
            <Card className="p-5">
              <p className="font-800 text-[#1a1127] mb-4">Product Sales Mix · {periodName[period]}</p>
              {data.products.length === 0 ? (
                <div className="h-[220px] flex items-center justify-center text-sm text-[#6b6680]">No dispatches in this period</div>
              ) : (
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={data.products} dataKey="units" nameKey="name" cx="50%" cy="50%" outerRadius={80}
                      label={({ name, percent }) => `${(name ?? '').split(' ')[0]} ${((percent ?? 0) * 100).toFixed(0)}%`}>
                      {data.products.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #f0d6e8', fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </Card>

            {/* Stock status */}
            <Card className="p-5">
              <p className="font-800 text-[#1a1127] mb-4">Current Stock Report</p>
              <div className="flex flex-col gap-2">
                {stock.length === 0 && <p className="text-sm text-[#6b6680]">No stock data yet</p>}
                {stock.map((s) => (
                  <div key={s.id} className="flex items-center gap-3">
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${s.status === 'ok' ? 'bg-green-500' : s.status === 'low' ? 'bg-amber-400' : 'bg-red-500'}`} />
                    <span className="text-sm font-600 text-[#1a1127] flex-1">{s.name}</span>
                    <span className="text-sm font-800 text-[#1a1127]">{s.qty}</span>
                    <div className="w-20 h-1.5 bg-[#f0d6e8] rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${s.status === 'critical' ? 'bg-red-500' : s.status === 'low' ? 'bg-amber-400' : 'bg-green-500'}`}
                        style={{ width: `${s.minQty > 0 ? Math.min(100, (s.qty / (s.minQty * 2)) * 100) : 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}