import React, { useState } from 'react';
import { t } from '../../lib/i18n';
import { Card, Button, Input, Select } from '../../components/ui';
import { api } from '../../lib/api';
import { PHONE_DISPLAY, WHATSAPP_NUMBER } from '../../config';

// The pink "melting ice cream" shape at the top of the login box (drawn in a 400 x 210 box).
// To change its look, change the colours in the two <stop> lines inside LoginPage.
const DRIP_PATH =
  'M0.0 128.7 L4.3 135.7 L6.9 138.5 L11.4 142.3 L14.7 144.2 L20.2 146.5 L23.8 147.4 L29.7 148.0 L36.2 147.4 L42.4 145.6 L45.8 144.0 L50.7 140.7 L53.5 138.1 L57.3 133.6 L59.2 130.3 L61.5 124.8 L62.9 119.2 L63.9 117.2 L65.3 115.4 L67.9 113.4 L70.0 112.5 L73.3 112.0 L88.0 112.0 L92.2 112.8 L95.0 114.5 L96.5 116.0 L97.7 117.8 L98.8 120.9 L99.2 155.1 L99.8 158.9 L101.9 165.7 L105.4 172.4 L110.6 178.8 L116.1 183.3 L119.9 185.5 L126.4 188.2 L130.7 189.3 L134.4 189.8 L141.6 189.8 L149.6 188.2 L153.2 186.9 L159.4 183.6 L162.9 181.0 L168.0 175.9 L172.5 169.1 L175.4 162.1 L176.8 154.6 L177.2 120.9 L178.9 116.9 L181.9 113.9 L184.8 112.5 L188.0 112.0 L195.2 112.1 L199.4 113.4 L202.1 115.4 L204.0 118.2 L206.2 127.3 L209.0 132.0 L211.4 134.3 L214.2 136.1 L217.3 137.3 L220.6 137.9 L223.9 137.9 L226.7 137.3 L231.7 135.0 L233.8 133.2 L236.0 130.7 L237.6 127.7 L239.6 122.7 L241.7 120.1 L243.5 118.9 L246.5 117.6 L250.9 117.5 L254.0 118.6 L255.8 119.8 L258.1 122.2 L259.5 125.1 L260.0 128.4 L260.1 153.3 L261.5 158.8 L263.7 162.9 L267.9 167.4 L271.3 169.6 L274.6 171.0 L280.7 172.0 L283.3 171.9 L287.4 171.0 L291.1 169.4 L295.6 166.0 L298.6 162.4 L301.0 157.4 L302.0 151.1 L302.2 120.9 L302.8 118.8 L304.5 116.0 L307.8 113.3 L309.8 112.5 L313.0 112.0 L323.1 112.0 L326.1 112.8 L328.8 114.3 L330.3 115.7 L333.9 121.2 L337.8 124.8 L343.0 127.3 L348.3 128.0 L353.5 127.1 L358.2 124.8 L361.7 121.6 L366.4 115.0 L368.9 113.2 L370.8 112.4 L373.9 112.0 L400.0 112.0 L400.0 0.0 L0.0 0.0ZM289.0 194.0 L288.4 189.7 L286.7 186.1 L284.1 183.7 L282.6 183.0 L281.0 182.8 L279.4 183.0 L277.9 183.7 L275.3 186.1 L273.6 189.7 L273.0 194.0 L273.6 198.3 L275.3 201.9 L277.9 204.3 L279.4 205.0 L281.0 205.2 L282.6 205.0 L284.1 204.3 L286.7 201.9 L288.4 198.3Z';

