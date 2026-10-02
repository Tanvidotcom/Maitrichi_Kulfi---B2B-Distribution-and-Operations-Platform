import React, { useState } from 'react';
import { users as initial } from '../../data/mock';
import { Card, Badge, Button } from '../../components/ui';

const statusColor = { Approved: 'green', Pending: 'amber', Disabled: 'gray' };

export default function Users() {
  const [users, setUsers] = useState(initial.map(u => ({ ...u })));
  const approve = (id) => setUsers(users.map(u => u.id === id ? { ...u, status: 'Approved' } : u));
  const disable = (id) => setUsers(users.map(u => u.id === id ? { ...u, status: 'Disabled' } : u));

  return (
    <div className="page-enter p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Users</h1>
          <p className="text-sm text-[#6b6680]">Distributors and retailers — manage approvals</p>
        </div>
        <div className="flex gap-2">
          {(['Pending','Approved','Disabled'] ).map(s => (
            <span key={s} className="text-xs font-700 text-[#6b6680]">
              {s}: <strong className="text-[#1a1127]">{users.filter(u => u.status === s).length}</strong>
            </span>
          ))}
        </div>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#f0d6e8]">
                {['Name', 'Business', 'City', 'Type', 'Phone', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-700 text-[#6b6680] uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} className="border-b border-[#f0d6e8] hover:bg-[#fff5f8] transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-[#fce7f3] flex items-center justify-center text-[#d63384] font-800 text-xs shrink-0">
                        {u.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-700 text-[#1a1127]">{u.name}</p>
                        <p className="text-xs text-[#6b6680]">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-600 text-[#1a1127]">{u.business}</td>
                  <td className="px-4 py-3 text-[#6b6680]">{u.city}</td>
                  <td className="px-4 py-3"><Badge color={u.type === 'Distributor' ? 'blue' : 'purple'}>{u.type}</Badge></td>
                  <td className="px-4 py-3 text-[#6b6680]">{u.phone}</td>
                  <td className="px-4 py-3"><Badge color={statusColor[u.status]}>{u.status}</Badge></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      {u.status === 'Pending' && <Button onClick={() => approve(u.id)} size="sm" variant="secondary">Approve</Button>}
                      {u.status === 'Approved' && <Button onClick={() => disable(u.id)} size="sm" variant="ghost">Disable</Button>}
                      {u.status === 'Disabled' && <Button onClick={() => approve(u.id)} size="sm" variant="outline">Re-enable</Button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
