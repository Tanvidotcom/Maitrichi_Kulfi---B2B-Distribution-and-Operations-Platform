import React, { useState } from 'react';
import { t } from '../lib/i18n';

export default function Header({ lang, setLang, role, currentPage, setPage, cartCount, isLoggedIn, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const publicNav = [
    { key: 'home', label: t(lang, 'home') },
    { key: 'products', label: t(lang, 'products') },
    { key: 'franchise', label: t(lang, 'franchise') },
    { key: 'contact', label: t(lang, 'contact') },
  ];

  const isAdminOrManager = role === 'Admin' || role === 'Manager';
  const isFranchise = role === 'Franchise';
  const isAdminRoute = currentPage.startsWith('admin-');

  return (
    <div className="sticky top-0 z-50">
      {/* Main header */}
      <header className="bg-white border-b border-[#f0d6e8] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => setPage(isAdminRoute ? 'admin-dashboard' : isFranchise ? 'franchise-dashboard' : 'home')}
            className="flex items-center gap-3 cursor-pointer select-none">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#d63384] to-[#f472b6] flex items-center justify-center text-white font-900 text-lg shadow-md">
              मै
            </div>
            <div className="hidden sm:block">
              <p className="text-base font-900 text-[#1a1127] leading-tight">Maitrichi Kulfi</p>
              <p className="text-[10px] text-[#d63384] font-700 uppercase tracking-widest">माईत्रीची कुल्फी</p>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {publicNav.map(n => (
              <button key={n.key} onClick={() => setPage(n.key)}
                className={`px-4 py-2 rounded-xl text-sm font-700 transition-all cursor-pointer ${currentPage === n.key ? 'bg-[#fce7f3] text-[#d63384]' : 'text-[#1a1127] hover:bg-[#fff5f8]'}`}>
                {n.label}
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Admin / Manager Panel Toggle button */}
            {isAdminOrManager && (
              <button onClick={() => setPage(isAdminRoute ? 'home' : 'admin-dashboard')}
                className="px-3 py-1.5 rounded-xl bg-[#1a1127] text-white text-xs font-700 hover:bg-[#322345] transition-colors cursor-pointer flex items-center gap-1">
                {isAdminRoute ? '🌐 Public Store' : '📊 Admin Panel'}
              </button>
            )}

            {/* Lang toggle */}
            <button onClick={() => setLang(lang === 'en' ? 'mr' : 'en')}
              className="px-3 py-1.5 rounded-xl border-2 border-[#f0d6e8] text-xs font-700 text-[#d63384] hover:bg-[#fce7f3] transition-colors cursor-pointer">
              {lang === 'en' ? 'मराठी' : 'English'}
            </button>

            {/* Cart (public) */}
            <button onClick={() => setPage('cart')}
              className="relative px-3 py-1.5 rounded-xl bg-[#fce7f3] text-[#d63384] text-xs font-700 hover:bg-[#fbcfe8] transition-colors cursor-pointer">
              🛒 {cartCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#d63384] text-white text-[9px] font-900 rounded-full flex items-center justify-center">{cartCount}</span>}
            </button>

            {/* Auth Button (Logout / Login) */}
            {isLoggedIn ? (
              <button onClick={onLogout} className=" hidden md:block px-3 py-1.5 rounded-xl bg-red-50 text-red-600 border border-red-200 text-xs font-700 hover:bg-red-100 cursor-pointer transition-colors">
                {t(lang, 'logout')}
              </button>
            ) : (
              <button onClick={() => setPage('login')} className=" hidden md:block px-3 py-1.5 rounded-xl bg-[#d63384] text-white text-xs font-700 hover:bg-[#be185d] cursor-pointer">
                {t(lang, 'login')}
              </button>
            )}

            {/* Mobile hamburger */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-xl hover:bg-[#fff5f8] cursor-pointer">
              <div className={`w-5 h-0.5 bg-[#1a1127] transition-all ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <div className={`w-5 h-0.5 bg-[#1a1127] my-1 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
              <div className={`w-5 h-0.5 bg-[#1a1127] transition-all ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-[#f0d6e8] bg-white px-4 py-3 flex flex-col gap-1">
            {publicNav.map(n => (
              <button key={n.key} onClick={() => { setPage(n.key); setMenuOpen(false); }}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-700 cursor-pointer ${currentPage === n.key ? 'bg-[#fce7f3] text-[#d63384]' : 'text-[#1a1127] hover:bg-[#fff5f8]'}`}>
                {n.label}
              </button>
            ))}
            {isAdminOrManager && (
              <button onClick={() => { setPage(isAdminRoute ? 'home' : 'admin-dashboard'); setMenuOpen(false); }}
                className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-700 text-[#1a1127] bg-[#f0f0f5] cursor-pointer">
                {isAdminRoute ? '🌐 View Public Store' : '📊 Go to Admin Panel'}
              </button>
            )}
            <div className="border-t border-[#f0d6e8] pt-2 mt-1">
              {isLoggedIn
                ? <button onClick={() => { onLogout(); setMenuOpen(false); }} className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-700 text-red-600 cursor-pointer">{t(lang, 'logout')}</button>
                : <button onClick={() => { setPage('login'); setMenuOpen(false); }} className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-700 text-[#d63384] cursor-pointer">{t(lang, 'login')}</button>
              }
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
