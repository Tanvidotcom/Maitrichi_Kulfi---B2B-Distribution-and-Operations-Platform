import React, { useEffect, useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { api } from '../../lib/api';
import { Card, StatCard, Badge, Spinner } from '../../components/ui';

// 112000 -> ₹1.12L   45000 -> ₹45.0K   800 -> ₹800
const money = (n) =>
  n >= 100000 ? `₹${(n / 100000).toFixed(2)}L` : n >= 1000 ? `₹${(n / 1000).toFixed(1)}K` : `₹${n}`;

export default function AdminDashboard({ role }) {
  const [summary, setSummary] = useState(null);
  const [sales, setSales] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api('/reports/summary'), api('/reports/sales?period=month')])
      .then(([s, r]) => { setSummary(s); setSales(r); })
      .catch((e) => setError(e.message));
  }, []);

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  if (error) return <div className="p-6 text-sm font-bold text-red-600">{error}</div>;
  if (!summary || !sales) return <div className="flex justify-center py-24"><Spinner /></div>;

  const absent = summary.workersTotal - summary.workersPresent;
  const noSales = sales.monthly.every((m) => m.sales === 0);

  return (
    <div className="page-enter p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Dashboard</h1>
          <p className="text-sm text-[#6b6680]">{today} · Baramati Factory</p>
        </div>
        <div className="px-4 py-2 bg-[#fce7f3] text-[#d63384] rounded-xl text-sm font-700">{role} View</div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Today's Dispatches" value={summary.todayDispatches} sub={`${summary.inTransit} in transit`} icon="🚛" color="pink" />
        <StatCard label="Factory Stock (SKUs)" value={summary.skus} sub={`${summary.lowCount} low-stock alerts`} icon="🏭" color="amber" />
        <StatCard label="New Inquiries" value={summary.newInquiries} sub="Waiting for a reply" icon="📬" color="blue" />
        <StatCard
          label="Workers Present"
          value={`${summary.workersPresent}/${summary.workersTotal}`}
          sub={summary.workersTotal === 0 ? 'No workers added yet' : `${absent} absent today`}
          icon="👷" color="green"
        />
      </div>

      {/* Low stock alerts */}
      {summary.lowStock.length > 0 && (
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-base">⚠️</span>
            <p className="font-800 text-[#1a1127]">Low Stock Alerts</p>
            <Badge color="red">{summary.lowStock.length}</Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            {summary.lowStock.map((s) => (
              <div key={s.id} className={`px-3 py-2 rounded-xl text-sm font-700 flex items-center gap-2 ${s.status === 'critical' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>
                <span className={`w-2 h-2 rounded-full ${s.status === 'critical' ? 'bg-red-500' : 'bg-amber-400'}`} />
                {s.name}: {s.qty} left
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-5">
          <p className="font-800 text-[#1a1127] mb-1">Monthly Sales Trend</p>
          <p className="text-xs text-[#6b6680] mb-4">
            Value of goods dispatched (₹) · last 12 months{noSales ? ' · no dispatches yet' : ''}
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={sales.monthly}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0d6e8" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6b6680', fontWeight: 600 }} />
              <YAxis tick={{ fontSize: 11, fill: '#6b6680' }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
              <Tooltip formatter={(v) => [`₹${Number(v).toLocaleString('en-IN')}`, 'Sales']} contentStyle={{ borderRadius: 12, border: '1px solid #f0d6e8', fontSize: 12 }} />
              <Line type="monotone" dataKey="sales" stroke="#d63384" strokeWidth={2.5} dot={{ fill: '#d63384', r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <p className="font-800 text-[#1a1127] mb-1">Sales by Product</p>
          <p className="text-xs text-[#6b6680] mb-4">Units dispatched · this month</p>
          {sales.products.length === 0 ? (
            <div className="h-[220px] flex items-center justify-center text-sm text-[#6b6680]">No dispatches this month yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={sales.products} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0d6e8" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#6b6680' }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 10, fill: '#6b6680', fontWeight: 600 }} width={90} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #f0d6e8', fontSize: 12 }} />
                <Bar dataKey="units" fill="#f9a8d4" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </Card>
      </div>

      {/* Quick stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Distributors', value: summary.distributors, icon: '🤝' },
          { label: 'Active Retailers', value: summary.retailers, icon: '🏪' },
          { label: 'This Month Revenue', value: money(summary.monthRevenue), icon: '💰' },
          { label: 'Pending Approvals', value: summary.pendingApprovals, icon: '⏳' },
        ].map((s) => (
          <Card key={s.label} className="p-4 text-center">
            <span className="text-2xl">{s.icon}</span>
            <p className="text-xl font-900 text-[#d63384] mt-1">{s.value}</p>
            <p className="text-xs text-[#6b6680] font-600 mt-0.5">{s.label}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}