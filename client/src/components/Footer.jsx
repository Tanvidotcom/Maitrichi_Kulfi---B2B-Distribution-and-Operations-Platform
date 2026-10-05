import React from 'react';
import { t } from '../lib/i18n';
import { WHATSAPP_NUMBER, PHONE_DISPLAY, BUSINESS } from '../config';

const Icon = ({ d, className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d={d} /></svg>
);

const ICONS = {
  instagram: 'M7.8 2h8.4A5.8 5.8 0 0122 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8A5.8 5.8 0 012 16.2V7.8A5.8 5.8 0 017.8 2zm-.2 2A3.6 3.6 0 004 7.6v8.8A3.6 3.6 0 007.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6A3.6 3.6 0 0016.4 4H7.6zm9.65 1.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z',
  facebook: 'M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.8S15.6 3.5 14.3 3.5c-2.7 0-4.4 1.6-4.4 4.5v2.5H7v3.3h2.9V22h3.6z',
  whatsapp: 'M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.1 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.8 11.9 11.9 0 004.6 4c1.7.7 2.4.8 3.2.7a2.7 2.7 0 001.8-1.3 2.2 2.2 0 00.2-1.3c-.1-.1-.2-.2-.5-.3z',
  pin: 'M12 2a7 7 0 00-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z',
  phone: 'M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z',
  mail: 'M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm8 7.2L4 6.5V8l8 4.7L20 8V6.5l-8 4.7z',
};

export default function Footer({ lang, setPage }) {
  const links = ['home', 'products', 'franchise', 'contact'];
  const socialClass = 'w-10 h-10 rounded-xl bg-white/10 hover:bg-[#d63384] flex items-center justify-center transition-colors';

  // Map: use the official embed link if given; otherwise build one from the address.
  const mapSrc =
    BUSINESS.mapEmbedUrl ||
    (BUSINESS.address ? `https://www.google.com/maps?q=${encodeURIComponent(BUSINESS.address)}&output=embed` : '');
  const showLocation = BUSINESS.address || mapSrc;

  return (
    <footer className="bg-[#1a1127] text-white mt-12">
      {/* Top: brand, links, contact */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#d63384] to-[#f472b6] flex items-center justify-center text-white font-900 text-lg">मै</div>
            <div>
              <p className="font-900 leading-tight">Maitrichi Kulfi</p>
              <p className="text-xs text-[#f9a8d4]">माईत्रीची कुल्फी</p>
            </div>
          </div>
          <p className="text-sm text-white/60 leading-relaxed">{t(lang, 'footerAbout')}</p>
          <div className="flex gap-3 mt-5">
            {BUSINESS.instagram && (
              <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className={socialClass}><Icon d={ICONS.instagram} /></a>
            )}
            {BUSINESS.facebook && (
              <a href={BUSINESS.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className={socialClass}><Icon d={ICONS.facebook} /></a>
            )}
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-green-500 flex items-center justify-center transition-colors"><Icon d={ICONS.whatsapp} /></a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <p className="font-700 mb-4 text-[#f9a8d4]">{t(lang, 'quickLinks')}</p>
          <ul className="space-y-2.5">
            {links.map(k => (
              <li key={k}>
                <button onClick={() => setPage(k)} className="text-sm text-white/70 hover:text-white cursor-pointer">{t(lang, k)}</button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="font-700 mb-4 text-[#f9a8d4]">{t(lang, 'contactUs')}</p>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-3 items-center"><Icon d={ICONS.phone} className="w-5 h-5 shrink-0 text-[#f9a8d4]" />
              <a href={`tel:+${WHATSAPP_NUMBER}`} className="hover:text-white">{PHONE_DISPLAY}</a>
            </li>
            {BUSINESS.email && (
              <li className="flex gap-3 items-center"><Icon d={ICONS.mail} className="w-5 h-5 shrink-0 text-[#f9a8d4]" />
                <a href={`mailto:${BUSINESS.email}`} className="hover:text-white break-all">{BUSINESS.email}</a>
              </li>
            )}
            {BUSINESS.hours && <li className="text-white/50 pl-8">{BUSINESS.hours}</li>}
          </ul>
        </div>
      </div>

      {/* Location: address on the left, map on the right */}
      {showLocation && (
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid gap-8 md:grid-cols-2 items-center">
            <div>
              <p className="text-lg font-800 mb-4">{t(lang, 'ourLocation')} :</p>
              {BUSINESS.address && <p className="text-base text-white/80 leading-relaxed">{BUSINESS.address}</p>}
              {BUSINESS.mapUrl && (
                <a href={BUSINESS.mapUrl} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-xl bg-[#d63384] hover:bg-[#be185d] text-sm font-700 transition-colors">
                  <Icon d={ICONS.pin} className="w-4 h-4" /> {t(lang, 'getDirections')}
                </a>
              )}
            </div>
            {mapSrc && (
              <div className="rounded-xl overflow-hidden border border-white/10 shadow-lg">
                <iframe title="Maitrichi Kulfi location" src={mapSrc}
                  className="w-full h-56 sm:h-64 block" loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/40 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Maitrichi Kulfi. {t(lang, 'rightsReserved')}{BUSINESS.ownerName && ` · ${t(lang, 'proprietor')}: ${BUSINESS.ownerName}`}</p>
          {(BUSINESS.fssai || BUSINESS.gst) && (
            <p>
              {BUSINESS.fssai && `FSSAI Lic. No. ${BUSINESS.fssai}`}
              {BUSINESS.fssai && BUSINESS.gst && ' | '}
              {BUSINESS.gst && `GST: ${BUSINESS.gst}`}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}