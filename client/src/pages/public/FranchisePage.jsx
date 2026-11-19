import React, { useState } from 'react';
import { t } from '../../lib/i18n';
import { WHATSAPP_NUMBER, PHONE_DISPLAY } from '../../config';
import { Card, Button, Input, Textarea } from '../../components/ui';

export default function FranchisePage({ lang }) {
  const [form, setForm] = useState({ name: '', phone: '', city: '', message: '' });
  const [state, setState] = useState('form');
  const [error, setError] = useState('');
  const set = (k) => (v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  setState('loading');
  try {
    const res = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, type: 'Franchise' }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Could not send. Please try again.');
    setState('success');
  } catch (err) {
    setError(err.message);
    setState('form');
  }
};
  const benefits = [
    { icon: '🏭', title: 'Factory Supply', desc: 'Direct supply from our Baramati production unit. Always fresh, always on time.' },
    { icon: '📦', title: 'Cold Chain Logistics', desc: 'We manage dispatch and cold-chain delivery to your location.' },
    { icon: '💰', title: 'Attractive Margins', desc: 'Competitive wholesale pricing with volume-based bonuses for top performers.' },
    { icon: '📊', title: 'Digital Tools', desc: 'Stock tracking dashboard, daily closing, and auto-reorder suggestions. (Phase 2)' },
    { icon: '🎓', title: 'Training Support', desc: 'Onboarding, product knowledge, and sales strategy support from our team.' },
    { icon: '📣', title: 'Co-marketing', desc: 'Shared social media promotions and local advertising support.' },
  ];

  return (
    <div className="page-enter">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#1a1127] to-[#4a1942] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-4xl">🍦</span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-900">{t(lang, 'franchiseTitle')}</h1>
          <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
            Partner with Maharashtra's fastest-growing kulfi brand. Distribute and grow with Maitrichi Kulfi.
          </p>
          <p className="mt-2 text-base text-[#f9a8d4] font-700">फ्रँचायझी संधी — महाराष्ट्रभर</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {/* How it works */}
        <div className="mb-14">
          <h2 className="text-2xl font-900 text-[#1a1127] mb-8 text-center">How the Partnership Works</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map(b => (
              <Card key={b.title} className="p-6 hover:shadow-md transition-shadow">
                <span className="text-3xl">{b.icon}</span>
                <h3 className="text-base font-800 text-[#1a1127] mt-3">{b.title}</h3>
                <p className="text-sm text-[#6b6680] mt-2">{b.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Investment overview */}
        <Card className="p-8 mb-14 bg-gradient-to-r from-[#fff5f8] to-white">
          <h2 className="text-xl font-800 text-[#1a1127] mb-6">Investment Overview</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-white rounded-2xl border border-[#f0d6e8]">
              <p className="text-3xl font-900 text-[#d63384]">₹50K+</p>
              <p className="text-sm font-700 text-[#1a1127] mt-1">Initial Stock Deposit</p>
              <p className="text-xs text-[#6b6680]">Refundable security deposit</p>
            </div>
            <div className="text-center p-4 bg-white rounded-2xl border border-[#f0d6e8]">
              <p className="text-3xl font-900 text-[#d63384]">0%</p>
              <p className="text-sm font-700 text-[#1a1127] mt-1">Franchise Fee</p>
              <p className="text-xs text-[#6b6680]">No upfront franchise fee</p>
            </div>
            <div className="text-center p-4 bg-white rounded-2xl border border-[#f0d6e8]">
              <p className="text-3xl font-900 text-[#d63384]">15–25%</p>
              <p className="text-sm font-700 text-[#1a1127] mt-1">Margin Range</p>
              <p className="text-xs text-[#6b6680]">Based on volume and product</p>
            </div>
          </div>
        </Card>

        {/* Inquiry form */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl font-900 text-[#1a1127] mb-3">Send a Franchise Inquiry</h2>
            <p className="text-[#6b6680] mb-6">Fill in the form and our team will reach out within 48 hours.</p>
            {state === 'success' ? (
              <Card className="p-8 text-center">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-xl font-800 text-[#1a1127]">Inquiry Received!</h3>
                <p className="text-[#6b6680] mt-2 text-sm">Thank you, {form.name}! Our franchise team will call you on {form.phone} within 48 hours.</p>
                <Button onClick={() => { setForm({ name: '', phone: '', city: '', message: '' }); setState('form'); }} variant="outline" className="mt-4">Send Another</Button>
              </Card>
            ) : (
              <Card className="p-6">
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <Input label={t(lang, 'name')} value={form.name} onChange={set('name')} placeholder="Your full name" required />
                  <Input label={t(lang, 'phone')} value={form.phone} onChange={set('phone')} placeholder="9876543210" type="tel" required />
                  <Input label={t(lang, 'city')} value={form.city} onChange={set('city')} placeholder="Which city / district?" required />
                  <Textarea label={t(lang, 'message')} value={form.message} onChange={set('message')} placeholder="Tell us about your current business, storage capacity, target area…" rows={4} />
                  {error && <p className="text-sm font-700 text-red-600">{error}</p>}
                  <Button type="submit" size="lg" className="w-full" disabled={state === 'loading'}>
                    {state === 'loading' ? '⏳ Sending…' : t(lang, 'sendInquiry')}
                  </Button>
                </form>
              </Card>
            )}
          </div>

          <div className="space-y-4">
            <Card className="p-5">
              <p className="font-800 text-[#1a1127] mb-3">Existing coverage</p>
              <div className="flex flex-wrap gap-2">
                {['Pune', 'Nashik', 'Satara', 'Solapur', 'Kolhapur', 'Ahmednagar', 'Sangli'].map(d => (
                  <span key={d} className="px-3 py-1 bg-[#fce7f3] text-[#d63384] rounded-full text-xs font-700">✓ {d}</span>
                ))}
              </div>
            </Card>
            <Card className="p-5">
              <p className="font-800 text-[#1a1127] mb-3">Open territories</p>
              <div className="flex flex-wrap gap-2">
                {['Latur', 'Osmanabad', 'Beed', 'Aurangabad', 'Jalgaon', 'Raigad', 'Thane'].map(d => (
                  <span key={d} className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-700">📍 {d}</span>
                ))}
              </div>
            </Card>
            <Card className="p-5 bg-[#fff5f8]">
              <p className="text-sm font-700 text-[#1a1127]">📞 Direct contact</p>
              <p className="text-lg font-800 text-[#d63384] mt-1">{PHONE_DISPLAY}</p>
              <p className="text-xs text-[#6b6680]">Mon–Sat, 9 AM to 6 PM</p>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"
                className="mt-3 flex items-center gap-2 bg-green-500 text-white py-2 px-4 rounded-xl text-sm font-700 hover:bg-green-600 transition-colors cursor-pointer w-fit">
                📱 WhatsApp Us
              </a>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
