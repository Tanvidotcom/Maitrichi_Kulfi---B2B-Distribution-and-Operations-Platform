import React, { useState } from 'react';
import { inquiries as initial } from '../../data/mock';
import { Card, Badge, Button } from '../../components/ui';

const statusColor = { New: 'amber', Contacted: 'blue', Closed: 'gray' };

export default function Inquiries() {
  const [items, setItems] = useState(initial.map(i => ({ ...i })));
  const [filter, setFilter] = useState('All');

  const updateStatus = (id, status) => setItems(items.map(i => i.id === id ? { ...i, status } : i));
  const convert = (id) => setItems(items.map(i => i.id === id ? { ...i, status: 'Closed', converted: true }  : i));

  const filtered = filter === 'All' ? items : items.filter(i => i.status === filter);

  return (
    <div className="page-enter p-6">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Inquiries Inbox</h1>
          <p className="text-sm text-[#6b6680]">All incoming inquiries from distributors, retailers, franchise leads</p>
        </div>
      </div>

      <div className="flex gap-2 mb-5 flex-wrap">
        {['All', 'New', 'Contacted', 'Closed'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-700 transition-colors cursor-pointer ${filter === f ? 'bg-[#d63384] text-white' : 'bg-white border border-[#f0d6e8] text-[#6b6680] hover:border-[#f9a8d4]'}`}>
            {f} {f !== 'All' && `(${items.filter(i => i.status === f).length})`}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {filtered.length === 0 && (
          <div className="text-center py-12 text-[#6b6680]">No inquiries in this category</div>
        )}
        {filtered.map(item => (
          <Card key={item.id} className="p-5">
            <div className="flex items-start justify-between flex-wrap gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#fce7f3] flex items-center justify-center text-[#d63384] font-800 shrink-0">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-800 text-[#1a1127]">{item.name}</p>
                    <Badge color={statusColor[item.status]}>{item.status}</Badge>
                    <Badge color={item.type === 'Franchise' ? 'purple' : item.type === 'Distributor' ? 'blue' : 'gray'}>{item.type}</Badge>
                  </div>
                  <p className="text-xs text-[#6b6680] mt-0.5">📍 {item.city} · 📞 {item.phone} · 📅 {item.date}</p>
                  <p className="text-sm text-[#1a1127] mt-2">"{item.message}"</p>
                </div>
              </div>
              <div className="flex flex-col gap-2 items-end">
                <div className="flex gap-2">
                  {item.status === 'New' && <Button onClick={() => updateStatus(item.id, 'Contacted')} size="sm" variant="secondary">Mark Contacted</Button>}
                  {item.status === 'Contacted' && <Button onClick={() => updateStatus(item.id, 'Closed')} size="sm" variant="ghost">Close</Button>}
                </div>
                {item.type === 'Distributor' && item.status !== 'Closed' && (
                  <Button onClick={() => convert(item.id)} size="sm" variant="outline">+ Convert to Distributor</Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
