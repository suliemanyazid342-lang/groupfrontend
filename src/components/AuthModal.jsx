import { useState, useEffect } from 'react';
import { X, Eye, EyeOff, Home, User, Phone, MapPin, Calendar, ChevronRight, ChevronLeft, Check, AlertCircle, Wifi, WifiOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { authAPI, tokenStore } from '../services/api';

const STEPS = ['Account', 'Personal', 'Location'];

const COUNTRIES = [
  'United States','United Kingdom','Canada','Australia','Germany','France',
  'UAE','Saudi Arabia','Egypt','Jordan','Lebanon','Morocco','India','Pakistan',
  'Turkey','Spain','Italy','Netherlands','Brazil','Japan','China','South Korea','Other',
];

const initialForm = {
  firstName: '', lastName: '', email: '', password: '', confirmPassword: '',
  phone: '', gender: '', dateOfBirth: '', age: '',
  country: '', city: '', address: '', zipCode: '',
};

function ProgressBar({ step }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-6">
      {STEPS.map((label, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-all ${
            i < step ? 'gradient-bg text-white' :
            i === step ? 'bg-indigo-600 text-white ring-4 ring-indigo-100' : 'bg-gray-100 text-gray-400'
          }`}>
            {i < step ? <Check className="w-4 h-4" /> : i + 1}
          </div>
          <span className={`text-xs font-medium hidden sm:block ${i === step ? 'text-indigo-600' : 'text-gray-400'}`}>{label}</span>
          {i < STEPS.length - 1 && <div className={`w-8 h-0.5 rounded ${i < step ? 'bg-indigo-500' : 'bg-gray-200'}`} />}
        </div>
      ))}
    </div>
  );
}

function Field({ icon: Icon, label, error, children, hint }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</label>}
      <div className="relative">
        {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none z-10" />}
        {children}
      </div>
      {error && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{error}</p>}
      {hint && !error && <p className="text-xs text-gray-400">{hint}</p>}
    </div>
  );
}

const inputCls = (error, hasIcon) =>
  `w-full ${hasIcon ? 'pl-10' : 'px-4'} pr-4 py-3 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
    error ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-indigo-400'
  }`;

function PasswordStrength({ password }) {
  if (!password) return null;
  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];
  const score = checks.filter(Boolean).length;
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['', 'bg-red-400', 'bg-yellow-400', 'bg-blue-400', 'bg-green-500'];
  return (
    <div className="space-y-1.5">
      <div className="flex gap-1">
        {[1,2,3,4].map(i => (
          <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${i <= score ? colors[score] : 'bg-gray-200'}`} />
        ))}
      </div>
      <div className="flex justify-between text-xs text-gray-400">
        <span>{labels[score]} password</span>
        <span className="text-gray-300">{checks.map((c,i) => ['8+ chars','A-Z','0-9','symbol'][i]).filter((_,i) => !checks[i]).join(', ') || '✓ All checks passed'}</span>
      </div>
    </div>
  );
}

