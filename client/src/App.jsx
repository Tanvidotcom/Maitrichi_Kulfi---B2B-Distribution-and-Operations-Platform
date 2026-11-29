import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './lib/AuthContext';

import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

import Home from './pages/public/Home';
import Products from './pages/public/Products';
import ProductDetail from './pages/public/ProductDetail';
import Cart from './pages/public/Cart';
import { LoginPage, RegisterPage, ForgotPasswordPage, ChangePasswordPage } from './pages/public/Auth';
import FranchisePage from './pages/public/FranchisePage';
import Contact from './pages/public/Contact';

import AdminDashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/AdminProducts';
import Users from './pages/admin/Users';
import Inquiries from './pages/admin/Inquiries';
import Distributors from './pages/admin/Distributors';
import Dispatch from './pages/admin/Dispatch';
import Stock from './pages/admin/Stock';
import Workers from './pages/admin/Workers';
import Reports from './pages/admin/Reports';
import Franchises from './pages/admin/Franchises';

import FranchiseDash from './pages/franchise/FranchiseDash';
import DailyClosing from './pages/franchise/DailyClosing';
import FloatingIcecreams from './components/FloatingIcecreams';

const PHASE2_PAGES = [];
// The design uses page names like 'product-detail-3'. These two helpers map them to real URLs.
const pageToPath = (p) => (p === 'home' ? '/' : '/' + p.replace(/^product-detail-/, 'product/'));
const pathToPage = (path) =>
  path === '/' ? 'home'
  : path.startsWith('/product/') ? 'product-detail-' + path.split('/')[2]
  : path.slice(1);

const roleMap = { USER: 'User', MANAGER: 'Manager', ADMIN: 'Admin', FRANCHISE: 'Franchise' };

export default function App() {
  const [lang, setLang] = useState('en');
  const [cart, setCart] = useState([]);
  const { user, setUser, loading, login, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const role = user ? roleMap[user.role] : 'Visitor';
  const isLoggedIn = !!user;
  const page = pathToPage(location.pathname);

  const navigateTo = (p) => { navigate(pageToPath(p)); window.scrollTo(0, 0); };

  const addToCart = (product) => {
    setCart(c => {
      const existing = c.find(i => i.product.id === product.id);
      if (existing) return c.map(i => i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...c, { product, qty: 1 }];
    });
  };

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);

  const isAdminRoute = page.startsWith('admin-') || page === 'admin-dashboard';
  const isFranchiseRoute = page.startsWith('franchise-');

  const isAdminPanel = (role === 'Admin' || role === 'Manager') && isAdminRoute;
  const isFranchisePanel = role === 'Franchise' && isFranchiseRoute;
  const hasSidebar = isAdminPanel || isFranchisePanel;

  const handleLogout = async () => {
    await logout();
    navigateTo('home');
  };

  const getProductIdFromPage = (p) => {
    const match = p.match(/^product-detail-(\d+)$/);
    return match ? parseInt(match[1]) : 1;
  };

  const renderPage = () => {
    // Admin / Manager pages
    if (isAdminPanel) {
      const viewMatch = page.match(/^admin-franchise-(\d+)$/);
if (viewMatch && role === 'Admin') {
  return <FranchiseDash franchiseId={Number(viewMatch[1])} onBack={() => navigateTo('admin-franchises')} />;
}
      switch (page) {
        case 'admin-dashboard': return <AdminDashboard role={role} />;
        case 'admin-products': return <AdminProducts role={role} />;
        case 'admin-users': return <Users />;
        case 'admin-inquiries': return <Inquiries />;
        case 'admin-distributors': return <Distributors />;
        case 'admin-dispatch': return <Dispatch />;
        case 'admin-stock': return <Stock />;
        case 'admin-workers': return <Workers role={role} />;
        case 'admin-reports': return <Reports />;
        case 'admin-franchises': return role === 'Admin' ? <Franchises setPage={navigateTo} /> : <AdminDashboard role={role} />;
        default: return <AdminDashboard role={role} />;
      }
    }

    // Franchise pages
    if (isFranchisePanel) {
      switch (page) {
        case 'franchise-dashboard': return <FranchiseDash />;
        case 'franchise-closing': return <DailyClosing />;
        default: return <FranchiseDash />;
      }
    }

    // Public pages
    switch (true) {
      case page === 'home': return <Home lang={lang} setPage={navigateTo} addToCart={addToCart} />;
      case page === 'products': return <Products lang={lang} setPage={navigateTo} addToCart={addToCart} />;
      case page.startsWith('product-detail'): return <ProductDetail lang={lang} productId={getProductIdFromPage(page)} setPage={navigateTo} addToCart={addToCart} />;
      case page === 'cart': return <Cart lang={lang} cart={cart} setCart={setCart} setPage={navigateTo} isLoggedIn={isLoggedIn} />;
      case page === 'login': return <LoginPage lang={lang} setPage={navigateTo} onLogin={async (phone, password) => {
        const u = await login(phone, password);
        navigateTo(u.role === 'ADMIN' || u.role === 'MANAGER' ? 'admin-dashboard' : u.role === 'FRANCHISE' ? 'franchise-dashboard' : 'home');
      }} />;
      case page === 'register': return <RegisterPage lang={lang} setPage={navigateTo} />;
      case page === 'forgot-password': return <ForgotPasswordPage lang={lang} setPage={navigateTo} />;
      case page === 'franchise': return <FranchisePage lang={lang} />;
      case page === 'contact': return <Contact lang={lang} />;
      default: return <Home lang={lang} setPage={navigateTo} addToCart={addToCart} />;
    }
  };

  const isPhase2 = PHASE2_PAGES.includes(page);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-[#6b6680]">Loading…</div>;

  // Logged in with a temporary password: the person must choose their own password first.
  if (user?.mustChangePassword) {
    return (
      <div className="isolate min-h-screen bg-[#fff3ea] flex flex-col">
        <FloatingIcecreams />
        <ChangePasswordPage
          lang={lang}
          onLogout={logout}
          onDone={(u) => {
            setUser(u);
            navigateTo(u.role === 'ADMIN' || u.role === 'MANAGER' ? 'admin-dashboard' : u.role === 'FRANCHISE' ? 'franchise-dashboard' : 'home');
          }}
        />
      </div>
    );
  }

  return (
    <div className="isolate min-h-screen bg-[#fff3ea] flex flex-col">
      <FloatingIcecreams />
      {/* Phase 2 banner */}
      {isPhase2 && (
        <div className="phase2-banner">
          Phase 2 Preview — Franchise Module (Planned Feature)
        </div>
      )}

      <Header
        lang={lang} setLang={setLang}
        role={role}
        currentPage={page} setPage={navigateTo}
        cartCount={cartCount} isLoggedIn={isLoggedIn} onLogout={handleLogout}
      />

      {hasSidebar ? (
        <div className="flex flex-col md:flex-row flex-1">
          <Sidebar currentPage={page} setPage={navigateTo} role={role} onLogout={handleLogout} />
          <main className="flex-1 min-w-0 overflow-auto bg-[#fafafa]">
            {renderPage()}
          </main>
        </div>
            ) : (
        <>
          <main className="flex-1">
            {renderPage()}
          </main>
          <Footer lang={lang} setPage={navigateTo} />
        </>
      )}
    </div>
  );
}

