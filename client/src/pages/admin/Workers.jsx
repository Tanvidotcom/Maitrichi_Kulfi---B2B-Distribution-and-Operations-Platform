import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { Card, Badge, Button, Input, Select, Spinner } from '../../components/ui';

// Database uses OPERATOR / LABOURER; the screen shows Operator / Labourer.
const label = (s) => (s ? s.charAt(0) + s.slice(1).toLowerCase() : '');
const typeOptions = [
  { value: 'LABOURER', label: 'Labourer' },
  { value: 'OPERATOR', label: 'Operator' },
];
const emptyForm = { name: '', phone: '', type: 'LABOURER', hourlyWage: '' };

// Today's date as 2026-11-05 (in the computer's own time zone)
const todayText = () => new Date().toLocaleDateString('en-CA');

export default function Workers({ role }) {
  const isAdmin = role === 'Admin';
  const today = todayText();

  const [tab, setTab] = useState('attendance');
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [hours, setHours] = useState({});

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const [month, setMonth] = useState(today.slice(0, 7));
  const [payroll, setPayroll] = useState(null);
  const [payLoading, setPayLoading] = useState(false);

  // Load workers (with today's attendance)
  useEffect(() => {
    api(`/workers?date=${today}`)
      .then(setWorkers)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [today]);

  // Load payroll when the Payroll tab is open (Admin only)
  useEffect(() => {
    if (tab !== 'payroll' || !isAdmin) return;
    setPayLoading(true);
    api(`/workers/payroll?month=${month}`)
      .then((data) => { setPayroll(data); setError(''); })
      .catch((e) => setError(e.message))
      .finally(() => setPayLoading(false));
  }, [tab, month, isAdmin]);

  const saveAttendance = async (id, present, hrs) => {
    try {
      const saved = await api(`/workers/${id}/attendance`, {
        method: 'PUT',
        body: JSON.stringify({ date: today, present, hours: hrs }),
      });
      setWorkers((list) => list.map((w) => (w.id === id ? { ...w, today: saved } : w)));
      setHours((h) => ({ ...h, [id]: '' }));
      setError('');
    } catch (e) { setError(e.message); }
  };

  const toggle = (w) => {
    const present = !(w.today?.present);
    saveAttendance(w.id, present, present ? 8 : 0);
  };

  const saveHours = (w) => {
    const h = parseFloat(hours[w.id]);
    if (isNaN(h) || h <= 0 || h > 24) { setError('Enter hours between 1 and 24'); return; }
    saveAttendance(w.id, true, h);
  };

  const setField = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const addWorker = async () => {
    setFormError('');
    setSaving(true);
    try {
      const created = await api('/workers', {
        method: 'POST',
        body: JSON.stringify({ ...form, hourlyWage: Number(form.hourlyWage) }),
      });
      setWorkers((list) => [...list, created]);
      setForm(emptyForm);
      setShowForm(false);
    } catch (e) { setFormError(e.message); }
    setSaving(false);
  };

  const removeWorker = async (w) => {
    if (!window.confirm(`Remove ${w.name}? Their old attendance is kept.`)) return;
    try {
      await api(`/workers/${w.id}`, { method: 'PATCH', body: JSON.stringify({ active: false }) });
      setWorkers((list) => list.filter((x) => x.id !== w.id));
    } catch (e) { setError(e.message); }
  };

  const presentToday = workers.filter((w) => w.today?.present).length;

  const tabClass = (name) =>
    `px-4 py-2 rounded-xl text-sm font-700 cursor-pointer ${tab === name ? 'bg-[#d63384] text-white' : 'bg-white border border-[#f0d6e8] text-[#6b6680]'}`;

  return (
    <div className="page-enter p-6">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Workers</h1>
          <p className="text-sm text-[#6b6680]">
            {presentToday}/{workers.length} present today · {new Date(`${today}T00:00:00`).toDateString()}
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => setTab('attendance')} className={tabClass('attendance')}>📋 Attendance</button>
          {isAdmin && <button onClick={() => setTab('payroll')} className={tabClass('payroll')}>💰 Payroll</button>}
          {isAdmin && tab === 'attendance' && (
            <Button onClick={() => { setShowForm(!showForm); setFormError(''); }}>
              {showForm ? 'Close' : '+ Add worker'}
            </Button>
          )}
        </div>
      </div>

      {error && <p className="mb-4 text-sm font-bold text-red-600">{error}</p>}

      {/* Add worker form (Admin only) */}
      {isAdmin && showForm && tab === 'attendance' && (
        <Card className="p-5 mb-6">
          <h2 className="font-800 text-[#1a1127] mb-4">New worker</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Name" value={form.name} onChange={setField('name')} placeholder="Santosh Kale" />
            <Input label="Phone (optional)" value={form.phone} onChange={setField('phone')} placeholder="9876543210" />
            <Select label="Type" value={form.type} onChange={setField('type')} options={typeOptions} />
            <Input label="Hourly wage (₹ per hour)" type="number" value={form.hourlyWage} onChange={setField('hourlyWage')} placeholder="60" />
          </div>
          {formError && <p className="mt-3 text-sm font-bold text-red-600">{formError}</p>}
          <div className="mt-4 flex gap-2">
            <Button onClick={addWorker} disabled={saving}>{saving ? 'Saving...' : 'Save worker'}</Button>
            <Button variant="ghost" onClick={() => { setShowForm(false); setForm(emptyForm); setFormError(''); }}>Cancel</Button>
          </div>
        </Card>
      )}

      {loading && <div className="flex justify-center py-16"><Spinner /></div>}

      {/* ATTENDANCE TAB */}
      {!loading && tab === 'attendance' && (
        <div className="flex flex-col gap-3">
          {workers.length === 0 && (
            <div className="text-center py-12 text-[#6b6680]">
              No workers yet{isAdmin ? ' — click "+ Add worker" to add the first one' : ''}
            </div>
          )}
          {workers.map((w) => {
            const present = !!w.today?.present;
            return (
              <Card key={w.id} className="p-4">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#fce7f3] flex items-center justify-center text-[#d63384] font-800 shrink-0">{w.name.charAt(0)}</div>
                    <div>
                      <p className="font-800 text-[#1a1127]">{w.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Badge color={w.type === 'OPERATOR' ? 'blue' : 'gray'}>{label(w.type)}</Badge>
                        <span className="text-xs text-[#6b6680]">{w.phone || ''}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <button onClick={() => toggle(w)}
                      className={`relative w-12 h-6 rounded-full transition-colors cursor-pointer ${present ? 'bg-green-500' : 'bg-[#f0d6e8]'}`}>
                      <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${present ? 'left-6' : 'left-0.5'}`} />
                    </button>
                    <span className={`text-sm font-700 ${present ? 'text-green-600' : 'text-[#6b6680]'}`}>
                      {present ? 'Present' : 'Absent'}
                    </span>
                    {present && (
                      <div className="flex items-center gap-2">
                        <input type="number" min={0.5} max={24} step={0.5}
                          value={hours[w.id] ?? w.today.hours}
                          onChange={(e) => setHours((h) => ({ ...h, [w.id]: e.target.value }))}
                          className="w-16 px-2 py-1 rounded-lg border border-[#f0d6e8] text-sm font-700 focus:outline-none focus:border-[#d63384] text-center" />
                        <span className="text-xs text-[#6b6680]">hrs</span>
                        <Button onClick={() => saveHours(w)} size="sm" variant="secondary">Save</Button>
                      </div>
                    )}
                    {isAdmin && <Button onClick={() => removeWorker(w)} size="sm" variant="ghost">Remove</Button>}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* PAYROLL TAB (Admin only) */}
      {!loading && tab === 'payroll' && isAdmin && (
        <div>
          <div className="flex items-end gap-3 mb-4">
            <div>
              <label className="text-sm font-600 text-[#1a1127] block mb-1.5">Month</label>
              <input type="month" value={month} onChange={(e) => e.target.value && setMonth(e.target.value)}
                className="px-4 py-2.5 rounded-xl border-2 border-[#f0d6e8] bg-white text-[#1a1127] text-sm font-medium focus:outline-none focus:border-[#d63384]" />
            </div>
          </div>

          {payLoading || !payroll ? (
            <div className="flex justify-center py-16"><Spinner /></div>
          ) : (
            <>
              <div className="grid sm:grid-cols-3 gap-4 mb-6">
                <Card className="p-4 text-center">
                  <p className="text-2xl font-900 text-[#d63384]">₹{payroll.grandTotal.toLocaleString('en-IN')}</p>
                  <p className="text-xs text-[#6b6680] font-700 mt-1">Total wages this month</p>
                </Card>
                <Card className="p-4 text-center">
                  <p className="text-2xl font-900 text-[#1a1127]">{workers.filter((w) => w.type === 'OPERATOR').length}</p>
                  <p className="text-xs text-[#6b6680] font-700 mt-1">Operators</p>
                </Card>
                <Card className="p-4 text-center">
                  <p className="text-2xl font-900 text-[#1a1127]">{workers.filter((w) => w.type === 'LABOURER').length}</p>
                  <p className="text-xs text-[#6b6680] font-700 mt-1">Labourers</p>
                </Card>
              </div>
              <Card>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#f0d6e8] bg-[#fff5f8]">
                        {['Worker', 'Type', 'Hourly Rate', 'Days Present', 'Hours', 'Total Wages'].map((h) => (
                          <th key={h} className="text-left px-4 py-3 text-xs font-700 text-[#6b6680] uppercase tracking-wide">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {payroll.rows.length === 0 && (
                        <tr><td colSpan={6} className="px-4 py-10 text-center text-[#6b6680]">No workers yet</td></tr>
                      )}
                      {payroll.rows.map((r) => (
                        <tr key={r.id} className="border-b border-[#f0d6e8] hover:bg-[#fff5f8]">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-[#fce7f3] flex items-center justify-center text-[#d63384] font-800 text-xs">{r.name.charAt(0)}</div>
                              <span className="font-700 text-[#1a1127]">{r.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3"><Badge color={r.type === 'OPERATOR' ? 'blue' : 'gray'}>{label(r.type)}</Badge></td>
                          <td className="px-4 py-3 text-[#1a1127] font-700">₹{r.hourlyWage}/hr</td>
                          <td className="px-4 py-3 text-[#1a1127] font-700">{r.days}</td>
                          <td className="px-4 py-3 text-[#1a1127] font-700">{r.hours}</td>
                          <td className="px-4 py-3 font-900 text-[#d63384]">₹{r.total.toLocaleString('en-IN')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </>
          )}
        </div>
      )}
    </div>
  );
}
