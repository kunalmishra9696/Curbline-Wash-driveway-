import {memo, useMemo} from 'react';
import {ArrowDownRight, Check, RotateCcw} from 'lucide-react';
import {
  QUOTE_ADDONS,
  STANDARD_INCLUDES,
  SURFACE_OPTIONS,
  type QuoteAddon,
  type SurfacePricing,
} from '../data/content';
import {AnimatedNumber} from './AnimatedNumber';

export interface CalculatorState {
  surfaceId: SurfacePricing['id'] | null;
  sqft: number;
  addons: QuoteAddon['id'][];
}

interface QuoteCalculatorProps {
  value: CalculatorState;
  onChange: (next: CalculatorState) => void;
  onLockEstimate: (total: number) => void;
}

export function calculateEstimate(state: CalculatorState) {
  if (!state.surfaceId) {
    return {
      surface: null,
      baseWash: 0,
      addonTotal: 0,
      total: 0,
      low: 0,
      high: 0,
      lineItems: [] as {label: string; amount: number}[],
      estHours: 0,
    };
  }

  const surface = SURFACE_OPTIONS.find((s) => s.id === state.surfaceId) ?? null;
  if (!surface) {
    return {
      surface: null,
      baseWash: 0,
      addonTotal: 0,
      total: 0,
      low: 0,
      high: 0,
      lineItems: [] as {label: string; amount: number}[],
      estHours: 0,
    };
  }

  const baseWash = Math.max(surface.minCharge, Math.round(state.sqft * surface.ratePerSqFt));

  let addonTotal = 0;
  const lineItems: {label: string; amount: number}[] = [
    {label: `${surface.label} (${state.sqft.toLocaleString()} sq ft)`, amount: baseWash},
  ];

  for (const addonId of state.addons) {
    const addon = QUOTE_ADDONS.find((a) => a.id === addonId);
    if (!addon) continue;
    const cost = addon.flatFee ?? Math.round((addon.perSqFt ?? 0) * state.sqft);
    addonTotal += cost;
    lineItems.push({label: addon.label, amount: cost});
  }

  const total = baseWash + addonTotal;
  const low = Math.round((total * 0.94) / 5) * 5;
  const high = Math.round((total * 1.06) / 5) * 5;
  const estHours = Math.max(1.5, Math.round(((state.sqft / 550) + state.addons.length * 0.45) * 2) / 2);

  return {surface, baseWash, addonTotal, total, low, high, lineItems, estHours};
}

