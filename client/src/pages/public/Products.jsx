import React, { useState } from 'react';
import { t } from '../../lib/i18n';
import { useProducts } from '../../lib/useProducts';
import { Badge } from '../../components/ui';

const chipBase =
  'px-4 py-1.5 rounded-full text-sm font-700 border backdrop-blur transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d63384]';
const chipOff = 'bg-white/60 border-white text-[#6b6680] hover:bg-white hover:border-[#f9a8d4]';
const chipOnPink =
  'bg-gradient-to-r from-[#d63384] to-[#f472b6] border-transparent text-white shadow-md shadow-[#d63384]/25';
const chipOnBerry = 'bg-[#3b0a2e] border-transparent text-white shadow-md shadow-[#3b0a2e]/25';

// Each pack photo gets a glow in its own pack colour.
const glowOf = (p) => {
  const s = `${p.name} ${p.flavour}`.toLowerCase();
  if (s.includes('pista')) return '#84cc16';
  if (s.includes('mango') || s.includes('mawa') || s.includes('maava')) return '#fb923c';
  if (s.includes('kesar') || s.includes('saffron') || s.includes('butterscotch')) return '#fbbf24';
  if (s.includes('choco')) return '#a16207';
  return '#ec4899';
};

// Decoration photos live in client/public/decor/
const D = (name) => `/decor/${name}.jpg`;

