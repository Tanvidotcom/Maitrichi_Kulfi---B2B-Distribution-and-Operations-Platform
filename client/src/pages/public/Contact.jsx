import React from 'react';
import { t } from '../../lib/i18n';
import { PHONE_DISPLAY } from '../../config';
import { Card } from '../../components/ui';
import { districts } from '../../data/mock';

const outlets = [
  { name: 'Baramati Factory & Outlet', address: 'MIDC Area, Baramati, Pune 413102', phone: '020-12345678', img: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=250&fit=crop&auto=format', type: 'Factory' },
  { name: 'Pune Distribution Hub', address: 'Hadapsar Industrial Estate, Pune 411028', phone: '020-87654321', img: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=400&h=250&fit=crop&auto=format', type: 'Hub' },
  { name: 'Nashik Depot', address: 'Ambad Industrial Area, Nashik 422010', phone: '0253-1234567', img: 'https://images.unsplash.com/photo-1501386761578-eee0b61cde22?w=400&h=250&fit=crop&auto=format', type: 'Depot' },
];

export default function Contact({ lang }) {
  return (
    <div className="page-enter max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-900 text-[#1a1127] mb-2">{t(lang, 'contactTitle')}</h1>
      <p className="text-[#6b6680] mb-10">संपर्क आणि आउटलेट — Reach us across Maharashtra</p>

      {/* Contact cards */}
      <div className="grid sm:grid-cols-3 gap-4 mb-12">
        {[
          { icon: '📞', label: 'Call Us', value: PHONE_DISPLAY, sub: 'Mon–Sat, 9 AM–6 PM' },
          { icon: '📧', label: 'Email', value: 'info@maitrichi.com', sub: 'We reply within 24 hours' },
          { icon: '📱', label: 'WhatsApp', value: PHONE_DISPLAY, sub: 'Quick inquiry response' },
        ].map(c => (
          <Card key={c.label} className="p-5 text-center hover:shadow-md transition-shadow">
            <span className="text-3xl">{c.icon}</span>
            <p className="text-xs font-700 text-[#6b6680] uppercase tracking-widest mt-3">{c.label}</p>
            <p className="text-base font-800 text-[#d63384] mt-1">{c.value}</p>
            <p className="text-xs text-[#6b6680] mt-1">{c.sub}</p>
          </Card>
        ))}
      </div>

      {/* Outlets */}
      <h2 className="text-xl font-800 text-[#1a1127] mb-5">Our Outlets & Hubs</h2>
      <div className="grid sm:grid-cols-3 gap-6 mb-12">
        {outlets.map(o => (
          <Card key={o.name} className="overflow-hidden hover:shadow-md transition-shadow">
            <div className="bg-[#fff5f8]">
              <img src={o.img} alt={o.name} className="w-full h-44 object-cover" />
            </div>
            <div className="p-4">
              <span className="text-xs font-700 px-2 py-0.5 bg-[#fce7f3] text-[#d63384] rounded-full">{o.type}</span>
              <p className="font-800 text-[#1a1127] mt-2">{o.name}</p>
              <p className="text-xs text-[#6b6680] mt-1">📍 {o.address}</p>
              <p className="text-xs text-[#6b6680] mt-1">📞 {o.phone}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Districts */}
      <div className="mb-12">
        <h2 className="text-xl font-800 text-[#1a1127] mb-2">{t(lang, 'districtsServed')}</h2>
        <p className="text-sm text-[#6b6680] mb-5">जिल्हे — Active distribution across {districts.length} districts</p>
        <div className="flex flex-wrap gap-3">
          {districts.map(d => (
            <span key={d} className="px-4 py-2 bg-white border border-[#f0d6e8] rounded-full text-sm font-700 text-[#1a1127] shadow-sm">
              📍 {d}
            </span>
          ))}
        </div>
      </div>

      {/* Map placeholder */}
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-br from-[#fce7f3] to-[#fff5f8] h-64 flex items-center justify-center">
          <div className="text-center">
            <span className="text-5xl">🗺️</span>
            <p className="text-base font-700 text-[#1a1127] mt-3">Maharashtra Distribution Map</p>
            <p className="text-sm text-[#6b6680]">Interactive map — Google Maps integration (production)</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