// A smaller version of the same shape for the Register box (drawn in a 400 x 110 box).
const DRIP_PATH_SMALL =
  'M0.0 60.5 L1.7 61.5 L3.5 63.5 L4.2 65.3 L5.2 69.7 L7.0 74.1 L9.8 78.4 L11.7 80.5 L15.7 83.7 L20.2 86.1 L25.1 87.5 L30.2 88.0 L34.9 87.5 L39.8 86.1 L44.3 83.7 L48.3 80.5 L51.5 76.6 L53.0 74.1 L54.8 69.7 L55.8 65.3 L56.5 63.5 L58.3 61.5 L60.0 60.5 L62.6 60.0 L101.0 60.0 L103.0 60.3 L104.9 61.2 L105.9 62.1 L107.2 63.7 L107.7 65.0 L108.0 67.0 L108.0 78.1 L108.6 83.7 L110.2 89.3 L113.2 94.8 L116.7 99.1 L118.8 101.1 L124.0 104.5 L126.7 105.8 L132.0 107.4 L138.2 108.0 L141.1 107.8 L146.5 106.7 L152.0 104.5 L157.2 101.1 L159.3 99.1 L162.8 94.8 L165.6 89.6 L167.4 83.7 L168.0 78.1 L168.0 67.0 L168.3 65.0 L169.2 63.1 L170.1 62.1 L172.3 60.5 L175.0 60.0 L201.2 60.0 L203.8 60.5 L205.5 61.5 L207.3 63.5 L209.1 69.5 L210.5 71.9 L212.2 74.0 L214.4 75.7 L216.8 77.0 L219.4 77.8 L222.2 78.0 L224.9 77.7 L227.5 76.9 L229.9 75.5 L231.8 74.0 L233.5 71.9 L234.9 69.5 L236.7 63.5 L237.9 61.9 L239.6 60.8 L242.8 60.0 L258.7 60.0 L260.7 60.5 L262.4 61.6 L263.8 63.1 L264.7 65.0 L265.0 67.0 L265.1 81.7 L266.2 86.0 L267.8 89.0 L271.0 92.5 L275.0 94.8 L279.6 95.9 L284.0 95.7 L287.3 94.7 L291.0 92.5 L293.5 90.0 L295.2 87.4 L296.4 84.5 L296.9 81.4 L297.1 65.6 L297.8 63.7 L299.1 62.1 L300.1 61.2 L302.0 60.3 L304.0 60.0 L327.5 60.0 L329.6 60.3 L330.9 60.9 L332.6 62.2 L336.3 68.4 L339.5 71.4 L343.5 73.3 L348.2 74.0 L352.5 73.3 L355.2 72.1 L357.4 70.7 L360.4 67.5 L363.4 62.2 L365.1 60.9 L366.4 60.3 L368.5 60.0 L400.0 60.0 L400.0 0.0 L0.0 0.0ZM285.8 103.0 L285.4 100.5 L284.4 98.4 L282.8 97.0 L281.0 96.5 L279.2 97.0 L277.6 98.4 L276.6 100.5 L276.2 103.0 L276.6 105.5 L277.6 107.6 L279.2 109.0 L281.0 109.5 L282.8 109.0 L284.4 107.6 L285.4 105.5Z';


