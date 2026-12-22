import {ArrowDownRight, Check} from 'lucide-react';
import {QUOTE_ADDONS, SURFACE_OPTIONS, type QuoteAddon, type SurfacePricing} from '../data/content';

export interface CalculatorState {
  surfaceId: SurfacePricing['id'];
  sqft: number;
  addons: QuoteAddon['id'][];
}

interface QuoteCalculatorProps {
  value: CalculatorState;
  onChange: (next: CalculatorState) => void;
  onLockEstimate: (total: number) => void;
}

export function calculateEstimate(state: CalculatorState) {
  const surface = SURFACE_OPTIONS.find((s) => s.id === state.surfaceId) ?? SURFACE_OPTIONS[0];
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

export function QuoteCalculator({value, onChange, onLockEstimate}: QuoteCalculatorProps) {
  const result = calculateEstimate(value);

  const toggleAddon = (id: QuoteAddon['id']) => {
    const exists = value.addons.includes(id);
    const nextAddons = exists
      ? value.addons.filter((item) => item !== id)
      : [...value.addons, id];
    onChange({...value, addons: nextAddons});
  };

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="w-full bg-[#0D1F23] text-[#F6F8F8] py-16 sm:py-22 px-5 sm:px-8 lg:px-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left interactive controls */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <p className="text-xs font-mono text-[#9ABDC2] mb-2">
              Instant Estimator · $0 Due Today
            </p>
            <h2
              id="calculator-heading"
              className="text-[clamp(1.9rem,3.1vw,2.8rem)] leading-[1.06] tracking-[-0.03em] font-semibold text-[#F6F8F8]"
            >
              Price your driveway in seconds
            </h2>
          </div>

          <fieldset>
            <legend className="text-xs font-mono text-[#9ABDC2] mb-3">
              1. Surface type
            </legend>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {SURFACE_OPTIONS.map((option) => {
                const selected = value.surfaceId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onChange({...value, surfaceId: option.id})}
                    className={`px-3.5 py-3 rounded-xl text-left border transition-all duration-150 cursor-pointer ${
                      selected
                        ? 'bg-[#F6F8F8] text-[#0D1F23] border-[#F6F8F8]'
                        : 'bg-[#152D33] text-[#E1EAEC] border-[#26424A] hover:border-[#7B9FA6]'
                    }`}
                  >
                    <span className="block text-sm font-semibold leading-tight">
                      {option.label}
                    </span>
                    <span
                      className={`block text-[11px] font-mono tabular-nums mt-1 ${
                        selected ? 'text-[#3E555E]' : 'text-[#9ABDC2]'
                      }`}
                    >
                      ${option.ratePerSqFt.toFixed(2)}/sq ft
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#9ABDC2] mt-3">{result.surface.summary}</p>
          </fieldset>

          <div>
            <div className="flex items-baseline justify-between gap-4 mb-3">
              <label htmlFor="sqft-slider" className="text-xs font-mono text-[#9ABDC2]">
                2. Driveway size
              </label>
              <span className="font-mono tabular-nums text-xl font-medium text-[#F6F8F8]">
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
            <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#84A4AA] mt-2">
              <span>400 sq ft</span>
              <span>1,200</span>
              <span>2,200</span>
              <span>3,200 sq ft</span>
            </div>
          </div>

          <fieldset>
            <legend className="text-xs font-mono text-[#9ABDC2] mb-3">
              3. Optional add-ons
            </legend>
            <div className="space-y-2.5">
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
                    className={`w-full flex items-center justify-between gap-4 px-4 py-3.5 rounded-xl border text-left transition-all duration-150 cursor-pointer ${
                      checked
                        ? 'bg-[#1F4A52] border-[#8FB4BA] text-[#F6F8F8]'
                        : 'bg-[#13262B] border-[#26424A] text-[#DCE6E8] hover:border-[#5D828A]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                          checked
                            ? 'bg-[#F6F8F8] border-[#F6F8F8] text-[#0D1F23]'
                            : 'border-[#5A7B82] text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                      </span>
                      <div>
                        <span className="block text-sm font-semibold">{addon.label}</span>
                        <span className="block text-xs text-[#ABC5C9] mt-0.5">
                          {addon.description}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono tabular-nums text-sm text-[#F6F8F8] shrink-0">
                      {displayPrice}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* Right summary card */}
        <div className="lg:col-span-5 rounded-2xl bg-[#152D33] border border-[#2B4B53] p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-mono text-[#9ABDC2] mb-2">Estimated Job Range</p>
            <div className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] tabular-nums text-[#F6F8F8]">
              ${result.low}–${result.high}
            </div>
            <p className="text-xs text-[#B9D0D4] mt-2">
              {result.surface.pressureSpec} · Est. {result.estHours} hrs on site
            </p>

            <div className="mt-6 pt-5 border-t border-[#2B4B53] space-y-3">
              {result.lineItems.map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-[#DCE6E8]">{item.label}</span>
                  <span className="font-mono tabular-nums text-[#F6F8F8] shrink-0">
                    ${item.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => onLockEstimate(result.total)}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#F6F8F8] text-[#0D1F23] text-sm font-semibold hover:bg-[#DCE7E9] transition-colors duration-150 cursor-pointer"
            >
              Lock This Estimate
              <ArrowDownRight className="w-4 h-4" />
            </button>
            <p className="text-[11px] text-[#9ABDC2] text-center">
              No card required today · Pay directly after service
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
