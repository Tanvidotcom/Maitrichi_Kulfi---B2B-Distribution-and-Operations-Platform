import React, { useEffect, useState } from 'react';
import { Card } from '../../components/ui';

const fmtDate = (s) =>
  new Date(s + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

async function request(url, options) {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong');
  return data;
}

const empty = { name: '', phone: '', password: '', business: '', city: '' };
const inputCls = 'w-full border border-[#f0d6e8] rounded-xl px-3 py-2 text-sm outline-none focus:border-[#d63384]';

// Admin only. Lists franchise logins, opens one in view-only mode, and creates new logins.
export default function Franchises({ setPage }) {
  const [list, setList] = useState(null);
  const [error, setError] = useState('');
  const [form, setForm] = useState(empty);
  const [formError, setFormError] = useState('');
  const [done, setDone] = useState('');
  const [saving, setSaving] = useState(false);

  const load = () => request('/api/franchise-view/list').then(setList).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const create = async () => {
    setFormError('');
    setDone('');
    setSaving(true);
    try {
      const u = await request('/api/users/franchise', { method: 'POST', body: JSON.stringify(form) });
      setDone(`Franchise login created for ${u.name} (${u.phone}). Share the password with them privately.`);
      setForm(empty);
      load();
    } catch (e) {
      setFormError(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-enter p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-900 text-[#1a1127]">Franchises</h1>
        <p className="text-sm text-[#6b6680]">Create franchise logins and view their numbers (view only).</p>
      </div>

      {error && <p className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm font-700">{error}</p>}

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#f0d6e8] bg-[#fff5f8]">
                {['Name', 'Franchise', 'City', 'Phone', 'Last closing', ''].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-700 text-[#6b6680] uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {!list && <tr><td colSpan={6} className="px-4 py-6 text-[#6b6680]">Loading…</td></tr>}
              {list && list.length === 0 && <tr><td colSpan={6} className="px-4 py-6 text-[#6b6680]">No franchise logins yet. Create one below.</td></tr>}
              {list && list.map((f) => (
                <tr key={f.id} className="border-b border-[#f0d6e8] hover:bg-[#fff5f8]">
                  <td className="px-4 py-3 font-700 text-[#1a1127]">{f.name}</td>
                  <td className="px-4 py-3 text-[#6b6680]">{f.business}</td>
                  <td className="px-4 py-3 text-[#6b6680]">{f.city}</td>
                  <td className="px-4 py-3 text-[#6b6680]">{f.phone}</td>
                  <td className="px-4 py-3 text-[#6b6680]">{f.lastClosingDate ? fmtDate(f.lastClosingDate) : '—'}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setPage('admin-franchise-' + f.id)}
                      className="px-3 py-1.5 rounded-full text-xs font-700 bg-[#fce7f3] text-[#d63384] hover:bg-[#f9a8d4] cursor-pointer"
                    >
                      👁 View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="p-5">
        <p className="font-800 text-[#1a1127] mb-3">Create a franchise login</p>
        <div className="grid sm:grid-cols-2 gap-3">
          <input className={inputCls} placeholder="Owner name" value={form.name} onChange={set('name')} />
          <input className={inputCls} placeholder="Mobile (10 digits)" value={form.phone} onChange={set('phone')} inputMode="numeric" maxLength={10} />
          <input className={inputCls} placeholder="Franchise name" value={form.business} onChange={set('business')} />
          <input className={inputCls} placeholder="City" value={form.city} onChange={set('city')} />
          <input className={inputCls} placeholder="Password (8 or more characters)" type="password" value={form.password} onChange={set('password')} />
        </div>
        {formError && <p className="mt-3 text-sm font-700 text-red-600">{formError}</p>}
        {done && <p className="mt-3 text-sm font-700 text-green-700">{done}</p>}
        <button
          onClick={create}
          disabled={saving}
          className="mt-4 px-5 py-2 rounded-xl bg-[#d63384] text-white text-sm font-700 disabled:opacity-60 cursor-pointer"
        >
          {saving ? 'Creating…' : 'Create login'}
        </button>
      </Card>
    </div>
  );
}