// Texts for the password screens (English and Marathi)
const TXT = {
  forgot: { en: 'Forgot password?', mr: 'पासवर्ड विसरलात?' },
  forgotTitle: { en: 'Forgot password', mr: 'पासवर्ड विसरलात' },
  forgotIntro: {
    en: 'Enter your registered phone number. The factory will send you a temporary password on WhatsApp.',
    mr: 'तुमचा नोंदणीकृत फोन नंबर टाका. कारखाना तुम्हाला व्हॉट्सअॅपवर तात्पुरता पासवर्ड पाठवेल.',
  },
  sendRequest: { en: 'Send request', mr: 'विनंती पाठवा' },
  sending: { en: 'Sending…', mr: 'पाठवत आहे…' },
  sentTitle: { en: 'Request sent', mr: 'विनंती पाठवली' },
  sentText: {
    en: 'If this number is registered, the factory has been told. They will contact you on WhatsApp soon.',
    mr: 'हा नंबर नोंदणीकृत असल्यास कारखान्याला कळवले आहे. ते लवकरच तुम्हाला व्हॉट्सअॅपवर संपर्क करतील.',
  },
  whatsappUs: { en: 'Message us on WhatsApp', mr: 'व्हॉट्सअॅपवर संदेश पाठवा' },
  backToLogin: { en: 'Back to login', mr: 'लॉगिनकडे परत' },
  changeTitle: { en: 'New password', mr: 'नवीन पासवर्ड' },
  changeIntro: {
    en: 'You signed in with a temporary password. Please choose your own password to continue.',
    mr: 'तुम्ही तात्पुरत्या पासवर्डने लॉगिन केले आहे. पुढे जाण्यासाठी स्वतःचा पासवर्ड निवडा.',
  },
  tempPassword: { en: 'Temporary password', mr: 'तात्पुरता पासवर्ड' },
  newPassword: { en: 'New password', mr: 'नवीन पासवर्ड' },
  confirmPassword: { en: 'Confirm new password', mr: 'नवीन पासवर्ड पुन्हा टाका' },
  savePassword: { en: 'Save password', mr: 'पासवर्ड जतन करा' },
  saving: { en: 'Saving…', mr: 'जतन करत आहे…' },
  mismatch: { en: 'The two new passwords do not match', mr: 'दोन्ही नवीन पासवर्ड जुळत नाहीत' },
  logout: { en: 'Log out', mr: 'लॉग आउट' },
};
const x = (lang, key) => TXT[key][lang] ?? TXT[key].en;

export function LoginPage({ lang, setPage, onLogin }) {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!phone || !password) return;
    setLoading(true);
    setError('');
    try {
      await onLogin(phone, password);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="page-enter min-h-[70vh] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md overflow-hidden">
        {/* Pink melting ice cream header with the word Login on it */}
        <div className="relative">
          <svg viewBox="0 0 400 210" className="block w-full h-auto" aria-hidden="true">
            <defs>
              <linearGradient id="loginDripGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e0498f" />
                <stop offset="100%" stopColor="#f58cbc" />
              </linearGradient>
            </defs>
            <path d={DRIP_PATH} fill="url(#loginDripGradient)" />
          </svg>
          <h1 className="absolute inset-x-0 top-[16%] text-center text-4xl font-900 text-white drop-shadow-sm">{t(lang, 'login')}</h1>
        </div>

        <div className="px-8 pb-8 pt-2">
        <p className="text-center text-sm text-[#6b6680] mb-6">Welcome back to Maitrichi Kulfi</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input label={t(lang, 'phone')} value={phone} onChange={setPhone} placeholder="9876543210" type="tel" required />
          <Input label={t(lang, 'password')} value={password} onChange={setPassword} placeholder="••••••••" type="password" required autoComplete="current-password" />
          <div className="-mt-2 text-right">
            <button type="button" onClick={() => setPage('forgot-password')} className="text-sm text-[#d63384] font-700 cursor-pointer hover:underline">
              {x(lang, 'forgot')}
            </button>
          </div>
          {error && <p className="text-sm text-red-600 font-600">{error}</p>}
          <Button type="submit" size="lg" className="w-full mt-2" disabled={loading}>
            {loading ? '⏳ Logging in…' : t(lang, 'login')}
          </Button>
        </form>
        <div className="mt-6 text-center">
          <p className="text-sm text-[#6b6680]">New distributor or retailer?{' '}
            <button onClick={() => setPage('register')} className="text-[#d63384] font-700 cursor-pointer hover:underline">{t(lang, 'register')}</button>
          </p>
        </div>
        </div>
      </Card>
    </div>
  );
}