const strip = [
  { img: 'shirkhurma-tray', shift: '' },
  { img: 'pista-tray', shift: 'lg:translate-y-6' },
  { img: 'mawa-on-ice', shift: '' },
  { img: 'gulkand-honey', shift: 'lg:translate-y-6' },
];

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
  const mr = lang === 'mr';

  return (
    <div className="page-enter bg-[#fff5f8]">
      {/* Hero: kulfi photo on the right fading into blush, title and search on the left */}
      <section className="relative overflow-hidden">
        <img
          src={D('kulfi-plate')}
          alt=""
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-full md:w-3/5 h-full object-cover"
          style={{ WebkitMaskImage: 'linear-gradient(to right, transparent, #000 55%)', maskImage: 'linear-gradient(to right, transparent, #000 55%)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#fff5f8] via-[#fff5f8]/90 to-[#fce7f3]/20 md:via-[#fff5f8]/60" aria-hidden="true" />
        <div className="absolute -top-20 -left-16 w-80 h-80 bg-[#f9a8d4]/40 rounded-full blur-3xl" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-14 grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-900 text-[#1a1127] leading-[1.05]">{t(lang, 'products')}</h1>
            <p className="mt-3 text-lg text-[#4a3d58] font-600 max-w-md">
              {mr ? 'बारामतीतील आमच्या कारखान्यातून ताजे' : 'Fresh from our factory in Baramati'}
            </p>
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

          {/* Overlapping photo tiles */}
          <div className="hidden md:block relative w-72 h-56" aria-hidden="true">
            <img src={D('kulfi-brass')} alt="" className="absolute left-0 top-8 w-40 h-40 rounded-full object-cover ring-4 ring-white shadow-xl" />
            <img src={D('gulkand-honey')} alt="" className="absolute right-0 top-0 w-40 h-28 rounded-3xl object-cover ring-4 ring-white shadow-xl rotate-6" />
            <img src={D('pista-tray')} alt="" className="absolute right-6 bottom-0 w-36 h-24 rounded-3xl object-cover ring-4 ring-white shadow-xl -rotate-6" />
          </div>
        </div>
      </section>

      {/* Product area: photo colours glow through the glass cards (like the reference) */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <img src={D('kulfi-brass')} alt="" className="absolute -left-32 top-10 w-[36rem] h-[36rem] rounded-full object-cover blur-3xl opacity-60" />
          <img src={D('gulkand-honey')} alt="" className="absolute -right-32 top-[30%] w-[36rem] h-[36rem] rounded-full object-cover blur-3xl opacity-60" />
          <img src={D('pista-tray')} alt="" className="absolute left-1/3 bottom-0 w-[30rem] h-[30rem] rounded-full object-cover blur-3xl opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#fff5f8] via-transparent to-[#fff5f8]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="mb-5">
            <p className="text-sm font-800 text-[#1a1127] mb-2">{t(lang, 'category')}</p>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setSelCat(null)} className={`${chipBase} ${!selCat ? chipOnPink : chipOff}`}>
                {mr ? 'सर्व' : 'All'}
              </button>
              {categories.map((c) => (
                <button key={c} onClick={() => setSelCat(c === selCat ? null : c)} className={`${chipBase} ${selCat === c ? chipOnPink : chipOff}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <p className="text-sm font-800 text-[#1a1127] mb-2">{t(lang, 'flavour')}</p>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setSelFlavour(null)} className={`${chipBase} ${!selFlavour ? chipOnBerry : chipOff}`}>
                {mr ? 'सर्व फ्लेवर' : 'All Flavours'}
              </button>
              {flavours.map((f) => (
                <button key={f} onClick={() => setSelFlavour(f === selFlavour ? null : f)} className={`${chipBase} ${selFlavour === f ? chipOnBerry : chipOff}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/60 border border-white backdrop-blur-md text-sm font-800 text-[#1a1127]">
              🍦 {mr ? 'आमच्या कुल्फी' : 'Our Kulfis'}
            </span>
            <p className="text-sm text-[#4a3d58] font-700">
              {mr ? `${filtered.length} उत्पादने सापडली` : `${filtered.length} products found`}
            </p>
          </div>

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
                  className="relative flex gap-4 p-4 rounded-3xl bg-white/60 backdrop-blur-xl border border-white/80 shadow-[0_10px_30px_-12px_rgba(214,51,132,0.35)] hover:bg-white/75 hover:shadow-[0_16px_36px_-12px_rgba(214,51,132,0.45)] transition"
                >
                  {/* Pack photo in a dark display window with a glow in the pack colour */}
                  <button
                    onClick={() => setPage(`product-detail-${p.id}`)}
                    aria-label={p.name}
                    className="relative shrink-0 self-start cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d63384]"
                  >
                    <span className="relative isolate block w-28 h-40 sm:w-32 sm:h-44 rounded-2xl overflow-hidden bg-gradient-to-b from-[#2a0a22] to-[#0b0309] shadow-lg">
                      <span className="absolute inset-0 blur-2xl opacity-50" style={{ backgroundColor: glowOf(p) }} />
                      <img src={p.img} alt={p.name} className="relative w-full h-full object-cover mix-blend-screen" />
                    </span>
                    {p.badge && (
                      <span className="absolute -top-2 -left-2">
                        <Badge color={badgeColor[p.badge] ?? 'pink'}>{p.badge}</Badge>
                      </span>
                    )}
                  </button>

                  <div className="flex flex-col min-w-0 flex-1">
                    <button onClick={() => setPage(`product-detail-${p.id}`)} className="text-left cursor-pointer">
                      <p className="font-800 text-[#1a1127] leading-snug">{p.name}</p>
                      <p className="text-xs text-[#6b6680] font-500">{p.nameMr}</p>
                    </button>

                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <span className="px-2 py-0.5 rounded-full bg-white/80 border border-[#f0d6e8] text-xs font-600 text-[#6b6680]">{p.weight}</span>
                      <span className="px-2 py-0.5 rounded-full bg-white/80 border border-[#f0d6e8] text-xs font-600 text-[#6b6680]">{p.category}</span>
                    </div>

                    <div className="mt-auto pt-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-3xl font-900 text-[#d63384]">₹{p.price}</span>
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

          {/* Photo strip: real kulfi photos shown sharp, at their natural size */}
          <div className="mt-16 mb-8">
            <h2 className="text-2xl font-900 text-[#1a1127] text-center mb-8">
              {mr ? 'बारामतीत ताजे बनवलेले' : 'Made fresh in Baramati'}
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pb-6">
              {strip.map((s) => (
                <img
                  key={s.img}
                  src={D(s.img)}
                  alt=""
                  className={`w-full aspect-[4/3] rounded-3xl object-cover ring-4 ring-white shadow-xl ${s.shift}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
