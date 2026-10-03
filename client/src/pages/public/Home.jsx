import React from 'react';
import { t } from '../../lib/i18n';
import { WHATSAPP_NUMBER, BUSINESS } from '../../config';
import { categories } from '../../data/mock';
import { useReviews } from '../../lib/useReviews';
import { useProducts } from '../../lib/useProducts';
import { Card, Badge, Button, StarRating } from '../../components/ui';

const categoryIcons = {
  'Ice cream': '🍨', 'Cup': '🍧', 'Cone': '🍦', 'Choco bar': '🍫', 'Family pack': '🎁', 'Kulfi': '🥕',
};

const categoryImages = {
  'Ice cream': 'https://images.unsplash.com/photo-1567206563114-c179706f7d57?w=400&h=250&fit=crop&auto=format',
  'Cup': 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=250&fit=crop&auto=format',
  'Cone': 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&h=250&fit=crop&auto=format',
  'Choco bar': 'https://images.unsplash.com/photo-1548365328-8c6db3220e4c?w=400&h=250&fit=crop&auto=format',
  'Family pack': 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=250&fit=crop&auto=format',
  'Kulfi': 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=400&h=250&fit=crop&auto=format',
};

export default function Home({ lang, setPage, addToCart }) {
  const { products } = useProducts();
  const bestseller = products[0];
  const { reviews } = useReviews();
  const initials = (n) => n.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  if (!bestseller) return <div className="page-enter p-16 text-center text-[#6b6680]">Loading…</div>;

  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fff5f8] via-[#fce7f3] to-[#fff5f8] min-h-[520px] flex items-center">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#f9a8d4]/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-10 w-64 h-64 bg-[#fbcfe8]/40 rounded-full blur-2xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <Badge color="pink">🎉 Baramati, Maharashtra</Badge>
            <h1 className="mt-4 text-5xl sm:text-6xl font-900 text-[#1a1127] leading-[1.05]">
              {t(lang, 'tagline')}
            </h1>
            <p className="mt-3 text-lg text-[#6b6680] font-500 max-w-md">{t(lang, 'heroSub')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => setPage('products')} size="lg">{t(lang, 'shopNow')} →</Button>
              <Button onClick={() => setPage('franchise')} variant="outline" size="lg">{t(lang, 'franchise')}</Button>
            </div>
            <div className="mt-8 flex items-center gap-6">
              <div className="text-center">
                <p className="text-2xl font-900 text-[#d63384]">{products.length}</p>
                <p className="text-xs text-[#6b6680] font-600">{t(lang, 'products')}</p>
              </div>
              <div className="w-px h-10 bg-[#f0d6e8]" />
              <div className="text-center">
                <p className="text-2xl font-900 text-[#d63384]">14</p>
                <p className="text-xs text-[#6b6680] font-600">{t(lang, 'districts')}</p>
              </div>
              <div className="w-px h-10 bg-[#f0d6e8]" />
              <div className="text-center">
                <p className="text-2xl font-900 text-[#d63384]">2021</p>
                <p className="text-xs text-[#6b6680] font-600">{t(lang, 'est')}</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative w-full max-w-sm mx-auto">
              <img src="https://images.unsplash.com/photo-1567206563114-c179706f7d57?w=600&h=700&fit=crop&auto=format"
                alt="Kulfi hero" className="w-full h-80 object-cover rounded-3xl shadow-2xl" />
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg p-3 flex items-center gap-3 border border-[#f0d6e8]">
                <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#fce7f3]">
                  <img src="https://images.unsplash.com/photo-1567206563114-c179706f7d57?w=80&h=80&fit=crop&auto=format" alt="" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-xs font-800 text-[#1a1127]">Kashmiri Honey Kulfi</p>
                  <p className="text-sm font-900 text-[#d63384]">₹40</p>
                </div>
                <Badge color="pink">Best Seller</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strip */}
      <div className="bg-gradient-to-r from-[#d63384] to-[#f472b6] text-white py-3 overflow-hidden">
        <div className="flex gap-16 animate-none">
          <p className="text-sm font-700 text-center w-full tracking-wide">
            ✨ {t(lang, 'since2021')} &nbsp;&nbsp;•&nbsp;&nbsp; 🧊 Fresh Daily Production &nbsp;&nbsp;•&nbsp;&nbsp; 🚛 Pan-Maharashtra Delivery &nbsp;&nbsp;•&nbsp;&nbsp; ✨ {t(lang, 'since2021')}
          </p>
        </div>
      </div>

      {/* Bestseller highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-900 text-[#1a1127]">⭐ {t(lang, 'bestseller')}</h2>
          <Button onClick={() => setPage('products')} variant="ghost" size="sm">{t(lang, 'viewAll')} →</Button>
        </div>
        <Card className="overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            <img src={bestseller.img} alt={bestseller.name} className="w-full h-72 object-cover" />
            <div className="p-8 flex flex-col justify-center">
              <Badge color="pink">🏆 Best Seller</Badge>
              <h3 className="mt-3 text-3xl font-900 text-[#1a1127]">{bestseller.name}</h3>
              <p className="text-sm text-[#6b6680] font-600">{bestseller.nameMr}</p>
              <p className="mt-3 text-[#6b6680]">{lang === 'mr' ? bestseller.descriptionMr : bestseller.description}</p>
              <div className="mt-4 flex items-center gap-4">
                <span className="text-3xl font-900 text-[#d63384]">₹{bestseller.price}</span>
                <span className="text-sm text-[#6b6680]">{bestseller.weight} · {t(lang, 'perPiece')}</span>
              </div>
              <div className="mt-6 flex gap-3">
                <Button onClick={() => { addToCart(bestseller); }} size="lg">{t(lang, 'addToCart')}</Button>
                <Button onClick={() => setPage('product-detail-1')} variant="outline" size="lg">{t(lang, 'viewDetails')}</Button>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-2xl font-900 text-[#1a1127] mb-6">{t(lang, 'categories')}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(cat => (
            <button key={cat} onClick={() => setPage('products')}
              className="group relative overflow-hidden rounded-2xl bg-white border border-[#f0d6e8] shadow-sm hover:shadow-md hover:border-[#f9a8d4] transition-all cursor-pointer">
              <div className="bg-[#fff5f8]">
                <img src={categoryImages[cat]} alt={cat} className="w-full h-28 object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-3 text-center">
                <p className="text-xl">{categoryIcons[cat]}</p>
                <p className="text-xs font-700 text-[#1a1127] mt-1">{cat}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Reviews (from the database) */}
      {reviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <h2 className="text-2xl font-900 text-[#1a1127] mb-6">💬 {t(lang, 'reviews')}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {reviews.map(r => (
              <Card key={r.id} className="p-5">
                <StarRating rating={r.rating} />
                <p className="mt-3 text-sm text-[#1a1127] leading-relaxed">"{r.text}"</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#fce7f3] flex items-center justify-center text-[#d63384] font-800 text-sm">{initials(r.name)}</div>
                  <div>
                    <p className="text-sm font-700 text-[#1a1127]">{r.name}</p>
                    <p className="text-xs text-[#6b6680]">{r.city}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* FSSAI Badge: shown only when a real FSSAI number is set in config.js */}
      {BUSINESS.fssai && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <Card className="p-6 flex flex-col sm:flex-row items-center gap-6 bg-gradient-to-r from-[#fff5f8] to-white">
            <div className="w-20 h-20 rounded-2xl border-4 border-[#f9a8d4] flex items-center justify-center shrink-0 bg-white">
              <div className="text-center">
                <p className="text-xs font-900 text-[#d63384] uppercase leading-tight">FSSAI</p>
                <p className="text-[20px]">✅</p>
                <p className="text-xs font-700 text-[#6b6680]">Licensed</p>
              </div>
            </div>
            <div>
              <p className="text-lg font-800 text-[#1a1127]">{t(lang, 'fssai')}</p>
              <p className="text-sm text-[#6b6680] mt-1">License No: <strong className="text-[#1a1127]">{BUSINESS.fssai}</strong></p>
              <p className="text-xs text-[#6b6680] mt-1">All our products meet FSSAI standards for safety and hygiene. Manufactured in Baramati, Maharashtra.</p>
            </div>
          </Card>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-[#1a1127] text-white mt-8 py-12 px-4">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#d63384] to-[#f472b6] flex items-center justify-center text-white font-900 text-lg">मै</div>
              <div>
                <p className="font-900">Maitrichi Kulfi</p>
                <p className="text-xs text-[#f9a8d4]">माईत्रीची कुल्फी</p>
              </div>
            </div>
            <p className="text-sm text-white/60">Handcrafted kulfis and ice creams since 2021. Delivering joy across Maharashtra.</p>
          </div>
          <div>
            <p className="font-700 mb-3 text-[#f9a8d4]">{t(lang, 'quickLinks')}</p>
            {['home','products','franchise','contact'].map(k => (
              <button key={k} onClick={() => setPage(k)} className="block text-sm text-white/70 hover:text-white mb-2 cursor-pointer capitalize">{t(lang, k)}</button>
            ))}
          </div>
          <div>
            <p className="font-700 mb-3 text-[#f9a8d4]">{t(lang, 'connectWithUs')}</p>
            <div className="flex gap-3">
              {BUSINESS.instagram && (
                <a href={BUSINESS.instagram} target="_blank" rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#d63384] flex items-center justify-center transition-colors cursor-pointer">📸</a>
              )}
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-green-500 flex items-center justify-center transition-colors cursor-pointer">📱</a>
              {BUSINESS.facebook && (
                <a href={BUSINESS.facebook} target="_blank" rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-blue-600 flex items-center justify-center transition-colors cursor-pointer">👍</a>
              )}
            </div>
            {BUSINESS.address && <p className="text-xs text-white/50 mt-4">{BUSINESS.address}</p>}
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-white/40">© 2026 Maitrichi Kulfi. All rights reserved.</p>
          {(BUSINESS.fssai || BUSINESS.gst) && (
            <p className="text-xs text-white/40">
              {BUSINESS.fssai && `FSSAI Lic. ${BUSINESS.fssai}`}
              {BUSINESS.fssai && BUSINESS.gst && ' | '}
              {BUSINESS.gst && `GST: ${BUSINESS.gst}`}
            </p>
          )}
        </div>
      </footer>
    </div>
  );
}