export function RegisterPage({ lang, setPage }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '', business: '', city: '', type: 'Distributor' });
  const [loading, setLoading] = useState(false);
  const [state, setState] = useState('form');

  const set = (k) => (v) => setForm(f => ({ ...f, [k]: v }));

  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api('/auth/register', { method: 'POST', body: JSON.stringify(form) });
      setState('pending');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (state === 'pending') {
    return (
      <div className="page-enter min-h-[70vh] flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md p-8 text-center">
          <div className="text-6xl mb-4">⏳</div>
          <h2 className="text-2xl font-900 text-[#1a1127]">{t(lang, 'pendingApproval')}</h2>
          <p className="text-[#6b6680] mt-2 text-sm">Your account request has been submitted. Our team will review and approve within 24 hours.</p>
          <div className="mt-6 flex flex-col gap-3">
            <div className="p-3 bg-[#fff5f8] rounded-xl border border-[#f0d6e8] text-sm text-[#6b6680]">📱 WhatsApp: {PHONE_DISPLAY}</div>
          </div>
        </Card>
      </div>
    );
  }

  if (state === 'approved') {
    return (
      <div className="page-enter min-h-[70vh] flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md p-8 text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-900 text-[#1a1127]">{t(lang, 'approved')}</h2>
          <p className="text-[#6b6680] mt-2 text-sm">Welcome, {form.name || 'Partner'}! Your account is now active. You can login to start placing inquiries.</p>
          <Button onClick={() => setPage('login')} size="lg" className="mt-6 w-full">{t(lang, 'login')}</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="page-enter max-w-lg mx-auto px-4 py-12">
      <Card className="overflow-hidden">
        {/* Small pink melting ice cream header with the word Register on it */}
        <div className="relative">
          <svg viewBox="0 0 400 110" className="block w-full h-auto" aria-hidden="true">
            <defs>
              <linearGradient id="registerDripGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e0498f" />
                <stop offset="100%" stopColor="#f58cbc" />
              </linearGradient>
            </defs>
            <path d={DRIP_PATH_SMALL} fill="url(#registerDripGradient)" />
          </svg>
          <h1 className="absolute inset-x-0 top-[10%] text-center text-2xl sm:text-3xl font-900 text-white drop-shadow-sm">{t(lang, 'register')}</h1>
        </div>

        <div className="px-8 pb-8 pt-3">
        <p className="text-sm text-[#6b6680] mb-6">Register as a distributor or retailer for Maitrichi Kulfi</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label={t(lang, 'name')} value={form.name} onChange={set('name')} placeholder="Rajesh Pawar" required />
            <Input label={t(lang, 'phone')} value={form.phone} onChange={set('phone')} placeholder="9876543210" type="tel" required />
          </div>
          <Input label={t(lang, 'email')} value={form.email} onChange={set('email')} placeholder="you@example.com" type="email" />
          <Input label={t(lang, 'password')} value={form.password} onChange={set('password')} placeholder="Min. 8 characters" type="password" required autoComplete="new-password" />
          <Input label={t(lang, 'businessName')} value={form.business} onChange={set('business')} placeholder="Your shop or company name" required />
          <Input label={t(lang, 'city')} value={form.city} onChange={set('city')} placeholder="Pune" required />
          <Select label={t(lang, 'iAm')} value={form.type} onChange={set('type')} options={[
            { value: 'Distributor', label: t(lang, 'distributor') },
            { value: 'Retailer', label: t(lang, 'retailer') },
          ]} />
          {error && <p className="text-sm text-red-600 font-600">{error}</p>}
          <Button type="submit" size="lg" className="w-full mt-2" disabled={loading}>
            {loading ? '⏳ Submitting…' : t(lang, 'register')}
          </Button>
        </form>
        <p className="text-center text-sm text-[#6b6680] mt-4">
          Already registered?{' '}
          <button onClick={() => setPage('login')} className="text-[#d63384] font-700 cursor-pointer hover:underline">{t(lang, 'login')}</button>
        </p>
        </div>
      </Card>
    </div>
  );
}


