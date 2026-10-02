import React from 'react';
import { franchiseStock } from '../../data/mock';
import { Card, Badge } from '../../components/ui';

const statusColor = { green: 'green', amber: 'amber', red: 'red' };
const statusLabel = { green: 'Good', amber: 'Low', red: 'Out / Critical' };

export default function FranchiseDash({ isAdminView = false }) {
  const totalValue = franchiseStock.reduce((s, f) => s + f.left * 40, 0);
  const criticalItems = franchiseStock.filter(f => f.status === 'red').length;

  return (
    <div className="page-enter p-6 space-y-6">
      {isAdminView && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl px-5 py-3 flex items-center gap-3">
          <span className="text-blue-500 font-900 text-lg">👁</span>
          <p className="text-sm font-700 text-blue-800">View Only — Admin viewing franchise: <strong>Vijay Kulkarni, Pune</strong></p>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Franchise Dashboard</h1>
          <p className="text-sm text-[#6b6680]">Vijay Kulkarni · Pune · Last sync: today 9:00 AM</p>
        </div>
        {criticalItems > 0 && <Badge color="red">⚠️ {criticalItems} item{criticalItems > 1 ? 's' : ''} critical</Badge>}
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Stock Received', value: franchiseStock.reduce((s, f) => s + f.received, 0), icon: '📦' },
          { label: 'Sold', value: franchiseStock.reduce((s, f) => s + f.sold, 0), icon: '✅' },
          { label: 'Left in Stock', value: franchiseStock.reduce((s, f) => s + f.left, 0), icon: '🏷️' },
          { label: 'Est. Value', value: `₹${totalValue}`, icon: '💰' },
        ].map(s => (
          <Card key={s.label} className="p-4 text-center">
            <span className="text-2xl">{s.icon}</span>
            <p className="text-xl font-900 text-[#d63384] mt-1">{s.value}</p>
            <p className="text-xs text-[#6b6680] font-600 mt-0.5">{s.label}</p>
          </Card>
        ))}
      </div>

      {/* Stock table */}
      <Card>
        <div className="p-4 border-b border-[#f0d6e8]">
          <p className="font-800 text-[#1a1127]">Stock Status by Product</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#f0d6e8] bg-[#fff5f8]">
                {['Product', 'Received', 'Sold', 'Left', 'Days of Stock', 'Status'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-700 text-[#6b6680] uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {franchiseStock.map(f => (
                <tr key={f.id} className="border-b border-[#f0d6e8] hover:bg-[#fff5f8]">
                  <td className="px-4 py-3 font-700 text-[#1a1127]">{f.name}</td>
                  <td className="px-4 py-3 text-[#6b6680]">{f.received}</td>
                  <td className="px-4 py-3 text-[#6b6680]">{f.sold}</td>
                  <td className="px-4 py-3 font-800 text-[#1a1127]">{f.left}</td>
                  <td className="px-4 py-3">
                    <span className={`font-800 ${f.daysLeft <= 1 ? 'text-red-600' : f.daysLeft <= 4 ? 'text-amber-600' : 'text-green-600'}`}>
                      {f.daysLeft === 0 ? 'Out of stock' : `~${f.daysLeft} days`}
                    </span>
                  </td>
                  <td className="px-4 py-3"><Badge color={statusColor[f.status]}>{statusLabel[f.status]}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Next dispatch suggestion */}
      <Card className="p-5 bg-gradient-to-r from-[#fff5f8] to-white">
        <p className="font-800 text-[#1a1127] mb-3">📦 Next Dispatch Suggestion</p>
        <p className="text-xs text-[#6b6680] mb-3">Based on current stock levels and average sales rate:</p>
        <div className="flex flex-wrap gap-2">
          {franchiseStock.filter(f => f.status !== 'green').map(f => (
            <div key={f.id} className={`px-3 py-2 rounded-xl text-sm font-700 flex items-center gap-2 ${f.status === 'red' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>
              {f.name}: <strong>reorder {f.status === 'red' ? 'immediately' : 'soon'}</strong>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#6b6680] mt-3">Suggested dispatch date: <strong className="text-[#1a1127]">21 September 2026</strong></p>
      </Card>
    </div>
  );
}
