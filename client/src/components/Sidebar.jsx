import React from 'react';
import { useAuth } from '../lib/AuthContext';

const adminNav = [
  { key: 'admin-dashboard', icon: '📊', label: 'Dashboard' },
  { key: 'admin-products', icon: '🍦', label: 'Products & Prices' },
  { key: 'admin-users', icon: '👥', label: 'Users' },
  { key: 'admin-inquiries', icon: '📬', label: 'Inquiries' },
  { key: 'admin-distributors', icon: '🚛', label: 'Distributors' },
  { key: 'admin-franchises', icon: '🏪', label: 'Franchises', adminOnly: true },
  { key: 'admin-dispatch', icon: '📦', label: 'Dispatch' },
  { key: 'admin-stock', icon: '🏭', label: 'Stock & Production' },
  { key: 'admin-workers', icon: '👷', label: 'Workers' },
  { key: 'admin-reports', icon: '📈', label: 'Reports' },
];

const franchiseNav = [
  { key: 'franchise-dashboard', icon: '📊', label: 'Dashboard' },
  { key: 'franchise-closing', icon: '📝', label: 'Daily Closing' },
];

export default function Sidebar({ currentPage, setPage, role, onLogout }) {
  const { user } = useAuth();
const nav = role === 'Franchise' ? franchiseNav : adminNav.filter(i => !i.adminOnly || role === 'Admin');

  return (
    <aside className="w-60 shrink-0 bg-white border-r border-[#f0d6e8] min-h-screen flex flex-col">
      <div className="p-4 border-b border-[#f0d6e8]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#d63384] to-[#f472b6] flex items-center justify-center text-white font-900 text-sm">मै</div>
          <div>
            <p className="text-sm font-800 text-[#1a1127]">Maitrichi Kulfi</p>
            <p className="text-[10px] text-[#d63384] font-700">{role === 'Franchise' ? 'Franchise Panel' : role === 'Admin' ? 'Admin Panel' : 'Manager Panel'}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 flex flex-col gap-1">
        {nav.map(item => (
          <button key={item.key} onClick={() => setPage(item.key)}
            className={`sidebar-link text-left ${currentPage === item.key || (item.key === 'admin-franchises' && currentPage.startsWith('admin-franchise-')) ? 'active' : ''}`}>            <span className="text-base">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}

        <div className="my-2 border-t border-[#f0d6e8]" />

        <button onClick={() => setPage('home')}
          className="sidebar-link text-left text-[#d63384] font-700 hover:bg-[#fff5f8]">
          <span className="text-base">🌐</span>
          <span>View Public Store</span>
        </button>
      </nav>

      <div className="p-4 border-t border-[#f0d6e8] flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#fce7f3] flex items-center justify-center text-[#d63384] font-700 text-sm">
              {role === 'Admin' ? 'A' : role === 'Manager' ? 'M' : 'F'}
            </div>
            <div>
                <p className="text-xs font-700 text-[#1a1127]">{user?.name ?? role}</p>              <p className="text-[10px] text-[#6b6680]">{role}</p>
            </div>
          </div>
        </div>

        {onLogout && (
          <button onClick={onLogout}
            className="w-full py-2 px-3 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 font-700 text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
            <span>🚪</span>
            <span>Logout</span>
          </button>
        )}
      </div>
    </aside>
  );
}

