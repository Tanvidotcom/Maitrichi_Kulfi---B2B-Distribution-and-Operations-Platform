import React, { useState } from 'react';
import { t } from '../../lib/i18n';
import { WHATSAPP_NUMBER } from '../../config';
import { api } from '../../lib/api';

import { Card, Button, EmptyState } from '../../components/ui';

export default function Cart({ lang, cart, setCart, setPage, isLoggedIn }) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const updateQty = (id, delta) => {
    setCart(cart.map(c => c.product.id === id ? { ...c, qty: Math.max(1, c.qty + delta) } : c));
  };
  const remove = (id) => setCart(cart.filter(c => c.product.id !== id));
  const total = cart.reduce((s, c) => s + c.product.price * c.qty, 0);

  const waMessage = () => {
    const lines = cart.map(c => `• ${c.product.name} x${c.qty} = ₹${c.product.price * c.qty}`).join('\n');
    return encodeURIComponent(`Hello Maitrichi Kulfi! 🍦\n\nI would like to place an inquiry for:\n${lines}\n\nTotal: ₹${total}\n\nKindly share availability and delivery details. Thank you!`);
  };

  const handleSend = async () => {
    if (!isLoggedIn) { setPage('login'); return; }
    setSending(true);
    setError('');
    try {
      await api('/inquiries', {
        method: 'POST',
        body: JSON.stringify({
          items: cart.map(c => ({ productId: c.product.id, qty: c.qty })),
        }),
      });
      setShowConfirm(true);   // saved -> now show the WhatsApp step
    } catch (e) {
      setError(e.message);
    } finally {
      setSending(false);
    }
  };

  if (showConfirm) {
    return (
      <div className="page-enter max-w-lg mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-4xl mx-auto mb-6">✅</div>
        <h2 className="text-2xl font-900 text-[#1a1127]">{t(lang, 'inquiryReady')}</h2>
        <p className="text-[#6b6680] mt-2">{t(lang, 'inquiryReadySub')}</p>
        <Card className="mt-6 p-4 text-left bg-[#f0fdf4] border-green-200">
          {cart.map(c => (
            <div key={c.product.id} className="flex justify-between text-sm py-1 border-b border-green-100 last:border-0">
              <span className="font-600 text-[#1a1127]">{c.product.name} × {c.qty}</span>
              <span className="font-700 text-[#1a1127]">₹{c.product.price * c.qty}</span>
            </div>
          ))}
          <div className="flex justify-between text-base font-800 text-[#1a1127] mt-3 pt-2 border-t-2 border-green-300">
            <span>{t(lang, 'total')}</span><span>₹{total}</span>
          </div>
        </Card>
        <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage()}`} target="_blank" rel="noreferrer"
          className="mt-6 w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-800 py-4 rounded-2xl text-base shadow-lg transition-colors cursor-pointer">
          📱 Open WhatsApp & Send
        </a>
        <button onClick={() => { setShowConfirm(false); setCart([]); setPage('products'); }}
          className="mt-4 text-sm text-[#6b6680] hover:text-[#d63384] cursor-pointer font-600">
          Done — Continue browsing
        </button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="page-enter max-w-lg mx-auto px-4 py-8">
        <h1 className="text-2xl font-900 text-[#1a1127] mb-6">{t(lang, 'cart')}</h1>
        <EmptyState icon="🛒" title={t(lang, 'inquiryEmpty')} subtitle={t(lang, 'addProductsStart')}
          action={<Button onClick={() => setPage('products')}>{t(lang, 'noCart')}</Button>} />
      </div>
    );
  }

  return (
    <div className="page-enter max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-900 text-[#1a1127] mb-6">{t(lang, 'cart')}</h1>

      <div className="flex flex-col gap-3 mb-6">
        {cart.map(c => (
          <Card key={c.product.id} className="p-4 flex gap-4 items-center">
            <img src={c.product.img} alt={c.product.name} className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#fff5f8]" />
            <div className="flex-1 min-w-0">
              <p className="font-700 text-[#1a1127] truncate">{c.product.name}</p>
              <p className="text-xs text-[#6b6680]">{c.product.nameMr} · {c.product.weight}</p>
              <p className="text-sm font-700 text-[#d63384] mt-1">₹{c.product.price} each</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-2 bg-[#fff5f8] rounded-xl border border-[#f0d6e8] px-2 py-1">
                <button onClick={() => updateQty(c.product.id, -1)} className="w-6 h-6 flex items-center justify-center text-[#d63384] font-900 cursor-pointer">−</button>
                <span className="text-sm font-800 min-w-[1.5ch] text-center">{c.qty}</span>
                <button onClick={() => updateQty(c.product.id, 1)} className="w-6 h-6 flex items-center justify-center text-[#d63384] font-900 cursor-pointer">+</button>
              </div>
              <p className="text-sm font-800 text-[#1a1127]">₹{c.product.price * c.qty}</p>
              <button onClick={() => remove(c.product.id)} className="text-xs text-red-400 hover:text-red-600 cursor-pointer font-600">{t(lang, 'remove')}</button>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-700 text-[#1a1127]">{t(lang, 'total')}</span>
          <span className="text-2xl font-900 text-[#d63384]">₹{total}</span>
        </div>
        <p className="text-xs text-[#6b6680] mb-4 text-center">{t(lang, 'inquiryOnly')}</p>
        <Button onClick={handleSend} size="lg" className="w-full" disabled={sending}>
          {sending ? '⏳ Saving…' : isLoggedIn ? `📱 ${t(lang, 'sendOnWhatsApp')}` : `🔐 ${t(lang, 'loginToProceed')}`}
        </Button>
        {error && <p className="text-sm text-red-500 text-center mt-2">{error}</p>}
        {!isLoggedIn && <p className="text-xs text-[#6b6680] text-center mt-2">{t(lang, 'loginFirst')}</p>}
      </Card>
    </div>
  );
}