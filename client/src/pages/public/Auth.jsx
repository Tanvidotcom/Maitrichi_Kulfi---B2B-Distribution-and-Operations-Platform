import React, { useState } from 'react';
import { t } from '../../lib/i18n';
import { Card, Button, Input, Select } from '../../components/ui';
import { api } from '../../lib/api';
import { PHONE_DISPLAY } from '../../config';

export function LoginPage({ lang, setPage, onLogin }) {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!phone || !password) return;
    setLoading(true);
    setError('');
    try {
      await onLogin(phone, password);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="page-enter min-h-[70vh] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#d63384] to-[#f472b6] flex items-center justify-center text-white font-900 text-2xl mx-auto mb-3">मै</div>
          <h1 className="text-2xl font-900 text-[#1a1127]">{t(lang, 'login')}</h1>
          <p className="text-sm text-[#6b6680] mt-1">Welcome back to Maitrichi Kulfi</p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input label={t(lang, 'phone')} value={phone} onChange={setPhone} placeholder="9876543210" type="tel" required />
          <Input label={t(lang, 'password')} value={password} onChange={setPassword} placeholder="••••••••" type="password" required />
          {error && <p className="text-sm text-red-600 font-600">{error}</p>}
          <Button type="submit" size="lg" className="w-full mt-2" disabled={loading}>
            {loading ? '⏳ Logging in…' : t(lang, 'login')}
          </Button>
        </form>
        <div className="mt-6 text-center">
          <p className="text-sm text-[#6b6680]">New distributor or retailer?{' '}
            <button onClick={() => setPage('register')} className="text-[#d63384] font-700 cursor-pointer hover:underline">{t(lang, 'register')}</button>
          </p>
        </div>
        <div className="mt-4 p-4 bg-[#fff5f8] rounded-xl border border-[#f0d6e8] text-left text-xs text-[#6b6680] flex flex-col gap-1.5">
          <p className="font-700 text-[#1a1127]">💡 Demo Accounts (Password: Tanvi@123):</p>
          <p>• <span className="font-700 text-[#d63384]">Admin:</span> 9000000001 (Opens Admin Dashboard)</p>
          <p>• <span className="font-700 text-[#d63384]">Manager:</span> 9000000002 (Opens Manager Dashboard)</p>
          <p>• <span className="font-700 text-[#d63384]">Customer / Visitor:</span> Register above to browse & send WhatsApp inquiries</p>
        </div>
      </Card>
    </div>
  );
}

export function RegisterPage({ lang, setPage }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '', business: '', city: '', type: 'Distributor' });
  const [loading, setLoading] = useState(false);
  const [state, setState] = useState('form');

  const set = (k) => (v) => setForm(f => ({ ...f, [k]: v }));

  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api('/auth/register', { method: 'POST', body: JSON.stringify(form) });
      setState('pending');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (state === 'pending') {
    return (
      <div className="page-enter min-h-[70vh] flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md p-8 text-center">
          <div className="text-6xl mb-4">⏳</div>
          <h2 className="text-2xl font-900 text-[#1a1127]">{t(lang, 'pendingApproval')}</h2>
          <p className="text-[#6b6680] mt-2 text-sm">Your account request has been submitted. Our team will review and approve within 24 hours.</p>
          <div className="mt-6 flex flex-col gap-3">
            <div className="p-3 bg-[#fff5f8] rounded-xl border border-[#f0d6e8] text-sm text-[#6b6680]">📱 WhatsApp: {PHONE_DISPLAY}</div>
          </div>
        </Card>
      </div>
    );
  }

  if (state === 'approved') {
    return (
      <div className="page-enter min-h-[70vh] flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md p-8 text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-900 text-[#1a1127]">{t(lang, 'approved')}</h2>
          <p className="text-[#6b6680] mt-2 text-sm">Welcome, {form.name || 'Partner'}! Your account is now active. You can login to start placing inquiries.</p>
          <Button onClick={() => setPage('login')} size="lg" className="mt-6 w-full">{t(lang, 'login')}</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="page-enter max-w-lg mx-auto px-4 py-12">
      <Card className="p-8">
        <h1 className="text-2xl font-900 text-[#1a1127] mb-2">{t(lang, 'register')}</h1>
        <p className="text-sm text-[#6b6680] mb-6">Register as a distributor or retailer for Maitrichi Kulfi</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label={t(lang, 'name')} value={form.name} onChange={set('name')} placeholder="Rajesh Pawar" required />
            <Input label={t(lang, 'phone')} value={form.phone} onChange={set('phone')} placeholder="9876543210" type="tel" required />
          </div>
          <Input label={t(lang, 'email')} value={form.email} onChange={set('email')} placeholder="you@example.com" type="email" />
          <Input label={t(lang, 'password')} value={form.password} onChange={set('password')} placeholder="Min. 8 characters" type="password" required />
          <Input label={t(lang, 'businessName')} value={form.business} onChange={set('business')} placeholder="Your shop or company name" required />
          <Input label={t(lang, 'city')} value={form.city} onChange={set('city')} placeholder="Pune" required />
          <Select label={t(lang, 'iAm')} value={form.type} onChange={set('type')} options={[
            { value: 'Distributor', label: t(lang, 'distributor') },
            { value: 'Retailer', label: t(lang, 'retailer') },
          ]} />
          {error && <p className="text-sm text-red-600 font-600">{error}</p>}
          <Button type="submit" size="lg" className="w-full mt-2" disabled={loading}>
            {loading ? '⏳ Submitting…' : t(lang, 'register')}
          </Button>
        </form>
        <p className="text-center text-sm text-[#6b6680] mt-4">
          Already registered?{' '}
          <button onClick={() => setPage('login')} className="text-[#d63384] font-700 cursor-pointer hover:underline">{t(lang, 'login')}</button>
        </p>
      </Card>
    </div>
  );
}
