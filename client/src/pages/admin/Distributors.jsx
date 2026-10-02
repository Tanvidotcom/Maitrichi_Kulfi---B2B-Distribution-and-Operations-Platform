import React, { useState } from 'react';
import { users } from '../../data/mock';
import { Card, Badge } from '../../components/ui';

const distributors = users.filter(u => u.type === 'Distributor');

export default function Distributors() {
  const [search, setSearch] = useState('');
  const filtered = distributors.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) || d.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-enter p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Distributors</h1>
          <p className="text-sm text-[#6b6680]">{distributors.length} registered distributors</p>
        </div>
      </div>

      <div className="relative mb-5">
        <span className="absolute left-4 top-1/2 -translate-y-1/2">🔍</span>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or city…"
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-[#f0d6e8] bg-white focus:outline-none focus:border-[#d63384] text-sm font-600 transition-colors" />
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#f0d6e8] bg-[#fff5f8]">
                {['Name', 'Business', 'City', 'Phone', 'GST Number', 'Email', 'Status'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-700 text-[#6b6680] uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(d => (
                <tr key={d.id} className="border-b border-[#f0d6e8] hover:bg-[#fff5f8] transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-[#fce7f3] flex items-center justify-center text-[#d63384] font-800 text-xs shrink-0">{d.name.charAt(0)}</div>
                      <span className="font-700 text-[#1a1127]">{d.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[#1a1127]">{d.business}</td>
                  <td className="px-4 py-3 text-[#6b6680]">{d.city}</td>
                  <td className="px-4 py-3 text-[#6b6680]">{d.phone}</td>
                  <td className="px-4 py-3">
                    {d.gst ? <code className="text-xs bg-[#f0d6e8] px-2 py-0.5 rounded text-[#d63384] font-700">{d.gst}</code> : <span className="text-[#c4a8ba] text-xs">–</span>}
                  </td>
                  <td className="px-4 py-3 text-[#6b6680]">{d.email}</td>
                  <td className="px-4 py-3"><Badge color={d.status === 'Approved' ? 'green' : d.status === 'Pending' ? 'amber' : 'gray'}>{d.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="text-center py-10 text-[#6b6680]">No distributors found</div>}
        </div>
      </Card>
    </div>
  );
}
