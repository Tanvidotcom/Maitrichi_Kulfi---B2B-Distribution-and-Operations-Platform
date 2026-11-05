import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { Card, Badge, Button, Spinner } from '../../components/ui';

// Database status is NEW / CONTACTED / CLOSED; the screen shows New / Contacted / Closed.
const label = (s) => (s ? s.charAt(0) + s.slice(1).toLowerCase() : '');
const statusColor = { NEW: 'amber', CONTACTED: 'blue', CLOSED: 'gray' };
const filters = ['ALL', 'NEW', 'CONTACTED', 'CLOSED'];

export default function Inquiries() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    api('/inquiries')
      .then(setItems)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const updated = await api(`/inquiries/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
      // keep the products list we already have; only the status changes
      setItems((list) => list.map((i) => (i.id === id ? { ...i, status: updated.status } : i)));
      setError('');
    } catch (e) { setError(e.message); }
  };

  const filtered = filter === 'ALL' ? items : items.filter((i) => i.status === filter);
  const total = (item) => item.items.reduce((sum, x) => sum + x.qty * x.price, 0);

  return (
    <div className="page-enter p-6">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Inquiries Inbox</h1>
          <p className="text-sm text-[#6b6680]">All incoming inquiries from distributors, retailers, franchise leads</p>
        </div>
      </div>

      <div className="flex gap-2 mb-5 flex-wrap">
        {filters.map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-700 transition-colors cursor-pointer ${filter === f ? 'bg-[#d63384] text-white' : 'bg-white border border-[#f0d6e8] text-[#6b6680] hover:border-[#f9a8d4]'}`}>
            {f === 'ALL' ? 'All' : label(f)} {f !== 'ALL' && `(${items.filter((i) => i.status === f).length})`}
          </button>
        ))}
      </div>

      {error && <p className="mb-4 text-sm font-bold text-red-600">{error}</p>}

      {loading ? (
        <div className="flex justify-center py-16"><Spinner /></div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.length === 0 && (
            <div className="text-center py-12 text-[#6b6680]">No inquiries in this category</div>
          )}
          {filtered.map((item) => (
            <Card key={item.id} className="p-5">
              <div className="flex items-start justify-between flex-wrap gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#fce7f3] flex items-center justify-center text-[#d63384] font-800 shrink-0">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-800 text-[#1a1127]">{item.name}</p>
                      <Badge color={statusColor[item.status]}>{label(item.status)}</Badge>
                      <Badge color={item.type === 'Franchise' ? 'purple' : item.type === 'Distributor' ? 'blue' : 'gray'}>{item.type}</Badge>
                    </div>
                    <p className="text-xs text-[#6b6680] mt-0.5">
                      📍 {item.city} · 📞 {item.phone} · 📅 {new Date(item.createdAt).toLocaleDateString('en-IN')}
                    </p>
                    {item.message && <p className="text-sm text-[#1a1127] mt-2">"{item.message}"</p>}

                    {item.items.length > 0 && (
                      <div className="mt-2 text-sm text-[#1a1127]">
                        {item.items.map((x) => (
                          <p key={x.id}>• {x.product.name} × {x.qty}</p>
                        ))}
                        <p className="font-700 text-[#d63384] mt-1">Total: ₹{total(item)}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2 items-end">
                  <div className="flex gap-2">
                    {item.status === 'NEW' && <Button onClick={() => updateStatus(item.id, 'CONTACTED')} size="sm" variant="secondary">Mark Contacted</Button>}
                    {item.status === 'CONTACTED' && <Button onClick={() => updateStatus(item.id, 'CLOSED')} size="sm" variant="ghost">Close</Button>}
                    {item.status === 'CLOSED' && <Button onClick={() => updateStatus(item.id, 'NEW')} size="sm" variant="ghost">Re-open</Button>}
                  </div>
                  <a href={`https://wa.me/91${item.phone}`} target="_blank" rel="noreferrer">
                    <Button size="sm" variant="outline">💬 WhatsApp</Button>
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
