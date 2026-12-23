import {memo, useMemo, useState, type FormEvent} from 'react';
import {ArrowUp, CheckCircle2, Loader2, RotateCcw} from 'lucide-react';
import {NEIGHBORHOODS, QUOTE_ADDONS, SURFACE_TO_LABEL} from '../data/content';
import {calculateEstimate, type CalculatorState} from './QuoteCalculator';
import {AnimatedNumber} from './AnimatedNumber';

const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxYQA93UVa3J4WKmYRAnkLOxXS_GPJanwZEojUHPGdJLBzd74y28srJNqzd7AV1Bz-2/exec';

interface QuoteFormProps {
  calculatorState: CalculatorState;
  lockedEstimate: number | null;
}

interface FormErrors {
  service?: string;
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
}

interface SubmittedSummary {
  orderId: string;
  drivewayAndSize: string;
  preferredWindow: string;
  basePrice: string;
  optionalExtras: string;
  estimatedTotal: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
}

export const QuoteForm = memo(function QuoteForm({calculatorState}: QuoteFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [windowPref, setWindowPref] = useState('Weekday morning');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedSummary | null>(null);

  const hasService = calculatorState.surfaceId !== null;
  const estimate = useMemo(() => calculateEstimate(calculatorState), [calculatorState]);
  const displayTotal = hasService ? estimate.total : 0;

  const selectedAddonsText = useMemo(
    () =>
      calculatorState.addons
        .map((id) => QUOTE_ADDONS.find((a) => a.id === id)?.label)
        .filter((label): label is string => Boolean(label))
        .join(', '),
    [calculatorState.addons]
  );

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!hasService) {
      next.service = 'Please pick a driveway type in the Instant Estimator above first';
    }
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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0 || !calculatorState.surfaceId) return;

    const orderId = `Ref CW-${Math.floor(1000 + Math.random() * 9000)}`;
    const drivewayAndSize = `${SURFACE_TO_LABEL[calculatorState.surfaceId]} · ${calculatorState.sqft.toLocaleString()} sq ft`;
    const basePrice = `~$${estimate.baseWash}`;
    const estimatedTotal = `~$${displayTotal}`;
    const optionalExtras = selectedAddonsText || 'None';

    const payload = {
      orderId,
      fullName: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      drivewayAndSize,
      preferredWindow: windowPref,
      basePrice,
      optionalExtras,
      estimatedTotal,
      notes: notes.trim(),
      address: address.trim(),
    };

    setIsSubmitting(true);
    try {
      const response = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setSubmitted({
        orderId,
        drivewayAndSize,
        preferredWindow: windowPref,
        basePrice,
        optionalExtras,
        estimatedTotal,
        phone: payload.phone,
        email: payload.email,
        address: payload.address,
        notes: payload.notes,
      });
    } catch {
      setSubmitError(
        'Could not send your quote request right now. Please check your connection and try again, or call (503) 555-0188'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setSubmitError(null);
    setName('');
    setEmail('');
    setPhone('');
    setAddress('');
    setNotes('');
    setErrors({});
  };

  if (submitted) {
    return (
      <div className="rounded-2xl sm:rounded-3xl bg-[#FFFFFF] border border-[#CFD9DC] p-6 sm:p-10">
        <div className="flex items-start gap-3.5 sm:gap-4">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#1F4A52] text-[#F6F8F8] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" strokeWidth={2} />
          </div>
          <div className="space-y-3 min-w-0 flex-1">
            <p className="text-xs font-mono text-[#2F6F78]">
              Quote Request Sent · {submitted.orderId}
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#0D1F23]">
              Thanks, {name.trim().split(' ')[0]} — your quote request is confirmed
            </h3>
            <p className="text-sm text-[#3E555E] leading-relaxed max-w-lg">
              Our owner reviews satellite sizing and emails a flat-rate confirmation within 2 business hours
            </p>
            <div className="pt-4 mt-4 border-t border-[#CFD9DC] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#3E555E]">
              <div>
                <span className="block font-mono text-[#0D1F23]">Driveway &amp; Size</span>
                <span>{submitted.drivewayAndSize}</span>
              </div>
              <div>
                <span className="block font-mono text-[#0D1F23]">Preferred Window</span>
                <span>{submitted.preferredWindow}</span>
              </div>
              <div>
                <span className="block font-mono text-[#0D1F23]">Price Without Add-Ons</span>
                <span className="tabular-nums">{submitted.basePrice}</span>
              </div>
              <div>
                <span className="block font-mono text-[#0D1F23]">Estimated Total</span>
                <span className="tabular-nums font-semibold text-[#0D1F23]">
                  {submitted.estimatedTotal}
                </span>
              </div>
              <div>
                <span className="block font-mono text-[#0D1F23]">Optional Extras</span>
                <span>{submitted.optionalExtras}</span>
              </div>
              <div>
                <span className="block font-mono text-[#0D1F23]">Contact</span>
                <span>
                  {submitted.phone} · {submitted.email}
                </span>
              </div>
              <div className="sm:col-span-2">
                <span className="block font-mono text-[#0D1F23]">Address</span>
                <span>{submitted.address}</span>
              </div>
              {submitted.notes && (
                <div className="sm:col-span-2">
                  <span className="block font-mono text-[#0D1F23]">Notes</span>
                  <span>{submitted.notes}</span>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#1F4A52] underline underline-offset-4 cursor-pointer"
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
      className="rounded-2xl sm:rounded-3xl bg-[#FFFFFF] border border-[#CFD9DC] p-5 sm:p-9 space-y-4 sm:space-y-5 shadow-[0_8px_30px_rgba(13,31,35,0.04)]"
    >
      {/* Pre-filled summary strip synced live with Instant Estimator */}
      <div className="pb-3.5 sm:pb-4 border-b border-[#CFD9DC] flex flex-wrap items-center justify-between gap-2 text-xs text-[#3E555E]">
        {hasService && calculatorState.surfaceId ? (
          <>
            <span>
              Selected:{' '}
              <strong className="font-semibold text-[#0D1F23]">
                {SURFACE_TO_LABEL[calculatorState.surfaceId]}
              </strong>{' '}
              ·{' '}
              <span className="font-mono tabular-nums">
                {calculatorState.sqft.toLocaleString()} sq ft
              </span>
              {selectedAddonsText ? ` · ${selectedAddonsText}` : ''}
            </span>
            <span className="font-mono tabular-nums text-[#1F4A52] font-semibold">
              Est. ~<AnimatedNumber value={displayTotal} prefix="$" />
            </span>
          </>
        ) : (
          <div className="w-full flex flex-wrap items-center justify-between gap-2">
            <span className="text-[#3E555E]">
              No service picked yet — select your driveway type above
            </span>
            <a
              href="#calculator"
              className="inline-flex items-center gap-1 font-semibold text-[#1F4A52] hover:text-[#0D1F23] underline underline-offset-4 whitespace-nowrap"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              Go to Estimator
            </a>
          </div>
        )}
      </div>
      {errors.service && <p className="text-xs font-medium text-[#9E2A2B]">{errors.service}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
        <div>
          <label htmlFor="q-name" className="block text-xs font-semibold text-[#0D1F23] mb-1.5">
            Full name
          </label>
          <input
            id="q-name"
            type="text"
            autoComplete="name"
            disabled={isSubmitting}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Rachel Bennett"
            aria-invalid={Boolean(errors.name)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8F8] border border-[#CFD9DC] text-sm text-[#0D1F23] placeholder:text-[#748B92] focus:bg-[#FFFFFF] focus:border-[#2F6F78] focus:outline-none transition-colors disabled:opacity-60"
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
            disabled={isSubmitting}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(503) 555-0194"
            aria-invalid={Boolean(errors.phone)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8F8] border border-[#CFD9DC] text-sm text-[#0D1F23] placeholder:text-[#748B92] focus:bg-[#FFFFFF] focus:border-[#2F6F78] focus:outline-none transition-colors disabled:opacity-60"
          />
          {errors.phone && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
        <div>
          <label htmlFor="q-email" className="block text-xs font-semibold text-[#0D1F23] mb-1.5">
            Email address
          </label>
          <input
            id="q-email"
            type="email"
            autoComplete="email"
            disabled={isSubmitting}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="rachel@example.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8F8] border border-[#CFD9DC] text-sm text-[#0D1F23] placeholder:text-[#748B92] focus:bg-[#FFFFFF] focus:border-[#2F6F78] focus:outline-none transition-colors disabled:opacity-60"
          />
          {errors.email && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="q-window" className="block text-xs font-semibold text-[#0D1F23] mb-1.5">
            Preferred schedule
          </label>
          <select
            id="q-window"
            disabled={isSubmitting}
            value={windowPref}
            onChange={(e) => setWindowPref(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8F8] border border-[#CFD9DC] text-sm text-[#0D1F23] focus:bg-[#FFFFFF] focus:border-[#2F6F78] focus:outline-none transition-colors disabled:opacity-60"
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
          disabled={isSubmitting}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="412 Cedar Crest Dr, Lake Oswego 97034"
          aria-invalid={Boolean(errors.address)}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8F8] border border-[#CFD9DC] text-sm text-[#0D1F23] placeholder:text-[#748B92] focus:bg-[#FFFFFF] focus:border-[#2F6F78] focus:outline-none transition-colors disabled:opacity-60"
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
          disabled={isSubmitting}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Oil spot near left bay, retaining wall, or gate code note..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8F8] border border-[#CFD9DC] text-sm text-[#0D1F23] placeholder:text-[#748B92] focus:bg-[#FFFFFF] focus:border-[#2F6F78] focus:outline-none transition-colors resize-none disabled:opacity-60"
        />
      </div>

      {submitError && (
        <p role="alert" className="text-xs font-medium text-[#9E2A2B]">
          {submitError}
        </p>
      )}

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          type="submit"
          disabled={!hasService || isSubmitting}
          className={`inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full text-sm font-semibold transition-colors duration-150 whitespace-nowrap ${
            hasService && !isSubmitting
              ? 'bg-[#0D1F23] text-[#F6F8F8] hover:bg-[#1F4A52] cursor-pointer'
              : 'bg-[#D3DDE0] text-[#5B7279] cursor-not-allowed'
          }`}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending Request...
            </>
          ) : hasService ? (
            <>
              Send Quote Request (~<AnimatedNumber value={displayTotal} prefix="$" />)
            </>
          ) : (
            'Select a Service Above First'
          )}
        </button>
        <span className="text-[11px] sm:text-xs text-[#3E555E]">
          {NEIGHBORHOODS.slice(0, 4).join(' · ')}
        </span>
      </div>
    </form>
  );
});