export default function AuthModal() {
  const { authModal, setAuthModal, setUser, showToast, setAuthLoading } = useApp();
  const [tab, setTab] = useState('login');
  const [step, setStep] = useState(0);
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);

  useEffect(() => {
    if (authModal) { setTab(authModal); setStep(0); setForm(initialForm); setErrors({}); setApiError(''); }
  }, [authModal]);

  if (!authModal) return null;

  const set = (key, val) => {
    setApiError('');
    setForm(f => {
      const next = { ...f, [key]: val };
      if (key === 'dateOfBirth' && val) {
        const age = Math.floor((Date.now() - new Date(val)) / (365.25 * 24 * 60 * 60 * 1000));
        next.age = age > 0 && age < 120 ? String(age) : '';
      }
      return next;
    });
    if (errors[key]) setErrors(e => ({ ...e, [key]: '' }));
  };

  const validateStep = () => {
    const e = {};
    if (step === 0) {
      if (!form.firstName.trim()) e.firstName = 'Required';
      if (!form.lastName.trim()) e.lastName = 'Required';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email address';
      if (form.password.length < 8) e.password = 'Minimum 8 characters';
      if (!/(?=.*[A-Z])/.test(form.password)) e.password = 'Must include an uppercase letter';
      if (!/(?=.*\d)/.test(form.password)) e.password = 'Must include a number';
      if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    }
    if (step === 1) {
      if (!form.phone.match(/^\+?[\d\s\-()\\.]{7,20}$/)) e.phone = 'Invalid phone number';
      if (!form.gender) e.gender = 'Please select a gender';
      if (!form.dateOfBirth) e.dateOfBirth = 'Required';
      else {
        const age = Math.floor((Date.now() - new Date(form.dateOfBirth)) / (365.25 * 24 * 60 * 60 * 1000));
        if (age < 18) e.dateOfBirth = 'Must be 18 years or older';
        if (age > 120) e.dateOfBirth = 'Invalid date of birth';
      }
    }
    if (step === 2) {
      if (!form.country) e.country = 'Please select a country';
      if (!form.city.trim()) e.city = 'City is required';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => { if (validateStep()) setStep(s => s + 1); };
  const handleBack = () => { setStep(s => s - 1); setApiError(''); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (tab === 'signup' && !validateStep()) return;
    if (!isOnline) { setApiError('No internet connection. Please check your network.'); return; }

    setLoading(true);
    setAuthLoading(true);
    setApiError('');

    try {
      let result;
      if (tab === 'login') {
        result = await authAPI.login(form.email, form.password);
      } else {
        result = await authAPI.register({
          firstName: form.firstName, lastName: form.lastName,
          email: form.email, password: form.password,
          phone: form.phone, gender: form.gender,
          dateOfBirth: form.dateOfBirth, country: form.country,
          city: form.city, address: form.address, zipCode: form.zipCode,
        });
      }

      tokenStore.set(result.accessToken, result.refreshToken);
      setUser(result.user);
      setAuthModal(null);
      showToast(
        tab === 'login'
          ? `Welcome back, ${result.user.firstName}! 👋`
          : `Account created! Welcome, ${result.user.firstName}! 🎉`,
        'success'
      );
    } catch (err) {
      if (err.details) {
        const fieldErrors = {};
        err.details.forEach(d => {
          const field = d.path?.[0];
          if (field) fieldErrors[field] = d.msg;
        });
        if (Object.keys(fieldErrors).length) { setErrors(fieldErrors); }
        else setApiError(err.message);
      } else {
        setApiError(err.message || 'Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
      setAuthLoading(false);
    }
  };

  const switchTab = (t) => { setTab(t); setStep(0); setForm(initialForm); setErrors({}); setApiError(''); };

  const eyeBtn = (show, toggle) => (
    <button type="button" onClick={toggle}
      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
      {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(10px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) setAuthModal(null); }}>
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden max-h-[95vh] flex flex-col">

        {/* Header */}
        <div className="hero-bg p-6 text-center relative flex-shrink-0">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-600/30 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-600/30 rounded-full blur-2xl" />
          </div>
          <div className="relative z-10">
            <div className="w-12 h-12 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-xl">
              <Home className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-xl font-black text-white">
              {tab === 'login' ? 'Welcome Back' : ['Create Account', 'Personal Info', 'Your Location'][step]}
            </h2>
            <p className="text-white/60 text-xs mt-1">
              {tab === 'login' ? 'Sign in to your NestFinder account' : `Step ${step + 1} of ${STEPS.length} — ${STEPS[step]}`}
            </p>
          </div>
          <button onClick={() => setAuthModal(null)}
            className="absolute top-4 right-4 w-8 h-8 glass rounded-full flex items-center justify-center text-white/70 hover:text-white transition-colors">
            <X className="w-4 h-4" />
          </button>
          {/* Offline badge */}
          {!isOnline && (
            <div className="absolute top-4 left-4 flex items-center gap-1 bg-red-500/90 text-white text-xs px-2 py-1 rounded-full">
              <WifiOff className="w-3 h-3" /> Offline
            </div>
          )}
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 p-6">
          {/* Tabs */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-5">
            {['login', 'signup'].map(t => (
              <button key={t} onClick={() => switchTab(t)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-semibold capitalize transition-all ${
                  tab === t ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}>
                {t === 'login' ? 'Login' : 'Sign Up'}
              </button>
            ))}
          </div>

          {tab === 'signup' && <ProgressBar step={step} />}

          {/* API Error Banner */}
          {apiError && (
            <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-4 text-sm">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* ── LOGIN ── */}
            {tab === 'login' && (
              <>
                <Field icon={User} label="Email Address" error={errors.email}>
                  <input type="email" placeholder="your@email.com" required value={form.email}
                    onChange={e => set('email', e.target.value)} className={inputCls(errors.email, true)} />
                </Field>
                <Field label="Password" error={errors.password}>
                  <input type={showPass ? 'text' : 'password'} placeholder="••••••••" required
                    value={form.password} onChange={e => set('password', e.target.value)}
                    className={`${inputCls(errors.password, false)} pr-12`} />
                  {eyeBtn(showPass, () => setShowPass(v => !v))}
                </Field>
                <div className="text-right -mt-1">
                  <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">Forgot password?</a>
                </div>
              </>
            )}

            {/* ── SIGNUP STEP 0 — Account ── */}
            {tab === 'signup' && step === 0 && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="First Name" error={errors.firstName}>
                    <input type="text" placeholder="John" required value={form.firstName}
                      onChange={e => set('firstName', e.target.value)} className={inputCls(errors.firstName, false)} />
                  </Field>
                  <Field label="Last Name" error={errors.lastName}>
                    <input type="text" placeholder="Doe" required value={form.lastName}
                      onChange={e => set('lastName', e.target.value)} className={inputCls(errors.lastName, false)} />
                  </Field>
                </div>
                <Field icon={User} label="Email Address" error={errors.email}>
                  <input type="email" placeholder="your@email.com" required value={form.email}
                    onChange={e => set('email', e.target.value)} className={inputCls(errors.email, true)} />
                </Field>
                <Field label="Password" error={errors.password}>
                  <input type={showPass ? 'text' : 'password'} placeholder="Min 8 characters" required
                    value={form.password} onChange={e => set('password', e.target.value)}
                    className={`${inputCls(errors.password, false)} pr-12`} />
                  {eyeBtn(showPass, () => setShowPass(v => !v))}
                </Field>
                <PasswordStrength password={form.password} />
                <Field label="Confirm Password" error={errors.confirmPassword}>
                  <input type={showConfirm ? 'text' : 'password'} placeholder="Repeat password" required
                    value={form.confirmPassword} onChange={e => set('confirmPassword', e.target.value)}
                    className={`${inputCls(errors.confirmPassword, false)} pr-12`} />
                  {eyeBtn(showConfirm, () => setShowConfirm(v => !v))}
                </Field>
              </>
            )}

            {/* ── SIGNUP STEP 1 — Personal ── */}
            {tab === 'signup' && step === 1 && (
              <>
                <Field icon={Phone} label="Phone Number" error={errors.phone} hint="Include country code e.g. +1 234 567 8900">
                  <input type="tel" placeholder="+1 234 567 8900" required value={form.phone}
                    onChange={e => set('phone', e.target.value)} className={inputCls(errors.phone, true)} />
                </Field>
                <Field icon={User} label="Gender" error={errors.gender}>
                  <select required value={form.gender} onChange={e => set('gender', e.target.value)}
                    className={`${inputCls(errors.gender, true)} appearance-none ${!form.gender ? 'text-gray-400' : 'text-gray-800'}`}>
                    <option value="" disabled>Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="non-binary">Non-binary</option>
                    <option value="prefer-not">Prefer not to say</option>
                  </select>
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field icon={Calendar} label="Date of Birth" error={errors.dateOfBirth}>
                    <input type="date" required value={form.dateOfBirth}
                      max={new Date(Date.now() - 18 * 365.25 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                      onChange={e => set('dateOfBirth', e.target.value)} className={inputCls(errors.dateOfBirth, true)} />
                  </Field>
                  <Field label="Age" hint="Auto-calculated">
                    <input type="text" readOnly value={form.age ? `${form.age} years` : ''}
                      placeholder="Auto" className="w-full px-4 py-3 border border-gray-100 rounded-xl text-sm bg-gray-50 text-gray-500 cursor-not-allowed" />
                  </Field>
                </div>
              </>
            )}

            {/* ── SIGNUP STEP 2 — Location ── */}
            {tab === 'signup' && step === 2 && (
              <>
                <Field icon={MapPin} label="Country" error={errors.country}>
                  <select required value={form.country} onChange={e => set('country', e.target.value)}
                    className={`${inputCls(errors.country, true)} appearance-none ${!form.country ? 'text-gray-400' : 'text-gray-800'}`}>
                    <option value="" disabled>Select country</option>
                    {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </Field>
                <Field icon={MapPin} label="City" error={errors.city}>
                  <input type="text" placeholder="New York" required value={form.city}
                    onChange={e => set('city', e.target.value)} className={inputCls(errors.city, true)} />
                </Field>
                <Field label="Street Address" error={errors.address}>
                  <input type="text" placeholder="123 Main St, Apt 4B" value={form.address}
                    onChange={e => set('address', e.target.value)} className={inputCls(errors.address, false)} />
                </Field>
                <Field label="ZIP / Postal Code" error={errors.zipCode}>
                  <input type="text" placeholder="10001" value={form.zipCode}
                    onChange={e => set('zipCode', e.target.value)} className={inputCls(errors.zipCode, false)} />
                </Field>

                {/* Summary */}
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-4 border border-indigo-100">
                  <p className="text-xs font-bold text-indigo-700 mb-3 uppercase tracking-wide flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5" /> Account Summary
                  </p>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                    {[
                      ['Name', `${form.firstName} ${form.lastName}`],
                      ['Email', form.email],
                      ['Phone', form.phone],
                      ['Gender', form.gender],
                      ['Age', form.age ? `${form.age} yrs` : '—'],
                      ['DOB', form.dateOfBirth || '—'],
                    ].map(([k, v]) => (
                      <><span key={k} className="text-gray-400">{k}</span><span className="font-medium text-gray-700 truncate">{v}</span></>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-1">
              {tab === 'signup' && step > 0 && (
                <button type="button" onClick={handleBack}
                  className="flex items-center gap-1 px-5 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-all">
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
              )}
              {tab === 'signup' && step < STEPS.length - 1 ? (
                <button type="button" onClick={handleNext}
                  className="flex-1 flex items-center justify-center gap-2 py-3 gradient-bg text-white rounded-xl font-bold text-sm hover:opacity-90 hover:scale-[1.02] transition-all shadow-lg shadow-indigo-200">
                  Continue <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button type="submit" disabled={loading || !isOnline}
                  className="flex-1 flex items-center justify-center gap-2 py-3 gradient-bg text-white rounded-xl font-bold text-sm hover:opacity-90 hover:scale-[1.02] transition-all shadow-lg shadow-indigo-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100">
                  {loading ? (
                    <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    {tab === 'login' ? 'Signing in...' : 'Creating account...'}</>
                  ) : !isOnline ? (
                    <><WifiOff className="w-4 h-4" /> No Connection</>
                  ) : (
                    <>{tab === 'login' ? 'Login to NestFinder' : 'Create Free Account'} <Check className="w-4 h-4" /></>
                  )}
                </button>
              )}
            </div>
          </form>

          <p className="text-center text-sm text-gray-500 mt-4">
            {tab === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button onClick={() => switchTab(tab === 'login' ? 'signup' : 'login')}
              className="text-indigo-600 font-semibold hover:text-indigo-700 transition-colors">
              {tab === 'login' ? 'Sign Up Free' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
