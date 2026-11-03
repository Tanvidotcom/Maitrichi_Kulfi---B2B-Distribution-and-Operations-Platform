import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { Card, Badge, Button, Input, Select, Textarea, Spinner } from '../../components/ui';

const emptyForm = {
  name: '', nameMr: '', category: 'Kulfi', flavour: '', weight: '',
  price: '', description: '', descriptionMr: '', img: '', badge: '',
};

const categoryOptions = [
  { value: 'Kulfi', label: 'Kulfi' },
  { value: 'Cup', label: 'Cup' },
  { value: 'Family pack', label: 'Family pack' },
];

const badgeOptions = [
  { value: '', label: 'No badge' },
  { value: 'bestseller', label: 'Bestseller' },
  { value: 'new', label: 'New' },
  { value: 'popular', label: 'Popular' },
];

export default function AdminProducts({ role }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);
  const [tempPrice, setTempPrice] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const isAdmin = role === 'Admin';

  // Load all products from the database when the page opens
  useEffect(() => {
    api('/products/admin/all')
      .then(setItems)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  // Put the updated product back into the list
  const replaceItem = (updated) =>
    setItems((list) => list.map((i) => (i.id === updated.id ? updated : i)));

  const startEdit = (id, price) => { setEditing(id); setTempPrice(String(price)); setError(''); };

  const saveEdit = async (id) => {
    const p = parseInt(tempPrice, 10);
    if (isNaN(p) || p <= 0) { setError('Enter a price above 0'); return; }
    try {
      const updated = await api(`/products/${id}`, { method: 'PATCH', body: JSON.stringify({ price: p }) });
      replaceItem(updated);
      setEditing(null);
      setError('');
    } catch (e) { setError(e.message); }
  };

  const toggleActive = async (p) => {
    try {
      const updated = await api(`/products/${p.id}`, { method: 'PATCH', body: JSON.stringify({ active: !p.active }) });
      replaceItem(updated);
      setError('');
    } catch (e) { setError(e.message); }
  };

  const setField = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const addProduct = async () => {
    setFormError('');
    setSaving(true);
    try {
      const created = await api('/products', {
        method: 'POST',
        body: JSON.stringify({ ...form, price: Number(form.price), badge: form.badge || null }),
      });
      setItems((list) => [...list, created]);
      setForm(emptyForm);
      setShowForm(false);
    } catch (e) { setFormError(e.message); }
    setSaving(false);
  };

  return (
    <div className="page-enter p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-900 text-[#1a1127]">Products & Prices</h1>
          <p className="text-sm text-[#6b6680]">{isAdmin ? 'Admin can add products and edit prices' : 'Manager — read-only view'}</p>
        </div>
        {!isAdmin && <Badge color="amber">Read-only</Badge>}
        {isAdmin && (
          <Button onClick={() => { setShowForm(!showForm); setFormError(''); }}>
            {showForm ? 'Close' : '+ Add product'}
          </Button>
        )}
      </div>

      {error && <p className="mb-4 text-sm font-bold text-red-600">{error}</p>}

      {/* Add product form (admin only) */}
      {isAdmin && showForm && (
        <Card className="p-5 mb-6">
          <h2 className="font-800 text-[#1a1127] mb-4">New product</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Name (English)" value={form.name} onChange={setField('name')} placeholder="Kesar Pista Kulfi" />
            <Input label="Name (Marathi)" value={form.nameMr} onChange={setField('nameMr')} placeholder="केशर पिस्ता कुल्फी" />
            <Select label="Category" value={form.category} onChange={setField('category')} options={categoryOptions} />
            <Input label="Flavour" value={form.flavour} onChange={setField('flavour')} placeholder="Pista" />
            <Input label="Weight" value={form.weight} onChange={setField('weight')} placeholder="80g" />
            <Input label="Price (₹ per piece)" type="number" value={form.price} onChange={setField('price')} placeholder="40" />
            <Select label="Badge" value={form.badge} onChange={setField('badge')} options={badgeOptions} />
            <Input label="Image link (https://...)" value={form.img} onChange={setField('img')} placeholder="https://res.cloudinary.com/..." />
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mt-4">
            <Textarea label="Description (English)" rows={3} value={form.description} onChange={setField('description')} />
            <Textarea label="Description (Marathi)" rows={3} value={form.descriptionMr} onChange={setField('descriptionMr')} />
          </div>
          {formError && <p className="mt-3 text-sm font-bold text-red-600">{formError}</p>}
          <div className="mt-4 flex gap-2">
            <Button onClick={addProduct} disabled={saving}>{saving ? 'Saving...' : 'Save product'}</Button>
            <Button variant="ghost" onClick={() => { setShowForm(false); setForm(emptyForm); setFormError(''); }}>Cancel</Button>
          </div>
        </Card>
      )}

      {loading ? (
        <div className="flex justify-center py-16"><Spinner /></div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {items.map((p) => (
            <Card key={p.id} className={`overflow-hidden ${p.active ? '' : 'opacity-60'}`}>
              <img src={p.img} alt={p.name} className="w-full h-40 object-cover bg-[#fff5f8]" />
              <div className="p-4">
                <p className="font-800 text-[#1a1127] text-sm">{p.name}</p>
                <p className="text-xs text-[#6b6680]">{p.nameMr}</p>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <Badge color="gray">{p.category}</Badge>
                  <Badge color="gray">{p.weight}</Badge>
                  {!p.active && <Badge color="red">Hidden</Badge>}
                </div>

                {/* Price edit */}
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    {editing === p.id ? (
                      <div className="flex items-center gap-2">
                        <span className="font-700 text-[#1a1127]">₹</span>
                        <input type="number" value={tempPrice} onChange={(e) => setTempPrice(e.target.value)}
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
                      <div className="flex gap-1">
                        <Button onClick={() => startEdit(p.id, p.price)} variant="secondary" size="sm">Edit</Button>
                        <Button onClick={() => toggleActive(p)} variant="ghost" size="sm">{p.active ? 'Hide' : 'Show'}</Button>
                      </div>
                    )
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}