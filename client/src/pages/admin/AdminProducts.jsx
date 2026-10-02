import React, { useState } from 'react';
import { products as initialProducts } from '../../data/mock';
import { Card, Badge, Button } from '../../components/ui';

export default function AdminProducts({ role }) {
  const [items, setItems] = useState(initialProducts.map(p => ({ ...p })));
  const [editing, setEditing] = useState(null);
  const [tempPrice, setTempPrice] = useState('');
  const isAdmin = role === 'Admin';

  const startEdit = (id, price) => { setEditing(id); setTempPrice(String(price)); };
  const saveEdit = (id) => {
    const p = parseInt(tempPrice);
    if (!isNaN(p) && p > 0) setItems(items.map(i => i.id === id ? { ...i, price: p } : i));
    setEditing(null);
  };

  return (
    <div className="page-enter p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Products & Prices</h1>
          <p className="text-sm text-[#6b6680]">{isAdmin ? 'Admin can edit prices' : 'Manager — read-only view'}</p>
        </div>
        {!isAdmin && <Badge color="amber">Read-only</Badge>}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {items.map(p => (
          <Card key={p.id} className="overflow-hidden">
            <img src={p.img} alt={p.name} className="w-full h-40 object-cover bg-[#fff5f8]" />
            <div className="p-4">
              <p className="font-800 text-[#1a1127] text-sm">{p.name}</p>
              <p className="text-xs text-[#6b6680]">{p.nameMr}</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge color="gray">{p.category}</Badge>
                <Badge color="gray">{p.weight}</Badge>
              </div>

              {/* Price edit */}
              <div className="mt-3 flex items-center justify-between">
                <div>
                  {editing === p.id ? (
                    <div className="flex items-center gap-2">
                      <span className="font-700 text-[#1a1127]">₹</span>
                      <input type="number" value={tempPrice} onChange={e => setTempPrice(e.target.value)}
                        className="w-16 px-2 py-1 rounded-lg border-2 border-[#d63384] text-sm font-700 focus:outline-none" autoFocus />
                    </div>
                  ) : (
                    <p className="text-xl font-900 text-[#d63384]">₹{p.price}</p>
                  )}
                  <p className="text-xs text-[#6b6680]">per piece</p>
                </div>
                {isAdmin && (
                  editing === p.id ? (
                    <div className="flex gap-1">
                      <Button onClick={() => saveEdit(p.id)} size="sm">Save</Button>
                      <Button onClick={() => setEditing(null)} variant="ghost" size="sm">✕</Button>
                    </div>
                  ) : (
                    <Button onClick={() => startEdit(p.id, p.price)} variant="secondary" size="sm">Edit</Button>
                  )
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
