import React from 'react';
import { t } from '../../lib/i18n';
import { PHONE_DISPLAY, BUSINESS } from '../../config';
import { Card } from '../../components/ui';
import { districts } from '../../data/mock';

// Add real outlets here when the client confirms them. Example:
// { name: 'Baramati Factory', address: 'Full address', phone: '+91 ...', img: 'https://...', type: 'Factory' }
// While this list is empty, the "Our Outlets & Hubs" section is hidden.
const outlets = [];

export default function Contact({ lang }) {
  const contactCards = [
    { icon: '📞', label: 'Call Us', value: PHONE_DISPLAY, sub: BUSINESS.hours },
    { icon: '📧', label: 'Email', value: BUSINESS.email, sub: 'We reply within 24 hours' },
    { icon: '📱', label: 'WhatsApp', value: PHONE_DISPLAY, sub: 'Quick inquiry response' },
  ].filter(c => c.value); // hide any card whose value is empty

  return (
    <div className="page-enter max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-900 text-[#1a1127] mb-2">{t(lang, 'contactTitle')}</h1>
      <p className="text-[#6b6680] mb-10">{lang === 'mr' ? 'संपूर्ण महाराष्ट्रात आमच्याशी संपर्क साधा' : 'Reach us across Maharashtra'}</p>

      {/* Contact cards */}
      <div className="grid sm:grid-cols-3 gap-4 mb-12">
        {contactCards.map(c => (
          <Card key={c.label} className="p-5 text-center hover:shadow-md transition-shadow">
            <span className="text-3xl">{c.icon}</span>
            <p className="text-xs font-700 text-[#6b6680] uppercase tracking-widest mt-3">{c.label}</p>
            <p className="text-base font-800 text-[#d63384] mt-1">{c.value}</p>
            {c.sub && <p className="text-xs text-[#6b6680] mt-1">{c.sub}</p>}
          </Card>
        ))}
      </div>

      {/* Address (only if set) */}
      {BUSINESS.address && (
        <p className="text-sm text-[#6b6680] mb-12">📍 {BUSINESS.address}</p>
      )}

      {/* Outlets (only if there are real ones) */}
      {outlets.length > 0 && (
        <>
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
        </>
      )}

      {/* Districts */}
      <div className="mb-12">
        <h2 className="text-xl font-800 text-[#1a1127] mb-2">{t(lang, 'districtsServed')}</h2>
        <p className="text-sm text-[#6b6680] mb-5"> {lang === 'mr' ? `${districts.length} जिल्ह्यांमध्ये सक्रिय वितरण` : `Active distribution across ${districts.length} districts`}</p>
        <div className="flex flex-wrap gap-3">
          {districts.map(d => (
            <span key={d} className="px-4 py-2 bg-white border border-[#f0d6e8] rounded-full text-sm font-700 text-[#1a1127] shadow-sm">
              📍 {d}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
