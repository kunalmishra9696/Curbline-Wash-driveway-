import {useState, type FormEvent} from 'react';
import {CheckCircle2, RotateCcw} from 'lucide-react';
import {NEIGHBORHOODS, QUOTE_ADDONS, SURFACE_TO_LABEL} from '../data/content';
import type {CalculatorState} from './QuoteCalculator';

interface QuoteFormProps {
  calculatorState: CalculatorState;
  lockedEstimate: number | null;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
}

export function QuoteForm({calculatorState, lockedEstimate}: QuoteFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [windowPref, setWindowPref] = useState('Weekday morning');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const selectedAddonsText = calculatorState.addons
    .map((id) => QUOTE_ADDONS.find((a) => a.id === id)?.label)
    .filter(Boolean)
    .join(', ');

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your full name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) next.phone = 'Please enter a 10-digit phone number';
    if (address.trim().length < 5) {
      next.address = 'Please share your street address or neighborhood & ZIP';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const code = `CW-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setName('');
    setEmail('');
    setPhone('');
    setAddress('');
    setNotes('');
    setErrors({});
  };

  if (submittedRef) {
    return (
      <div className="rounded-3xl bg-[#FFFFFF] border border-[#CFD9DC] p-8 sm:p-10">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-full bg-[#1F4A52] text-[#F6F8F8] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" strokeWidth={2} />
          </div>
          <div className="space-y-3">
            <p className="text-xs font-mono text-[#2F6F78]">
              Quote Request Received · Ref {submittedRef}
            </p>
            <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#0D1F23]">
              Thanks, {name.trim().split(' ')[0]} — your written quote is queued
            </h3>
            <p className="text-sm text-[#3E555E] leading-relaxed max-w-lg">
              You pay $0 today. Our owner reviews satellite sizing and emails a flat-rate proposal within 2 business hours
            </p>
            <div className="pt-4 mt-4 border-t border-[#CFD9DC] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#3E555E]">
              <div>
                <span className="block font-mono text-[#0D1F23]">Surface &amp; Size</span>
                <span>
                  {SURFACE_TO_LABEL[calculatorState.surfaceId]} · {calculatorState.sqft.toLocaleString()} sq ft
                </span>
              </div>
              <div>
                <span className="block font-mono text-[#0D1F23]">Preferred Window</span>
                <span>{windowPref}</span>
              </div>
              {lockedEstimate !== null && (
                <div>
                  <span className="block font-mono text-[#0D1F23]">Calculator Estimate</span>
                  <span className="tabular-nums">Around ${lockedEstimate}</span>
                </div>
              )}
              <div>
                <span className="block font-mono text-[#0D1F23]">Contact</span>
                <span>{phone} · {email}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#1F4A52] underline underline-offset-4 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Submit another property
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-[#FFFFFF] border border-[#CFD9DC] p-6 sm:p-9 space-y-5 shadow-[0_8px_30px_rgba(13,31,35,0.04)]"
    >
      {/* Pre-filled summary strip synced with calculator */}
      <div className="pb-4 border-b border-[#CFD9DC] flex flex-wrap items-center justify-between gap-2 text-xs text-[#3E555E]">
        <span>
          Scope:{' '}
          <strong className="font-semibold text-[#0D1F23]">
            {SURFACE_TO_LABEL[calculatorState.surfaceId]}
          </strong>{' '}
          ·{' '}
          <span className="font-mono tabular-nums">
            {calculatorState.sqft.toLocaleString()} sq ft
          </span>
          {selectedAddonsText ? ` · ${selectedAddonsText}` : ''}
        </span>
        {lockedEstimate !== null && (
          <span className="font-mono tabular-nums text-[#1F4A52] font-semibold">
            Est. ~${lockedEstimate}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="q-name" className="block text-xs font-semibold text-[#0D1F23] mb-1.5">
            Full name
          </label>
          <input
            id="q-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Rachel Bennett"
            aria-invalid={Boolean(errors.name)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8F8] border border-[#CFD9DC] text-sm text-[#0D1F23] placeholder:text-[#748B92] focus:bg-[#FFFFFF] focus:border-[#2F6F78] focus:outline-none transition-colors"
          />
          {errors.name && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="q-phone" className="block text-xs font-semibold text-[#0D1F23] mb-1.5">
            Phone number
          </label>
          <input
            id="q-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(503) 555-0194"
            aria-invalid={Boolean(errors.phone)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8F8] border border-[#CFD9DC] text-sm text-[#0D1F23] placeholder:text-[#748B92] focus:bg-[#FFFFFF] focus:border-[#2F6F78] focus:outline-none transition-colors"
          />
          {errors.phone && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="q-email" className="block text-xs font-semibold text-[#0D1F23] mb-1.5">
            Email address
          </label>
          <input
            id="q-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="rachel@example.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8F8] border border-[#CFD9DC] text-sm text-[#0D1F23] placeholder:text-[#748B92] focus:bg-[#FFFFFF] focus:border-[#2F6F78] focus:outline-none transition-colors"
          />
          {errors.email && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="q-window" className="block text-xs font-semibold text-[#0D1F23] mb-1.5">
            Preferred schedule
          </label>
          <select
            id="q-window"
            value={windowPref}
            onChange={(e) => setWindowPref(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8F8] border border-[#CFD9DC] text-sm text-[#0D1F23] focus:bg-[#FFFFFF] focus:border-[#2F6F78] focus:outline-none transition-colors"
          >
            <option>Weekday morning</option>
            <option>Weekday afternoon</option>
            <option>Saturday slot</option>
            <option>First available date</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="q-address" className="block text-xs font-semibold text-[#0D1F23] mb-1.5">
          Street address or neighborhood &amp; ZIP
        </label>
        <input
          id="q-address"
          type="text"
          autoComplete="street-address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="412 Cedar Crest Dr, Lake Oswego 97034"
          aria-invalid={Boolean(errors.address)}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8F8] border border-[#CFD9DC] text-sm text-[#0D1F23] placeholder:text-[#748B92] focus:bg-[#FFFFFF] focus:border-[#2F6F78] focus:outline-none transition-colors"
        />
        {errors.address && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.address}</p>}
      </div>

      <div>
        <label htmlFor="q-notes" className="block text-xs font-semibold text-[#0D1F23] mb-1.5">
          Custom request or stain notes (optional)
        </label>
        <textarea
          id="q-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Oil spot near left bay, retaining wall, or gate code note..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8F8] border border-[#CFD9DC] text-sm text-[#0D1F23] placeholder:text-[#748B92] focus:bg-[#FFFFFF] focus:border-[#2F6F78] focus:outline-none transition-colors resize-none"
        />
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#0D1F23] text-[#F6F8F8] text-sm font-semibold hover:bg-[#1F4A52] transition-colors duration-150 cursor-pointer whitespace-nowrap"
        >
          Send Quote Request ($0 Today)
        </button>
        <span className="text-xs text-[#3E555E]">
          {NEIGHBORHOODS.slice(0, 4).join(' · ')}
        </span>
      </div>
    </form>
  );
}
