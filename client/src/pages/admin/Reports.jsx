import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, } from 'recharts';
import { salesData, productSalesData, stock } from '../../data/mock';
import { Card } from '../../components/ui';

const COLORS = ['#d63384', '#f472b6', '#f9a8d4', '#ec4899', '#be185d', '#fbcfe8'];

export default function Reports() {
  const [period, setPeriod] = useState('month');

  const totalRevenue = salesData.reduce((s, d) => s + d.sales, 0);
  const avgMonthly = Math.round(totalRevenue / 12);
  const totalUnits = productSalesData.reduce((s, d) => s + d.sales, 0);

  return (
    <div className="page-enter p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Reports</h1>
          <p className="text-sm text-[#6b6680]">On-screen analytics only — no download</p>
        </div>
        <div className="flex gap-2">
          {(['month', 'quarter', 'year'] ).map(p => (
            <button key={p} onClick={() => setPeriod(p)}
              className={`px-4 py-2 rounded-xl text-sm font-700 cursor-pointer transition-colors capitalize ${period === p ? 'bg-[#d63384] text-white' : 'bg-white border border-[#f0d6e8] text-[#6b6680]'}`}>
              {p === 'month' ? 'This Month' : p === 'quarter' ? 'Quarter' : 'Full Year'}
            </button>
          ))}
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Annual Revenue', value: `₹${(totalRevenue/100000).toFixed(2)}L`, sub: 'FY 2025–26' },
          { label: 'Monthly Avg', value: `₹${(avgMonthly/1000).toFixed(1)}K`, sub: 'Average monthly sales' },
          { label: 'Total Units', value: totalUnits.toLocaleString(), sub: 'Units sold (Sep 2026)' },
          { label: 'Peak Month', value: 'June', sub: '₹1.35L — Summer peak' },
        ].map(k => (
          <Card key={k.label} className="p-4">
            <p className="text-xs font-700 text-[#6b6680] uppercase tracking-wide">{k.label}</p>
            <p className="text-2xl font-900 text-[#d63384] mt-1">{k.value}</p>
            <p className="text-xs text-[#6b6680] mt-0.5">{k.sub}</p>
          </Card>
        ))}
      </div>

      {/* Sales trend */}
      <Card className="p-5">
        <p className="font-800 text-[#1a1127] mb-1">Annual Sales Trend</p>
        <p className="text-xs text-[#6b6680] mb-4">Revenue (₹) across 12 months · Summer peak in Apr–Jun</p>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0d6e8" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b6680', fontWeight: 600 }} />
            <YAxis tick={{ fontSize: 11, fill: '#6b6680' }} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
            <Tooltip formatter={(v) => [`₹${Number(v).toLocaleString()}`, 'Revenue']} contentStyle={{ borderRadius: 12, border: '1px solid #f0d6e8', fontSize: 12 }} />
            <Bar dataKey="sales" radius={[8, 8, 0, 0]}>
              {salesData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.sales >= 88000 ? '#d63384' : '#f9a8d4'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Product mix */}
        <Card className="p-5">
          <p className="font-800 text-[#1a1127] mb-4">Product Sales Mix</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={productSalesData} dataKey="sales" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, percent }) => `${(name ?? '').split(' ')[0]} ${((percent ?? 0) * 100).toFixed(0)}%`}>
                {productSalesData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #f0d6e8', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Stock status */}
        <Card className="p-5">
          <p className="font-800 text-[#1a1127] mb-4">Current Stock Report</p>
          <div className="flex flex-col gap-2">
            {stock.map(s => (
              <div key={s.id} className="flex items-center gap-3">
                <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${s.status === 'ok' ? 'bg-green-500' : s.status === 'low' ? 'bg-amber-400' : 'bg-red-500'}`} />
                <span className="text-sm font-600 text-[#1a1127] flex-1">{s.name}</span>
                <span className="text-sm font-800 text-[#1a1127]">{s.qty}</span>
                <div className="w-20 h-1.5 bg-[#f0d6e8] rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${s.status === 'critical' ? 'bg-red-500' : s.status === 'low' ? 'bg-amber-400' : 'bg-green-500'}`}
                    style={{ width: `${Math.min(100, (s.qty / (s.minQty * 2)) * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
