import React, { useState } from 'react';
import { t } from '../../lib/i18n';
import { useProducts } from '../../lib/useProducts';
import { Card, Badge, } from '../../components/ui';

export default function Products({ lang, setPage, addToCart }) {
  const { products, loading } = useProducts();
  const categories = [...new Set(products.map((p) => p.category))];
  const flavours = [...new Set(products.map((p) => p.flavour))];
  const [search, setSearch] = useState('');
  const [selCat, setSelCat] = useState(null);
  const [selFlavour, setSelFlavour] = useState(null);
  const [added, setAdded] = useState(null);

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.nameMr.includes(search);
    const matchCat = !selCat || p.category === selCat;
    const matchFlavour = !selFlavour || p.flavour === selFlavour;
    return matchSearch && matchCat && matchFlavour;
  });

  const handleAdd = (p) => {
    addToCart(p);
    setAdded(p.id);
    setTimeout(() => setAdded(null), 1500);
  };

  const badgeColor = { bestseller: 'pink', new: 'green', popular: 'amber' };

  return (
    <div className="page-enter max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-3xl font-900 text-[#1a1127] mb-2">{t(lang, 'products')}</h1>
      <p className="text-[#6b6680] mb-6">{lang === 'mr' ? 'बारामतीतील आमच्या कारखान्यातून ताजे' : 'Fresh from our factory in Baramati'}</p>

      {/* Search */}
      <div className="relative mb-6">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6b6680]">🔍</span>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder={t(lang, 'search')}
          className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-[#f0d6e8] bg-white text-[#1a1127] placeholder-[#c4a8ba] focus:outline-none focus:border-[#d63384] transition-colors font-600" />
      </div>

      {/* Category chips */}
      <div className="mb-4">
        <p className="text-xs font-700 text-[#6b6680] uppercase tracking-widest mb-2">{t(lang, 'category')}</p>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setSelCat(null)} className={`px-4 py-1.5 rounded-full text-sm font-700 transition-colors cursor-pointer ${!selCat ? 'bg-[#d63384] text-white' : 'bg-white border border-[#f0d6e8] text-[#6b6680] hover:border-[#f9a8d4]'}`}>All</button>
          {categories.map(c => (
            <button key={c} onClick={() => setSelCat(c === selCat ? null : c)}
              className={`px-4 py-1.5 rounded-full text-sm font-700 transition-colors cursor-pointer ${selCat === c ? 'bg-[#d63384] text-white' : 'bg-white border border-[#f0d6e8] text-[#6b6680] hover:border-[#f9a8d4]'}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Flavour chips */}
      <div className="mb-8">
        <p className="text-xs font-700 text-[#6b6680] uppercase tracking-widest mb-2">{t(lang, 'flavour')}</p>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setSelFlavour(null)} className={`px-4 py-1.5 rounded-full text-sm font-700 transition-colors cursor-pointer ${!selFlavour ? 'bg-[#1a1127] text-white' : 'bg-white border border-[#f0d6e8] text-[#6b6680] hover:border-[#f9a8d4]'}`}>All Flavours</button>
          {flavours.map(f => (
            <button key={f} onClick={() => setSelFlavour(f === selFlavour ? null : f)}
              className={`px-4 py-1.5 rounded-full text-sm font-700 transition-colors cursor-pointer ${selFlavour === f ? 'bg-[#1a1127] text-white' : 'bg-white border border-[#f0d6e8] text-[#6b6680] hover:border-[#f9a8d4]'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-[#6b6680] mb-4 font-600">{filtered.length} products found</p>

      {/* Grid */}
      {loading ? (
        <div className="text-center py-20 text-[#6b6680]">{t(lang, 'loading')}</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-xl font-700 text-[#1a1127]">{t(lang, 'noProducts')}</p>
          <p className="text-[#6b6680] mt-2">{t(lang, 'tryDifferent')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map(p => (
            <Card key={p.id} className="overflow-hidden group hover:shadow-md transition-shadow">
              <div className="relative bg-[#fff5f8] cursor-pointer" onClick={() => setPage(`product-detail-${p.id}`)}>
                <img src={p.img} alt={p.name} className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300" />
                {p.badge && <div className="absolute top-2 left-2"><Badge color={badgeColor[p.badge] ?? 'pink'}>{p.badge}</Badge></div>}
              </div>
              <div className="p-4">
                <button onClick={() => setPage(`product-detail-${p.id}`)} className="text-left w-full cursor-pointer">
                  <p className="font-800 text-[#1a1127] text-sm leading-snug">{p.name}</p>
                  <p className="text-xs text-[#6b6680] font-500">{p.nameMr}</p>
                  <p className="text-xs text-[#6b6680] mt-1">{p.weight} · {p.category}</p>
                  <p className="text-xl font-900 text-[#d63384] mt-2">₹{p.price}</p>
                </button>
                <button onClick={() => handleAdd(p)}
                  className={`mt-3 w-full py-2 rounded-xl text-xs font-700 transition-all cursor-pointer ${added === p.id ? 'bg-green-100 text-green-700' : 'bg-[#fce7f3] text-[#d63384] hover:bg-[#d63384] hover:text-white'}`}>
                  {added === p.id ? '✓ Added!' : t(lang, 'addInquiry')}
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
