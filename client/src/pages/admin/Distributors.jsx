import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { Card, Badge } from '../../components/ui';

// status from the server (PENDING, APPROVED, DISABLED) -> [label, badge colour]
const STATUS = {
  APPROVED: ['Approved', 'green'],
  PENDING: ['Pending', 'amber'],
  DISABLED: ['Disabled', 'gray'],
};

export default function Distributors() {
  const [distributors, setDistributors] = useState([]);
  const [counts, setCounts] = useState({}); // distributor id -> { sent, received }
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const list = await api('/users?type=DISTRIBUTOR');
        setDistributors(list);

        // How many dispatches each distributor has had. If this fails the page still works.
        const dispatches = await api('/dispatch').catch(() => []);
        const c = {};
        for (const d of dispatches) {
          if (!d.distributor) continue;
          const row = (c[d.distributor.id] ??= { sent: 0, received: 0 });
          row.sent += 1;
          if (d.status === 'DELIVERED') row.received += 1;
        }
        setCounts(c);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const q = search.toLowerCase();
  const filtered = distributors.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      (d.city ?? '').toLowerCase().includes(q) ||
      (d.business ?? '').toLowerCase().includes(q),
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
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, business or city…"
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-[#f0d6e8] bg-white focus:outline-none focus:border-[#d63384] text-sm font-600 transition-colors"
        />
      </div>

      {error && (
        <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-sm font-600 text-red-600">
          {error}
        </div>
      )}

      {loading && <p className="text-sm text-[#6b6680]">Loading…</p>}

      {!loading && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#f0d6e8] bg-[#fff5f8]">
                  {['Name', 'Business', 'City', 'Phone', 'GST Number', 'Email', 'Dispatches', 'Status'].map(
                    (h) => (
                      <th
                        key={h}
                        className="text-left px-4 py-3 text-xs font-700 text-[#6b6680] uppercase tracking-wide"
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {filtered.map((d) => {
                  const [label, color] = STATUS[d.status] ?? [d.status, 'gray'];
                  const c = counts[d.id] ?? { sent: 0, received: 0 };
                  return (
                    <tr
                      key={d.id}
                      className="border-b border-[#f0d6e8] hover:bg-[#fff5f8] transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-[#fce7f3] flex items-center justify-center text-[#d63384] font-800 text-xs shrink-0">
                            {d.name.charAt(0)}
                          </div>
                          <span className="font-700 text-[#1a1127]">{d.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[#1a1127]">{d.business || '–'}</td>
                      <td className="px-4 py-3 text-[#6b6680]">{d.city || '–'}</td>
                      <td className="px-4 py-3 text-[#6b6680]">{d.phone}</td>
                      <td className="px-4 py-3">
                        {d.gst ? (
                          <code className="text-xs bg-[#f0d6e8] px-2 py-0.5 rounded text-[#d63384] font-700">
                            {d.gst}
                          </code>
                        ) : (
                          <span className="text-[#c4a8ba] text-xs">–</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-[#6b6680]">{d.email || '–'}</td>
                      <td className="px-4 py-3 text-[#1a1127]">
                        <span className="font-800">{c.received}</span> received
                        <span className="text-xs text-[#6b6680]"> · {c.sent} sent</span>
                      </td>
                      <td className="px-4 py-3">
                        <Badge color={color}>{label}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-10 text-[#6b6680]">No distributors found</div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
