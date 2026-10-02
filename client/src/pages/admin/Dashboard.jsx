import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { salesData, productSalesData, stock } from '../../data/mock';
import { Card, StatCard, Badge } from '../../components/ui';

export default function AdminDashboard({ role }) {
  const lowStockItems = stock.filter(s => s.status !== 'ok');

  return (
    <div className="page-enter p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Dashboard</h1>
          <p className="text-sm text-[#6b6680]">Saturday, 19 September 2026 · Baramati Factory</p>
        </div>
        <div className="px-4 py-2 bg-[#fce7f3] text-[#d63384] rounded-xl text-sm font-700">{role} View</div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Today's Dispatches" value={8} sub="3 in transit" icon="🚛" color="pink" />
        <StatCard label="Factory Stock (SKUs)" value={7} sub="2 low-stock alerts" icon="🏭" color="amber" />
        <StatCard label="New Inquiries" value={4} sub="Since yesterday" icon="📬" color="blue" />
        <StatCard label="Workers Present" value={`4/5`} sub="1 absent today" icon="👷" color="green" />
      </div>

      {/* Low stock alerts */}
      {lowStockItems.length > 0 && (
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-base">⚠️</span>
            <p className="font-800 text-[#1a1127]">Low Stock Alerts</p>
            <Badge color="red">{lowStockItems.length}</Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            {lowStockItems.map(s => (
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
          <p className="text-xs text-[#6b6680] mb-4">Revenue (₹) · Oct 2025 – Sep 2026 · Summer peak visible</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0d6e8" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6b6680', fontWeight: 600 }} />
              <YAxis tick={{ fontSize: 11, fill: '#6b6680' }} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
              <Tooltip formatter={(v) => [`₹${Number(v).toLocaleString()}`, 'Sales']} contentStyle={{ borderRadius: 12, border: '1px solid #f0d6e8', fontSize: 12 }} />
              <Line type="monotone" dataKey="sales" stroke="#d63384" strokeWidth={2.5} dot={{ fill: '#d63384', r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <p className="font-800 text-[#1a1127] mb-1">Sales by Product</p>
          <p className="text-xs text-[#6b6680] mb-4">Units sold · September 2026</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={productSalesData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0d6e8" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#6b6680' }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 10, fill: '#6b6680', fontWeight: 600 }} width={90} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #f0d6e8', fontSize: 12 }} />
              <Bar dataKey="sales" fill="#f9a8d4" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Quick stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Distributors', value: '12', icon: '🤝' },
          { label: 'Active Retailers', value: '38', icon: '🏪' },
          { label: 'This Month Revenue', value: '₹1.12L', icon: '💰' },
          { label: 'Pending Approvals', value: '2', icon: '⏳' },
        ].map(s => (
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