// Pink melting header used by the two password screens (same shape as the Register box)
function DripHeader({ id, title }) {
  return (
    <div className="relative">
      <svg viewBox="0 0 400 110" className="block w-full h-auto" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e0498f" />
            <stop offset="100%" stopColor="#f58cbc" />
          </linearGradient>
        </defs>
        <path d={DRIP_PATH_SMALL} fill={`url(#${id})`} />
      </svg>
      <h1 className="absolute inset-x-0 top-[10%] text-center text-2xl sm:text-3xl font-900 text-white drop-shadow-sm px-4">{title}</h1>
    </div>
  );
}

// "Forgot password?" screen: the person sends their phone number to the factory.
export function ForgotPasswordPage({ lang, setPage }) {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api('/auth/forgot', { method: 'POST', body: JSON.stringify({ phone: phone.trim() }) });
      setSent(true);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello, I forgot my password for Maitrichi Kulfi. My registered phone number is ${phone.trim()}.`,
  )}`;

  return (
    <div className="page-enter min-h-[70vh] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md overflow-hidden">
        <DripHeader id="forgotDripGradient" title={sent ? x(lang, 'sentTitle') : x(lang, 'forgotTitle')} />
        <div className="px-8 pb-8 pt-3">
          {sent ? (
            <div className="text-center">
              <p className="text-sm text-[#6b6680] mb-6">{x(lang, 'sentText')}</p>
              <a href={whatsappLink} target="_blank" rel="noreferrer">
                <Button size="lg" className="w-full" variant="outline">💬 {x(lang, 'whatsappUs')}</Button>
              </a>
              <Button onClick={() => setPage('login')} size="lg" className="mt-3 w-full">{x(lang, 'backToLogin')}</Button>
            </div>
          ) : (
            <>
              <p className="text-sm text-[#6b6680] mb-6">{x(lang, 'forgotIntro')}</p>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <Input label={t(lang, 'phone')} value={phone} onChange={setPhone} placeholder="9876543210" type="tel" required />
                {error && <p className="text-sm text-red-600 font-600">{error}</p>}
                <Button type="submit" size="lg" className="w-full mt-2" disabled={loading}>
                  {loading ? x(lang, 'sending') : x(lang, 'sendRequest')}
                </Button>
              </form>
              <div className="mt-6 text-center">
                <button onClick={() => setPage('login')} className="text-sm text-[#d63384] font-700 cursor-pointer hover:underline">{x(lang, 'backToLogin')}</button>
              </div>
            </>
          )}
        </div>
      </Card>
    </div>
  );
}

// Shown after a login with a temporary password, before anything else.
export function ChangePasswordPage({ lang, onDone, onLogout }) {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [again, setAgain] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (next !== again) { setError(x(lang, 'mismatch')); return; }
    setLoading(true);
    setError('');
    try {
      const r = await api('/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword: current, newPassword: next }),
      });
      onDone(r.user);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="page-enter min-h-[70vh] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md overflow-hidden">
        <DripHeader id="changeDripGradient" title={x(lang, 'changeTitle')} />
        <div className="px-8 pb-8 pt-3">
          <p className="text-sm text-[#6b6680] mb-6">{x(lang, 'changeIntro')}</p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input label={x(lang, 'tempPassword')} value={current} onChange={setCurrent} type="password" required autoComplete="current-password" />
            <Input label={x(lang, 'newPassword')} value={next} onChange={setNext} placeholder="Min. 8 characters" type="password" required autoComplete="new-password" />
            <Input label={x(lang, 'confirmPassword')} value={again} onChange={setAgain} type="password" required autoComplete="new-password" />
            {error && <p className="text-sm text-red-600 font-600">{error}</p>}
            <Button type="submit" size="lg" className="w-full mt-2" disabled={loading}>
              {loading ? x(lang, 'saving') : x(lang, 'savePassword')}
            </Button>
          </form>
          <div className="mt-6 text-center">
            <button onClick={onLogout} className="text-sm text-[#6b6680] font-700 cursor-pointer hover:underline">{x(lang, 'logout')}</button>
          </div>
        </div>
      </Card>
    </div>
  );
}
