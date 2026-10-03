import React, { useState } from 'react';
import { t } from '../../lib/i18n';
import { useProducts } from '../../lib/useProducts';
import { Card, Badge, Button } from '../../components/ui';

export default function ProductDetail({ lang, productId, setPage, addToCart }) {
  const { products, loading } = useProducts();
  const product = products.find(p => p.id === productId);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  if (!product) return <div className="page-enter p-16 text-center text-[#6b6680]">{loading ? 'Loading…' : 'Product not found'}</div>;
  const related = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 3);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="page-enter max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <button onClick={() => setPage('products')} className="flex items-center gap-2 text-sm font-700 text-[#d63384] hover:text-[#be185d] mb-6 cursor-pointer">
        ← {t(lang, 'back')}
      </button>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Image */}
        <div>
          <div className="rounded-3xl overflow-hidden bg-[#fff5f8] border border-[#f0d6e8]">
            <img src={product.img} alt={product.name} className="w-full h-96 object-cover" />
          </div>
          <div className="flex gap-3 mt-4">
            {products.slice(0, 3).map(p => (
              <button key={p.id} onClick={() => setPage(`product-detail-${p.id}`)}
                className={`flex-1 rounded-xl overflow-hidden border-2 transition-colors cursor-pointer ${p.id === product.id ? 'border-[#d63384]' : 'border-[#f0d6e8] hover:border-[#f9a8d4]'}`}>
                <img src={p.img} alt={p.name} className="w-full h-16 object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge color="pink">{product.category}</Badge>
            {product.badge && <Badge color={product.badge === 'bestseller' ? 'pink' : 'green'}>{product.badge}</Badge>}
          </div>
          <h1 className="mt-3 text-3xl font-900 text-[#1a1127]">{product.name}</h1>
          <p className="text-base text-[#6b6680] font-600">{product.nameMr}</p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <Card className="p-3 text-center">
              <p className="text-xs text-[#6b6680] font-600">{t(lang, 'weight')}</p>
              <p className="text-lg font-800 text-[#1a1127]">{product.weight}</p>
            </Card>
            <Card className="p-3 text-center">
              <p className="text-xs text-[#6b6680] font-600">{t(lang, 'flavour')}</p>
              <p className="text-lg font-800 text-[#1a1127]">{product.flavour}</p>
            </Card>
          </div>

          <div className="mt-5 p-4 bg-[#fff5f8] rounded-2xl border border-[#f0d6e8]">
            <p className="text-sm font-600 text-[#6b6680]">{product.description}</p>
            <p className="text-sm font-600 text-[#6b6680] mt-2 font-devanagari">{product.descriptionMr}</p>
          </div>

          <div className="mt-6 flex items-end justify-between">
            <div>
              <p className="text-xs text-[#6b6680] font-600">{t(lang, 'price')} / piece</p>
              <p className="text-4xl font-900 text-[#d63384]">₹{product.price}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-[#6b6680] font-600">Subtotal</p>
              <p className="text-xl font-800 text-[#1a1127]">₹{product.price * qty}</p>
            </div>
          </div>

          {/* Qty stepper */}
          <div className="mt-4 flex items-center gap-4">
            <p className="text-sm font-700 text-[#1a1127]">{t(lang, 'quantity')}:</p>
            <div className="flex items-center gap-3 bg-[#fff5f8] rounded-xl border border-[#f0d6e8] px-3 py-1">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-7 h-7 flex items-center justify-center text-[#d63384] font-900 text-lg cursor-pointer hover:bg-[#fce7f3] rounded-lg">−</button>
              <span className="text-base font-800 text-[#1a1127] min-w-[2ch] text-center">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="w-7 h-7 flex items-center justify-center text-[#d63384] font-900 text-lg cursor-pointer hover:bg-[#fce7f3] rounded-lg">+</button>
            </div>
          </div>

          <Button onClick={handleAdd} size="lg" className={`mt-6 w-full ${added ? 'bg-green-500 hover:bg-green-600' : ''}`}>
            {added ? '✓ Added to Inquiry Cart!' : t(lang, 'addToCart')}
          </Button>
          <p className="text-xs text-[#6b6680] mt-3 text-center">No payment required — this adds to your inquiry list</p>

          {/* Info pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {['Fresh daily', 'FSSAI approved', 'No preservatives', 'Maharashtra made'].map(tag => (
              <span key={tag} className="px-3 py-1 bg-[#fce7f3] text-[#d63384] rounded-full text-xs font-700">✓ {tag}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-14">
          <h2 className="text-xl font-800 text-[#1a1127] mb-5">More in {product.category}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {related.map(p => (
              <Card key={p.id} className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow" onClick={() => setPage(`product-detail-${p.id}`)}>
                <img src={p.img} alt={p.name} className="w-full h-36 object-cover" />
                <div className="p-3">
                  <p className="font-700 text-[#1a1127] text-sm">{p.name}</p>
                  <p className="text-xs text-[#6b6680]">{p.nameMr}</p>
                  <p className="font-900 text-[#d63384] mt-1">₹{p.price}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
