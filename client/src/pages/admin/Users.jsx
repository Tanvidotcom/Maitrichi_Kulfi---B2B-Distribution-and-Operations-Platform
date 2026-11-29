import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { Card, Badge, Button, Spinner } from '../../components/ui';

// The database uses CAPITAL names (APPROVED); the screen shows "Approved".
const label = (s) => (s ? s.charAt(0) + s.slice(1).toLowerCase() : '-');
const statusColor = { APPROVED: 'green', PENDING: 'amber', DISABLED: 'gray' };

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reset, setReset] = useState(null); // { user, tempPassword } shown once after a reset
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    api('/users')
      .then(setUsers)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const setStatus = async (id, status) => {
    try {
      const updated = await api(`/users/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
      setUsers((list) => list.map((u) => (u.id === id ? updated : u)));
      setError('');
    } catch (e) { setError(e.message); }
  };

  // Make a temporary password for someone who forgot theirs
  const resetPassword = async (u) => {
    if (!window.confirm(`Make a temporary password for ${u.name}? Their old password will stop working.`)) return;
    try {
      const r = await api(`/users/${u.id}/reset-password`, { method: 'POST' });
      setUsers((list) => list.map((x) => (x.id === u.id ? r.user : x)));
      setReset({ user: r.user, tempPassword: r.tempPassword });
      setCopied(false);
      setError('');
    } catch (e) { setError(e.message); }
  };

  const copyPassword = async () => {
    try { await navigator.clipboard.writeText(reset.tempPassword); setCopied(true); } catch { /* ignore */ }
  };

  const resetRequests = users.filter((u) => u.resetRequestedAt).length;

  return (
    <div className="page-enter p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Users</h1>
          <p className="text-sm text-[#6b6680]">Distributors and retailers — manage approvals</p>
        </div>
        <div className="flex gap-2">
          {['PENDING', 'APPROVED', 'DISABLED'].map((s) => (
            <span key={s} className="text-xs font-700 text-[#6b6680]">
              {label(s)}: <strong className="text-[#1a1127]">{users.filter((u) => u.status === s).length}</strong>
            </span>
          ))}
          {resetRequests > 0 && (
            <span className="text-xs font-700 text-amber-700">Password requests: <strong>{resetRequests}</strong></span>
          )}
        </div>
      </div>

      {error && <p className="mb-4 text-sm font-bold text-red-600">{error}</p>}

      {reset && (
        <Card className="p-5 mb-5 border-2 border-[#f9a8d4]">
          <p className="font-800 text-[#1a1127]">Temporary password for {reset.user.name}</p>
          <p className="text-xs text-[#6b6680] mt-1">Shown only once. Send it privately. They must choose their own password at the next login.</p>
          <div className="mt-3 flex items-center gap-3 flex-wrap">
            <code className="px-4 py-2 rounded-xl bg-[#fff5f8] border border-[#f0d6e8] text-lg font-bold tracking-wider text-[#9d1638]">{reset.tempPassword}</code>
            <Button size="sm" variant="secondary" onClick={copyPassword}>{copied ? 'Copied ✓' : 'Copy'}</Button>
            <a
              href={`https://wa.me/91${reset.user.phone}?text=${encodeURIComponent(`Hello ${reset.user.name}, your temporary password for Maitrichi Kulfi is: ${reset.tempPassword}\nPlease log in and choose your own password.`)}`}
              target="_blank" rel="noreferrer"
            >
              <Button size="sm" variant="outline">💬 Send on WhatsApp</Button>
            </a>
            <Button size="sm" variant="ghost" onClick={() => setReset(null)}>Done</Button>
          </div>
        </Card>
      )}

      {loading ? (
        <div className="flex justify-center py-16"><Spinner /></div>
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#f0d6e8]">
                  {['Name', 'Business', 'City', 'Type', 'Phone', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-700 text-[#6b6680] uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.length === 0 && (
                  <tr><td colSpan={7} className="px-4 py-10 text-center text-[#6b6680]">No users have registered yet</td></tr>
                )}
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-[#f0d6e8] hover:bg-[#fff5f8] transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-[#fce7f3] flex items-center justify-center text-[#d63384] font-800 text-xs shrink-0">
                          {u.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-700 text-[#1a1127]">{u.name}</p>
                          <p className="text-xs text-[#6b6680]">{u.email || ''}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-600 text-[#1a1127]">{u.business || '-'}</td>
                    <td className="px-4 py-3 text-[#6b6680]">{u.city || '-'}</td>
                    <td className="px-4 py-3">
                      <Badge color={u.type === 'DISTRIBUTOR' ? 'blue' : 'purple'}>{label(u.type)}</Badge>
                    </td>
                    <td className="px-4 py-3 text-[#6b6680]">{u.phone}</td>
                    <td className="px-4 py-3">
                      <Badge color={statusColor[u.status]}>{label(u.status)}</Badge>
                      {u.resetRequestedAt && <div className="mt-1"><Badge color="amber">🔑 Password requested</Badge></div>}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        {u.status === 'PENDING' && <Button onClick={() => setStatus(u.id, 'APPROVED')} size="sm" variant="secondary">Approve</Button>}
                        {u.status === 'APPROVED' && <Button onClick={() => setStatus(u.id, 'DISABLED')} size="sm" variant="ghost">Disable</Button>}
                        {u.status === 'DISABLED' && <Button onClick={() => setStatus(u.id, 'APPROVED')} size="sm" variant="outline">Re-enable</Button>}
                        <Button onClick={() => resetPassword(u)} size="sm" variant={u.resetRequestedAt ? 'secondary' : 'ghost'}>Reset password</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