export const QuoteCalculator = memo(function QuoteCalculator({
  value,
  onChange,
  onLockEstimate,
}: QuoteCalculatorProps) {
  const result = useMemo(() => calculateEstimate(value), [value]);
  const hasService = result.surface !== null;

  const toggleAddon = (id: QuoteAddon['id']) => {
    const exists = value.addons.includes(id);
    const nextAddons = exists
      ? value.addons.filter((item) => item !== id)
      : [...value.addons, id];
    onChange({...value, addons: nextAddons});
  };

  const handleReset = () => {
    onChange({surfaceId: null, sqft: 800, addons: []});
  };

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="w-full bg-[#0D1F23] text-[#F6F8F8] py-12 sm:py-16 lg:py-22 px-4 sm:px-8 lg:px-12 scroll-mt-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Left simple step-by-step controls */}
        <div className="lg:col-span-7 space-y-6 sm:space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] sm:text-xs font-mono text-[#9ABDC2] mb-1.5">
                Instant Estimator
              </p>
              <h2
                id="calculator-heading"
                className="text-[1.6rem] sm:text-[2.1rem] lg:text-[clamp(2rem,2.9vw,2.75rem)] leading-[1.08] tracking-[-0.03em] font-semibold text-[#F6F8F8]"
              >
                Get your quick price
              </h2>
            </div>
            {(hasService || value.addons.length > 0) && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9ABDC2] hover:text-[#F6F8F8] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset to $0
              </button>
            )}
          </div>

          {/* Step 1: Plain-English Driveway Type */}
          <fieldset>
            <legend className="text-xs font-mono text-[#9ABDC2] mb-2.5">
              1. What is your driveway made of?
            </legend>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              {SURFACE_OPTIONS.map((option) => {
                const selected = value.surfaceId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onChange({...value, surfaceId: option.id})}
                    aria-pressed={selected}
                    className={`p-3.5 sm:p-4 rounded-xl text-left border transition-colors duration-150 cursor-pointer ${
                      selected
                        ? 'bg-[#F6F8F8] text-[#0D1F23] border-[#F6F8F8] shadow-sm'
                        : 'bg-[#152D33] text-[#E1EAEC] border-[#26424A] hover:border-[#7B9FA6]'
                    }`}
                  >
                    <span className="block text-[13px] sm:text-sm font-semibold leading-tight">
                      {option.label}
                    </span>
                    <span
                      className={`block text-[11px] sm:text-xs mt-1 leading-snug ${
                        selected ? 'text-[#3E555E]' : 'text-[#A8C2C6]'
                      }`}
                    >
                      {option.shortDesc}
                    </span>
                  </button>
                );
              })}
            </div>
            {result.surface && (
              <p className="text-xs text-[#9ABDC2] mt-2.5">{result.surface.summary}</p>
            )}
          </fieldset>

          {/* Step 2: Easy Driveway Size Slider */}
          <div>
            <div className="flex items-baseline justify-between gap-3 mb-2.5">
              <label htmlFor="sqft-slider" className="text-xs font-mono text-[#9ABDC2]">
                2. How big is your driveway?
              </label>
              <span className="font-mono tabular-nums text-sm sm:text-lg font-medium text-[#F6F8F8] shrink-0">
                {value.sqft.toLocaleString()} sq ft
              </span>
            </div>
            <input
              id="sqft-slider"
              type="range"
              min={400}
              max={3200}
              step={50}
              value={value.sqft}
              onChange={(e) => onChange({...value, sqft: Number(e.target.value)})}
              className="slate-range w-full cursor-pointer"
            />
            <div className="flex justify-between text-[10px] sm:text-[11px] font-mono tabular-nums text-[#84A4AA] mt-2">
              <span>Small (2 cars)</span>
              <span>Medium</span>
              <span>Large</span>
              <span>Extra Large</span>
            </div>
          </div>

          {/* Step 3: Clear Optional Extras */}
          <fieldset>
            <legend className="text-xs font-mono text-[#9ABDC2] mb-2.5">
              3. Optional extras (tap any to add)
            </legend>
            <div className="space-y-2">
              {QUOTE_ADDONS.map((addon) => {
                const checked = value.addons.includes(addon.id);
                const displayPrice = addon.flatFee
                  ? `+$${addon.flatFee}`
                  : `+$${Math.round((addon.perSqFt ?? 0) * value.sqft)}`;
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    aria-pressed={checked}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 sm:px-4 sm:py-3.5 rounded-xl border text-left transition-colors duration-150 cursor-pointer ${
                      checked
                        ? 'bg-[#1F4A52] border-[#8FB4BA] text-[#F6F8F8]'
                        : 'bg-[#13262B] border-[#26424A] text-[#DCE6E8] hover:border-[#5D828A]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                      <span
                        className={`mt-0.5 w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                          checked
                            ? 'bg-[#F6F8F8] border-[#F6F8F8] text-[#0D1F23]'
                            : 'border-[#5A7B82] text-transparent'
                        }`}
                      >
                        <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" strokeWidth={2.5} />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[13px] sm:text-sm font-semibold leading-tight">
                          {addon.label}
                        </span>
                        <span className="block text-[11px] sm:text-xs text-[#ABC5C9] mt-0.5 leading-snug">
                          {addon.description}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono tabular-nums text-xs sm:text-sm text-[#F6F8F8] shrink-0">
                      {displayPrice}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* Right live estimate panel with animated counting price */}
        <div className="lg:col-span-5 rounded-2xl bg-[#152D33] border border-[#2B4B53] p-5 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-mono text-[#9ABDC2] mb-1.5">Your Estimated Price</p>
            <div className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F6F8F8] flex items-baseline gap-1.5">
              <AnimatedNumber value={result.total} prefix="$" />
              {hasService && (
                <span className="text-xs sm:text-sm font-mono font-normal text-[#9ABDC2]">
                  est. total
                </span>
              )}
            </div>

            {hasService ? (
              <p className="text-xs text-[#B9D0D4] mt-2">
                Range: ${result.low}–${result.high} · About {result.estHours} hrs on site
              </p>
            ) : (
              <p className="text-xs text-[#9ABDC2] mt-2">
                Tap a driveway type in Step 1 to calculate your price
              </p>
            )}

            {/* Live Breakdown */}
            {result.lineItems.length > 0 && (
              <div className="mt-5 pt-4 border-t border-[#2B4B53] space-y-2.5">
                {result.lineItems.map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                    <span className="text-[#DCE6E8]">{item.label}</span>
                    <span className="font-mono tabular-nums text-[#F6F8F8] shrink-0">
                      ${item.amount}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Plain-English "What's included" checklist */}
            <div className="mt-5 pt-4 border-t border-[#2B4B53]">
              <p className="text-[11px] font-mono text-[#9ABDC2] mb-2.5">
                Included with every wash
              </p>
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#DCE6E8]">
                {STANDARD_INCLUDES.map((inc) => (
                  <li key={inc} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#8FB4BA] shrink-0" strokeWidth={2.2} />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              disabled={!hasService}
              onClick={() => onLockEstimate(result.total)}
              className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-colors duration-150 ${
                hasService
                  ? 'bg-[#F6F8F8] text-[#0D1F23] hover:bg-[#DCE7E9] cursor-pointer'
                  : 'bg-[#26424A] text-[#8DAAB0] cursor-not-allowed'
              }`}
            >
              {hasService ? (
                <>
                  Continue with ~<AnimatedNumber value={result.total} prefix="$" />
                  <ArrowDownRight className="w-4 h-4" />
                </>
              ) : (
                'Choose a Driveway Type First'
              )}
            </button>
            <p className="text-[11px] text-[#9ABDC2] text-center">
              Final price confirmed before we start
            </p>
          </div>
        </div>
      </div>
    </section>
  );
});
