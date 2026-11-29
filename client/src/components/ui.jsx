import React, { useState } from 'react';

export function Button({ children, onClick, variant = 'primary', size = 'md', className = '', disabled = false, type = 'button' }) {
  const base = 'inline-flex items-center justify-center gap-2 font-bold rounded-xl transition-all duration-150 cursor-pointer select-none';
  const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-5 py-2.5 text-sm', lg: 'px-7 py-3.5 text-base' };
  const variants = {
    primary: 'bg-[#d63384] text-white hover:bg-[#be185d] shadow-md hover:shadow-lg active:scale-[0.98]',
    secondary: 'bg-[#fce7f3] text-[#d63384] hover:bg-[#fbcfe8]',
    ghost: 'bg-transparent text-[#6b6680] hover:bg-[#fce7f3] hover:text-[#d63384]',
    danger: 'bg-[#dc2626] text-white hover:bg-[#b91c1c]',
    outline: 'border-2 border-[#d63384] text-[#d63384] hover:bg-[#fce7f3]',
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${sizes[size]} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}>
      {children}
    </button>
  );
}

export function Card({ children, className = '', onClick }) {
  return <div className={`bg-white rounded-2xl shadow-sm border border-[#f0d6e8] ${className}`} onClick={onClick}>{children}</div>;
}

export function Badge({ children, color = 'pink' }) {
  const colors = {
    pink: 'bg-[#fce7f3] text-[#d63384]',
    green: 'bg-green-100 text-green-700',
    amber: 'bg-amber-100 text-amber-700',
    red: 'bg-red-100 text-red-700',
    blue: 'bg-blue-100 text-blue-700',
    purple: 'bg-purple-100 text-purple-700',
    gray: 'bg-gray-100 text-gray-600',
  };
  return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${colors[color]}`}>{children}</span>;
}

// Eye icons for the "show password" button
const EyeIcon = ({ off }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
    {off && <path d="M3 3l18 18" />}
  </svg>
);

export function Input({ label, type = 'text', value, onChange, placeholder, required, name, autoComplete }) {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-600 text-[#1a1127]">{label}</label>}
      <div className="relative">
        <input
          type={isPassword && show ? 'text' : type} name={name} value={value} onChange={e => onChange(e.target.value)}
          placeholder={placeholder} required={required} autoComplete={autoComplete}
          className={`w-full px-4 py-2.5 ${isPassword ? 'pr-12' : ''} rounded-xl border-2 border-[#f0d6e8] bg-white text-[#1a1127] placeholder-[#c4a8ba] focus:outline-none focus:border-[#d63384] transition-colors text-sm font-medium`}
        />
        {isPassword && (
          <button
            type="button" onClick={() => setShow(v => !v)}
            aria-label={show ? 'Hide password' : 'Show password'} title={show ? 'Hide password' : 'Show password'}
            className="absolute inset-y-0 right-0 px-3 flex items-center text-[#b08aa3] hover:text-[#d63384] cursor-pointer"
          >
            <EyeIcon off={show} />
          </button>
        )}
      </div>
    </div>
  );
}

export function Select({ label, value, onChange, options }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-600 text-[#1a1127]">{label}</label>}
      <select
        value={value} onChange={e => onChange(e.target.value)}
        className="w-full px-4 py-2.5 rounded-xl border-2 border-[#f0d6e8] bg-white text-[#1a1127] focus:outline-none focus:border-[#d63384] transition-colors text-sm font-medium appearance-none"
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

export function Textarea({ label, value, onChange, placeholder, rows = 4 }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-600 text-[#1a1127]">{label}</label>}
      <textarea
        rows={rows} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="w-full px-4 py-2.5 rounded-xl border-2 border-[#f0d6e8] bg-white text-[#1a1127] placeholder-[#c4a8ba] focus:outline-none focus:border-[#d63384] transition-colors text-sm font-medium resize-none"
      />
    </div>
  );
}

export function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} className={i <= rating ? 'text-amber-400' : 'text-gray-200'}>★</span>
      ))}
    </div>
  );
}

export function EmptyState({ icon, title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
      <span className="text-5xl">{icon}</span>
      <div>
        <p className="text-lg font-700 text-[#1a1127]">{title}</p>
        {subtitle && <p className="text-sm text-[#6b6680] mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Spinner() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="w-8 h-8 border-4 border-[#fce7f3] border-t-[#d63384] rounded-full animate-spin" />
    </div>
  );
}

export function StockDot({ status }) {
  const map = { ok: 'bg-green-500', low: 'bg-amber-400', critical: 'bg-red-500' };
  return <span className={`inline-block w-2.5 h-2.5 rounded-full ${map[status]}`} />;
}

export function StatCard({ label, value, sub, icon, color = 'pink' }) {
  return (
    <Card className="p-5 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${color === 'pink' ? 'bg-[#fce7f3]' : color === 'green' ? 'bg-green-50' : color === 'amber' ? 'bg-amber-50' : 'bg-blue-50'}`}>
        {icon}
      </div>
      <div>
        <p className="text-xs font-600 text-[#6b6680] uppercase tracking-wide">{label}</p>
        <p className="text-2xl font-900 text-[#1a1127] leading-tight">{value}</p>
        {sub && <p className="text-xs text-[#6b6680]">{sub}</p>}
      </div>
    </Card>
  );
}
