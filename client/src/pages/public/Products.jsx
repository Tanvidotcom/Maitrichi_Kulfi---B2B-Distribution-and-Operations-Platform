import React, { useState } from 'react';
import { t } from '../../lib/i18n';
import { useProducts } from '../../lib/useProducts';
import { Badge } from '../../components/ui';

// Shared look for the filter pills (frosted glass; the selected one is filled pink).
const chipBase =
  'px-4 py-1.5 rounded-full text-sm font-700 border backdrop-blur transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d63384]';
const chipOff = 'bg-white/60 border-white text-[#6b6680] hover:bg-white hover:border-[#f9a8d4]';
const chipOnPink =
  'bg-gradient-to-r from-[#d63384] to-[#f472b6] border-transparent text-white shadow-md shadow-[#d63384]/25';
const chipOnBerry = 'bg-[#3b0a2e] border-transparent text-white shadow-md shadow-[#3b0a2e]/25';

export default function Products({ lang, setPage, addToCart }) {
  const { products, loading } = useProducts();
  const categories = [...new Set(products.map((p) => p.category))];
  const flavours = [...new Set(products.map((p) => p.flavour))];
  const [search, setSearch] = useState('');
  const [selCat, setSelCat] = useState(null);
  const [selFlavour, setSelFlavour] = useState(null);
  const [added, setAdded] = useState(null);

  const filtered = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) || p.nameMr.includes(search);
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

  // Three product photos for the hero cluster.
  const heroPhotos = products.filter((p) => p.img).slice(0, 3);

  const mr = lang === 'mr';

  return (
    <div className="page-enter">
      {/* Hero: title, search, and an overlapping cluster of real product photos */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fff5f8] via-[#fce7f3] to-[#fff5f8]">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-24 -right-16 w-96 h-96 bg-[#f9a8d4]/40 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#fbcfe8]/50 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8 grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-900 text-[#1a1127] leading-[1.05]">
              {t(lang, 'products')}
            </h1>
            <p className="mt-3 text-lg text-[#6b6680] font-500 max-w-md">
              {mr ? 'बारामतीतील आमच्या कारखान्यातून ताजे' : 'Fresh from our factory in Baramati'}
            </p>

            {/* Search */}
            <div className="relative mt-6 max-w-xl">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6b6680]">🔍</span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t(lang, 'search')}
                className="w-full pl-11 pr-4 py-3.5 rounded-full border border-white bg-white/70 backdrop-blur-md shadow-[0_10px_30px_-12px_rgba(214,51,132,0.35)] text-[#1a1127] placeholder-[#c4a8ba] focus:outline-none focus:border-[#d63384] transition-colors font-600"
              />
            </div>
          </div>

          {heroPhotos.length > 0 && (
            <div className="hidden md:block relative w-72 h-52" aria-hidden="true">
              {heroPhotos[0] && (
                <img
                  src={heroPhotos[0].img}
                  alt=""
                  className="absolute left-0 top-6 w-40 h-40 rounded-full object-cover ring-4 ring-white shadow-xl"
                />
              )}
              {heroPhotos[1] && (
                <img
                  src={heroPhotos[1].img}
                  alt=""
                  className="absolute right-0 top-0 w-28 h-28 rounded-full object-cover ring-4 ring-white shadow-xl"
                />
              )}
              {heroPhotos[2] && (
                <img
                  src={heroPhotos[2].img}
                  alt=""
                  className="absolute right-8 bottom-0 w-24 h-24 rounded-full object-cover ring-4 ring-white shadow-xl"
                />
              )}
            </div>
          )}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Category pills */}
        <div className="mb-5">
          <p className="text-sm font-800 text-[#1a1127] mb-2">{t(lang, 'category')}</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelCat(null)}
              className={`${chipBase} ${!selCat ? chipOnPink : chipOff}`}
            >
              {mr ? 'सर्व' : 'All'}
            </button>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelCat(c === selCat ? null : c)}
                className={`${chipBase} ${selCat === c ? chipOnPink : chipOff}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Flavour pills */}
        <div className="mb-8">
          <p className="text-sm font-800 text-[#1a1127] mb-2">{t(lang, 'flavour')}</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelFlavour(null)}
              className={`${chipBase} ${!selFlavour ? chipOnBerry : chipOff}`}
            >
              {mr ? 'सर्व फ्लेवर' : 'All Flavours'}
            </button>
            {flavours.map((f) => (
              <button
                key={f}
                onClick={() => setSelFlavour(f === selFlavour ? null : f)}
                className={`${chipBase} ${selFlavour === f ? chipOnBerry : chipOff}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-[#6b6680] mb-4 font-600">
          {mr ? `${filtered.length} उत्पादने सापडली` : `${filtered.length} products found`}
        </p>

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
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((p) => (
              <article
                key={p.id}
                className="relative flex gap-4 p-4 rounded-3xl bg-white/60 backdrop-blur-md border border-white shadow-[0_10px_30px_-12px_rgba(214,51,132,0.35)] hover:shadow-[0_16px_36px_-12px_rgba(214,51,132,0.45)] transition-shadow"
              >
                {/* Photo with a soft pink glow behind it */}
                <button
                  onClick={() => setPage(`product-detail-${p.id}`)}
                  aria-label={p.name}
                  className="relative shrink-0 self-start cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d63384]"
                >
                  <span
                    className="absolute inset-2 rounded-full bg-[#f9a8d4]/60 blur-xl"
                    aria-hidden="true"
                  />
                  <img
                    src={p.img}
                    alt={p.name}
                    className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover shadow-md"
                  />
                  {p.badge && (
                    <span className="absolute -top-2 -left-2">
                      <Badge color={badgeColor[p.badge] ?? 'pink'}>{p.badge}</Badge>
                    </span>
                  )}
                </button>

                <div className="flex flex-col min-w-0 flex-1">
                  <button
                    onClick={() => setPage(`product-detail-${p.id}`)}
                    className="text-left cursor-pointer"
                  >
                    <p className="font-800 text-[#1a1127] leading-snug">{p.name}</p>
                    <p className="text-xs text-[#6b6680] font-500">{p.nameMr}</p>
                  </button>

                  <div className="flex flex-wrap gap-1.5 mt-2">
                    <span className="px-2 py-0.5 rounded-full bg-white/80 border border-[#f0d6e8] text-xs font-600 text-[#6b6680]">
                      {p.weight}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white/80 border border-[#f0d6e8] text-xs font-600 text-[#6b6680]">
                      {p.category}
                    </span>
                  </div>

                  <div className="mt-auto pt-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-2xl font-900 text-[#d63384]">₹{p.price}</span>
                    <button
                      onClick={() => handleAdd(p)}
                      className={`px-4 py-2 rounded-full text-xs font-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d63384] ${
                        added === p.id
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gradient-to-r from-[#d63384] to-[#f472b6] text-white hover:shadow-lg hover:shadow-[#d63384]/30'
                      }`}
                    >
                      {added === p.id ? (mr ? '✓ जोडले!' : '✓ Added!') : t(lang, 'addInquiry')}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
