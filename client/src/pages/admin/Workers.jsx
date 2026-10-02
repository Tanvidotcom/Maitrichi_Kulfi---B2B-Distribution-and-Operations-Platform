import React, { useState } from 'react';
import { workers as initial } from '../../data/mock';
import { Card, Badge, Button } from '../../components/ui';

const TODAY = '2026-09-19';

export default function Workers({ role }) {
  const [tab, setTab] = useState('attendance');
  const [workers, setWorkers] = useState(initial.map(w => ({ ...w, attendance: { ...w.attendance } })));
  const [hours, setHours] = useState({});
  const isAdmin = role === 'Admin';

  const toggleAttendance = (id, present) => {
    setWorkers(ws => ws.map(w => {
      if (w.id !== id) return w;
      return { ...w, attendance: { ...w.attendance, [TODAY]: { present, hours: present ? 8 : 0 } } };
    }));
  };

  const saveHours = (id) => {
    const h = parseInt(hours[id] || '8');
    setWorkers(ws => ws.map(w => {
      if (w.id !== id) return w;
      return { ...w, attendance: { ...w.attendance, [TODAY]: { present: true, hours: h } } };
    }));
    setHours(h2 => ({ ...h2, [id]: '' }));
  };

  const presentToday = workers.filter(w => w.attendance[TODAY]?.present).length;
  const totalWages = workers.reduce((s, w) => {
    const days = Object.values(w.attendance).filter(a => a.present).length;
    return s + days * w.wage;
  }, 0);

  return (
    <div className="page-enter p-6">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Workers</h1>
          <p className="text-sm text-[#6b6680]">{presentToday}/{workers.length} present today · {new Date(TODAY).toDateString()}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setTab('attendance')}
            className={`px-4 py-2 rounded-xl text-sm font-700 cursor-pointer ${tab === 'attendance' ? 'bg-[#d63384] text-white' : 'bg-white border border-[#f0d6e8] text-[#6b6680]'}`}>
            📋 Attendance
          </button>
          {isAdmin && (
            <button onClick={() => setTab('payroll')}
              className={`px-4 py-2 rounded-xl text-sm font-700 cursor-pointer ${tab === 'payroll' ? 'bg-[#d63384] text-white' : 'bg-white border border-[#f0d6e8] text-[#6b6680]'}`}>
              💰 Payroll
            </button>
          )}
        </div>
      </div>

      {tab === 'attendance' && (
        <div className="flex flex-col gap-3">
          {workers.map(w => {
            const todayAtt = w.attendance[TODAY] ?? { present: false, hours: 0 };
            return (
              <Card key={w.id} className="p-4">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#fce7f3] flex items-center justify-center text-[#d63384] font-800 shrink-0">{w.name.charAt(0)}</div>
                    <div>
                      <p className="font-800 text-[#1a1127]">{w.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Badge color={w.type === 'Operator' ? 'blue' : 'gray'}>{w.type}</Badge>
                        <span className="text-xs text-[#6b6680]">{w.phone}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {/* Toggle */}
                    <button onClick={() => toggleAttendance(w.id, !todayAtt.present)}
                      className={`relative w-12 h-6 rounded-full transition-colors cursor-pointer ${todayAtt.present ? 'bg-green-500' : 'bg-[#f0d6e8]'}`}>
                      <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${todayAtt.present ? 'left-6' : 'left-0.5'}`} />
                    </button>
                    <span className={`text-sm font-700 ${todayAtt.present ? 'text-green-600' : 'text-[#6b6680]'}`}>
                      {todayAtt.present ? 'Present' : 'Absent'}
                    </span>
                    {todayAtt.present && (
                      <div className="flex items-center gap-2">
                        <input type="number" min={1} max={12} value={hours[w.id] ?? todayAtt.hours}
                          onChange={e => setHours(h => ({ ...h, [w.id]: e.target.value }))}
                          className="w-14 px-2 py-1 rounded-lg border border-[#f0d6e8] text-sm font-700 focus:outline-none focus:border-[#d63384] text-center" />
                        <span className="text-xs text-[#6b6680]">hrs</span>
                        <Button onClick={() => saveHours(w.id)} size="sm" variant="secondary">Save</Button>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {tab === 'payroll' && isAdmin && (
        <div>
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <Card className="p-4 text-center">
              <p className="text-2xl font-900 text-[#d63384]">₹{totalWages.toLocaleString()}</p>
              <p className="text-xs text-[#6b6680] font-700 mt-1">Estimated Wages (2 days shown)</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-2xl font-900 text-[#1a1127]">{workers.filter(w => w.type === 'Operator').length}</p>
              <p className="text-xs text-[#6b6680] font-700 mt-1">Operators</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-2xl font-900 text-[#1a1127]">{workers.filter(w => w.type === 'Labourer').length}</p>
              <p className="text-xs text-[#6b6680] font-700 mt-1">Labourers</p>
            </Card>
          </div>
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#f0d6e8] bg-[#fff5f8]">
                    {['Worker', 'Type', 'Daily Rate', 'Days Present', 'Total Wages'].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-xs font-700 text-[#6b6680] uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {workers.map(w => {
                    const days = Object.values(w.attendance).filter(a => a.present).length;
                    return (
                      <tr key={w.id} className="border-b border-[#f0d6e8] hover:bg-[#fff5f8]">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-[#fce7f3] flex items-center justify-center text-[#d63384] font-800 text-xs">{w.name.charAt(0)}</div>
                            <span className="font-700 text-[#1a1127]">{w.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3"><Badge color={w.type === 'Operator' ? 'blue' : 'gray'}>{w.type}</Badge></td>
                        <td className="px-4 py-3 text-[#1a1127] font-700">₹{w.wage}/day</td>
                        <td className="px-4 py-3 text-[#1a1127] font-700">{days}</td>
                        <td className="px-4 py-3 font-900 text-[#d63384]">₹{(days * w.wage).toLocaleString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
