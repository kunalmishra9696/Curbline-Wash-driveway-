import {useCallback, useState} from 'react';
import {ArrowRight, ArrowUpRight, Mail, MapPin, Phone, ShieldCheck, Star} from 'lucide-react';
import {
  MEDIA,
  NEIGHBORHOODS,
  PROOF_METRICS,
  TESTIMONIALS,
  TICKER_ITEMS,
} from './data/content';
import {Navbar} from './components/Navbar';
import {FallbackImage} from './components/FallbackImage';
import {BeforeAfterSlider} from './components/BeforeAfterSlider';
import {QuoteCalculator, type CalculatorState} from './components/QuoteCalculator';
import {ProcessAccordion} from './components/ProcessAccordion';
import {QuoteForm} from './components/QuoteForm';
import {Reveal} from './components/Reveal';
import {RecentInquiryToast} from './components/RecentInquiryToast';
import {HelpChatWidget} from './components/HelpChatWidget';

export default function App() {
  // Default to NO service selected ($0 estimate) until the user chooses one
  const [calculatorState, setCalculatorState] = useState<CalculatorState>({
    surfaceId: null,
    sqft: 800,
    addons: [],
  });
  const [lockedEstimate, setLockedEstimate] = useState<number | null>(null);
  const [chatOpen, setChatOpen] = useState(false);

  const handleLockEstimate = useCallback((total: number) => {
    setLockedEstimate(total);
    document.getElementById('quote')?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#F6F8F8] text-[#0D1F23]">
      <Navbar />

      <main>
        {/* 1. Hero — Mobile: photo FIRST fading cleanly down into copy. Desktop: photo right half blending smoothly left into #F6F8F8 */}
        <section className="relative w-full overflow-hidden bg-[#F6F8F8] border-b border-[#CFD9DC] lg:min-h-[600px] xl:min-h-[640px] flex flex-col lg:flex-row lg:items-stretch">
          {/* Mobile/Tablet image FIRST above headline & buttons */}
          <div className="lg:hidden relative w-full h-[230px] sm:h-[320px] overflow-hidden bg-[#F6F8F8]">
            <FallbackImage
              src={MEDIA.heroDriveway}
              width={1376}
              height={768}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              alt="Contemporary Pacific Northwest home with freshly power-washed concrete driveway glistening in morning sunlight"
              className="w-full h-full object-cover object-center animate-hero-img"
              fallbackLabel="Curbline Wash · Restored Concrete Driveway"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-20"
              style={{
                background:
                  'linear-gradient(to top, #F6F8F8 0%, rgba(246,248,248,0.65) 45%, rgba(246,248,248,0) 100%)',
              }}
            />
          </div>

          {/* Desktop right-anchored photograph that blends smoothly into #F6F8F8 going left */}
          <div className="hidden lg:block absolute inset-y-0 right-0 w-[64%] pointer-events-none select-none overflow-hidden">
            <FallbackImage
              src={MEDIA.heroDriveway}
              width={1376}
              height={768}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              alt="Contemporary Pacific Northwest home with freshly power-washed concrete driveway glistening in morning sunlight"
              className="w-full h-full object-cover object-right animate-hero-img"
              fallbackLabel="Curbline Wash · Restored Concrete Driveway"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to right, #F6F8F8 0%, rgba(246,248,248,0.96) 14%, rgba(246,248,248,0.72) 30%, rgba(246,248,248,0.28) 48%, rgba(246,248,248,0) 66%)',
              }}
            />
          </div>

          {/* Text & action column (below image on mobile, left half on desktop) */}
          <div className="relative z-10 w-full lg:w-[52%] flex flex-col justify-between px-4 sm:px-8 lg:pl-12 lg:pr-8 pt-2 pb-9 sm:pt-4 sm:pb-12 lg:py-16">
            <p className="text-[11px] sm:text-xs font-mono font-medium tracking-[0.04em] text-[#2F6F78] animate-hero-up">
              Portland &amp; Lake Oswego
            </p>

            <div className="my-5 sm:my-7 lg:my-0 max-w-xl">
              <h1 className="text-[2rem] sm:text-[2.75rem] lg:text-[clamp(2.55rem,4vw,3.75rem)] leading-[1.06] tracking-[-0.035em] font-semibold text-[#0D1F23] [text-wrap:balance] animate-hero-up">
                Clean stone from
                <br />
                curb to garage
              </h1>
              <p className="mt-3 sm:mt-5 text-[15px] sm:text-[17px] lg:text-[18px] font-normal text-[#3E555E] leading-[1.5] max-w-[38ch] animate-hero-delay-1">
                Heated 200°F extraction lifts moss, algae, and oil stains fast
              </p>

              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 animate-hero-delay-2">
                <a
                  href="#calculator"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-[#0D1F23] text-[#F6F8F8] text-[13px] sm:text-sm font-semibold hover:bg-[#1F4A52] transition-[transform,background-color] duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  Estimate My Driveway
                  <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
                </a>
                <a
                  href="#transformations"
                  className="text-[13px] sm:text-sm font-semibold text-[#1F4A52] hover:text-[#0D1F23] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  See Before &amp; After
                </a>
              </div>
            </div>

            {/* Compact unboxed trust line */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 sm:pt-6 border-t border-[#CFD9DC] text-[11px] sm:text-xs text-[#3E555E] max-w-lg animate-hero-delay-2">
              <span className="inline-flex items-center gap-1 font-semibold text-[#0D1F23]">
                <Star className="w-3.5 h-3.5 fill-[#1F4A52] text-[#1F4A52]" strokeWidth={1.5} />
                4.9 / 5 rated
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1F4A52]" strokeWidth={2} />
                Licensed &amp; Insured
              </span>
              <span className="font-mono">Next slot: Thu 9 AM</span>
            </div>
          </div>
        </section>

        {/* 2. Full-Bleed Mineral Mist Proof Strip */}
        <section aria-label="Service metrics" className="w-full bg-[#E4ECEE] border-b border-[#B9C8CC]">
          <div className="w-full grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#B9C8CC]">
            {PROOF_METRICS.map((metric, idx) => (
              <Reveal key={metric.label} delayMs={idx * 50} className="px-4 py-4 sm:px-8 sm:py-7 lg:px-12">
                <p className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.03em] tabular-nums text-[#0D1F23]">
                  {metric.value}
                </p>
                <p className="text-[11px] sm:text-sm text-[#3E555E] mt-0.5 sm:mt-1 font-medium leading-snug">
                  {metric.label}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 3. Full-Bleed Deep Ocean Ticker Ribbon */}
        <div
          aria-hidden="true"
          className="marquee-wrapper overflow-hidden bg-[#1F4A52] text-[#F6F8F8] py-2.5 sm:py-3.5"
        >
          <div className="marquee-track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-4 sm:gap-6 px-4 sm:px-6 text-xs sm:text-sm font-medium tracking-[-0.01em] whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="text-[#9ABDC2] text-[10px] sm:text-xs">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* 4. Asymmetric Bento Grid of Core Services */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="w-full px-4 sm:px-8 lg:px-12 py-11 sm:py-16 lg:py-22 scroll-mt-14"
        >
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-9">
            <div>
              <p className="text-[11px] sm:text-xs font-mono font-medium text-[#2F6F78] mb-1.5">
                Services
              </p>
              <h2
                id="services-heading"
                className="text-[1.55rem] sm:text-[2.1rem] lg:text-[clamp(2rem,2.9vw,2.75rem)] leading-[1.08] tracking-[-0.03em] font-semibold text-[#0D1F23]"
              >
                Right heat and pressure per surface
              </h2>
            </div>
            <p className="text-[13px] sm:text-sm text-[#3E555E] max-w-xs">
              Deep cleaning without etching concrete or loosening joints
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
            {/* Row 1 Large Card (8 cols) */}
            <Reveal className="lg:col-span-8">
              <article className="h-full rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#CFD9DC] flex flex-col transition-transform duration-200 hover:-translate-y-1">
                <div className="aspect-[16/10] sm:aspect-[2.1/1] overflow-hidden bg-[#0D1F23]">
                  <FallbackImage
                    src={MEDIA.rotaryCleaner}
                    width={1000}
                    height={747}
                    loading="lazy"
                    decoding="async"
                    alt="Stainless steel commercial rotary surface cleaner removing moss from concrete"
                    className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>
                <div className="p-4 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] sm:text-xs font-mono text-[#2F6F78] mb-1">
                      01 · Standard Concrete · 3,200 PSI
                    </p>
                    <h3 className="text-lg sm:text-2xl font-semibold tracking-[-0.025em] text-[#0D1F23]">
                      Rotary Hot-Water Wash
                    </h3>
                    <p className="mt-1.5 text-[13px] sm:text-sm text-[#3E555E] max-w-md">
                      Enclosed 20-inch stainless deck cleans evenly with zero wand stripes
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCalculatorState((s) => ({...s, surfaceId: 'concrete'}));
                      document.getElementById('calculator')?.scrollIntoView({behavior: 'smooth'});
                    }}
                    className="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-semibold text-[#1F4A52] hover:text-[#0D1F23] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    From $0.28/sq ft
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            </Reveal>

            {/* Row 1 Deep Ocean Spec Card (4 cols) */}
            <Reveal delayMs={60} className="lg:col-span-4">
              <article className="h-full rounded-2xl bg-[#1F4A52] text-[#F6F8F8] p-5 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden transition-transform duration-200 hover:-translate-y-1">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 240"
                  className="absolute -bottom-16 -right-16 w-56 h-56 text-[#F6F8F8]/[0.07] pointer-events-none"
                  fill="none"
                >
                  <circle cx="120" cy="120" r="96" stroke="currentColor" strokeWidth="22" />
                  <circle cx="120" cy="120" r="52" stroke="currentColor" strokeWidth="14" />
                </svg>

                <div className="relative z-10">
                  <p className="text-[11px] sm:text-xs font-mono text-[#BDD4D8] mb-1.5">
                    02 · Pebble Concrete · Soft-Wash
                  </p>
                  <h3 className="text-lg sm:text-2xl font-semibold tracking-[-0.025em] leading-tight">
                    Gentle Pebble &amp; Stone Care
                  </h3>
                  <p className="mt-2 text-[13px] sm:text-sm text-[#DCE7E9]">
                    Pre-soak clears algae deep inside texture without ripping pebbles loose
                  </p>
                </div>

                <div className="relative z-10 pt-4 border-t border-[#F6F8F8]/18 space-y-2 text-xs font-mono text-[#E8F0F2]">
                  <div className="flex justify-between">
                    <span className="text-[#B2CCD0]">Pressure</span>
                    <span className="tabular-nums">2,600 PSI max</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#B2CCD0]">Dwell</span>
                    <span className="tabular-nums">15–20 min</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCalculatorState((s) => ({...s, surfaceId: 'aggregate'}));
                      document.getElementById('calculator')?.scrollIntoView({behavior: 'smooth'});
                    }}
                    className="pt-2 inline-flex items-center gap-1.5 font-sans text-[13px] sm:text-sm font-semibold text-[#F6F8F8] underline underline-offset-4 hover:text-[#CFE0E3] transition-colors cursor-pointer"
                  >
                    Price pebble concrete
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            </Reveal>

            {/* Row 2 Half Card (5 cols) */}
            <Reveal className="lg:col-span-5">
              <article className="h-full rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#CFD9DC] flex flex-col transition-transform duration-200 hover:-translate-y-1">
                <div className="aspect-[16/10] sm:aspect-[4/3] overflow-hidden bg-[#0D1F23]">
                  <FallbackImage
                    src={MEDIA.oilDegrease}
                    width={1000}
                    height={747}
                    loading="lazy"
                    decoding="async"
                    alt="Brass pressure washer nozzle applying heated steam stream along concrete garage apron joint"
                    className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>
                <div className="p-4 sm:p-7 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] sm:text-xs font-mono text-[#2F6F78] mb-1">
                      03 · Garage Spots · 200°F Steam
                    </p>
                    <h3 className="text-lg sm:text-2xl font-semibold tracking-[-0.025em] text-[#0D1F23]">
                      Oil &amp; Rust Stain Removal
                    </h3>
                    <p className="mt-1.5 text-[13px] sm:text-sm text-[#3E555E]">
                      Citrus degreaser plus hot flushing pulls dark leaks from pores
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3.5 border-t border-[#CFD9DC] text-xs">
                    <span className="font-mono tabular-nums text-[#3E555E]">+$65 add-on</span>
                    <button
                      type="button"
                      onClick={() => {
                        setCalculatorState((s) => ({
                          ...s,
                          addons: s.addons.includes('degrease') ? s.addons : [...s.addons, 'degrease'],
                        }));
                        document.getElementById('calculator')?.scrollIntoView({behavior: 'smooth'});
                      }}
                      className="font-semibold text-[#1F4A52] hover:text-[#0D1F23] inline-flex items-center gap-1 cursor-pointer"
                    >
                      Add to estimate
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Row 2 Wider Card (7 cols) */}
            <Reveal delayMs={60} className="lg:col-span-7">
              <article className="h-full rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#CFD9DC] flex flex-col transition-transform duration-200 hover:-translate-y-1">
                <div className="aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#0D1F23]">
                  <FallbackImage
                    src={MEDIA.paverSealing}
                    width={1000}
                    height={747}
                    loading="lazy"
                    decoding="async"
                    alt="Water beading across freshly cleaned and matte-sealed interlocking stone driveway pavers"
                    className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>
                <div className="p-4 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] sm:text-xs font-mono text-[#2F6F78] mb-1">
                      04 · Brick &amp; Stone Pavers · Clear Sealer
                    </p>
                    <h3 className="text-lg sm:text-2xl font-semibold tracking-[-0.025em] text-[#0D1F23]">
                      Resanding &amp; Protective Sealing
                    </h3>
                    <p className="mt-1.5 text-[13px] sm:text-sm text-[#3E555E] max-w-md">
                      Fresh sand locks gaps tight while matte sealer beads rain
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCalculatorState((s) => ({
                        ...s,
                        surfaceId: 'pavers',
                        addons: s.addons.includes('sealer') ? s.addons : [...s.addons, 'sealer'],
                      }));
                      document.getElementById('calculator')?.scrollIntoView({behavior: 'smooth'});
                    }}
                    className="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-semibold text-[#1F4A52] hover:text-[#0D1F23] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Estimate pavers
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            </Reveal>
          </div>
        </section>

        {/* 5. Pixel-Matched Before / After Transformations */}
        <section
          id="transformations"
          aria-label="Before and after transformations"
          className="w-full py-9 sm:py-14 lg:py-16 scroll-mt-14"
        >
          <BeforeAfterSlider />
        </section>

        {/* 6. Homeowner Reviews */}
        <section
          id="reviews"
          aria-labelledby="reviews-heading"
          className="w-full bg-[#E4ECEE] border-y border-[#B9C8CC] py-11 sm:py-16 lg:py-22 px-4 sm:px-8 lg:px-12 scroll-mt-14"
        >
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-9">
            <div>
              <p className="text-[11px] sm:text-xs font-mono font-medium text-[#2F6F78] mb-1.5">
                Reviews · 4.9 Average Rating
              </p>
              <h2
                id="reviews-heading"
                className="text-[1.55rem] sm:text-[2.1rem] lg:text-[clamp(1.95rem,2.8vw,2.55rem)] leading-[1.08] tracking-[-0.03em] font-semibold text-[#0D1F23]"
              >
                What local homeowners say
              </h2>
            </div>
            <p className="text-[11px] sm:text-xs font-mono text-[#3E555E]">
              318 verified driveway jobs
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.author} delayMs={idx * 60}>
                <blockquote className="h-full rounded-2xl bg-[#FFFFFF] border border-[#C6D3D7] p-5 sm:p-7 flex flex-col justify-between gap-5 transition-transform duration-200 hover:-translate-y-1">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] sm:text-xs font-mono font-medium text-[#1F4A52]">
                        {item.result}
                      </span>
                      <span className="inline-flex gap-0.5" aria-label="5 out of 5 stars">
                        {Array.from({length: 5}).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-[#1F4A52] text-[#1F4A52]" />
                        ))}
                      </span>
                    </div>
                    <p className="text-[13.5px] sm:text-[15px] text-[#0D1F23] leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>
                  <footer className="pt-3.5 border-t border-[#CFD9DC]">
                    <p className="text-[13px] sm:text-sm font-semibold text-[#0D1F23]">{item.author}</p>
                    <p className="text-[11px] sm:text-xs text-[#3E555E] mt-0.5">
                      {item.neighborhood} · {item.surface}
                    </p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 7. Process Accordion (NOW directly above Instant Estimator) */}
        <section
          id="process"
          aria-labelledby="process-heading"
          className="w-full px-4 sm:px-8 lg:px-12 py-11 sm:py-16 lg:py-22 scroll-mt-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-start">
            <Reveal className="lg:col-span-4 lg:sticky lg:top-24">
              <p className="text-[11px] sm:text-xs font-mono font-medium text-[#2F6F78] mb-1.5">
                Process
              </p>
              <h2
                id="process-heading"
                className="text-[1.55rem] sm:text-[2.1rem] lg:text-[clamp(1.95rem,2.8vw,2.55rem)] leading-[1.08] tracking-[-0.03em] font-semibold text-[#0D1F23]"
              >
                Four steps from walkthrough to rinse
              </h2>
              <p className="mt-3 text-[13px] sm:text-sm text-[#3E555E] leading-relaxed max-w-xs">
                Methodical prep protects your plants, storm drains, and concrete cream layer
              </p>
            </Reveal>

            <Reveal delayMs={60} className="lg:col-span-8">
              <ProcessAccordion />
            </Reveal>
          </div>
        </section>

        {/* 8. Instant Estimator (NOW directly above Request your driveway quote) */}
        <QuoteCalculator
          value={calculatorState}
          onChange={setCalculatorState}
          onLockEstimate={handleLockEstimate}
        />

        {/* 9. Request Your Driveway Quote Section */}
        <section
          id="quote"
          aria-labelledby="quote-heading"
          className="w-full bg-[#EAF0F2] border-t border-[#CFD9DC] px-4 sm:px-8 lg:px-12 py-11 sm:py-16 lg:py-22 scroll-mt-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <Reveal className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-[11px] sm:text-xs font-mono font-medium text-[#2F6F78] mb-1.5">
                  Free Written Quote
                </p>
                <h2
                  id="quote-heading"
                  className="text-[1.55rem] sm:text-[2.1rem] lg:text-[clamp(2rem,2.9vw,2.75rem)] leading-[1.08] tracking-[-0.03em] font-semibold text-[#0D1F23]"
                >
                  Request your driveway quote
                </h2>
                <p className="mt-2.5 text-[13.5px] sm:text-base text-[#3E555E] leading-relaxed max-w-sm">
                  We confirm exact flat pricing by email within 2 hours before scheduling
                </p>
              </div>

              <div className="pt-4 border-t border-[#C6D3D7] space-y-3 text-[13px] sm:text-sm text-[#0D1F23]">
                <a
                  href="tel:+15035550188"
                  className="flex items-center gap-2.5 hover:text-[#1F4A52] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#1F4A52] shrink-0" strokeWidth={2} />
                  <span className="font-mono tabular-nums font-medium">(503) 555-0188</span>
                  <span className="text-xs text-[#3E555E]">· Mon–Sat, 7:30–6 PM</span>
                </a>
                <a
                  href="mailto:quotes@curblinewash.com"
                  className="flex items-center gap-2.5 hover:text-[#1F4A52] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#1F4A52] shrink-0" strokeWidth={2} />
                  <span className="font-medium">quotes@curblinewash.com</span>
                </a>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#1F4A52] shrink-0 mt-0.5" strokeWidth={2} />
                  <span className="text-[12.5px] sm:text-sm text-[#3E555E] leading-relaxed">
                    {NEIGHBORHOODS.join(' · ')}
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={60} className="lg:col-span-7">
              <QuoteForm
                calculatorState={calculatorState}
                lockedEstimate={lockedEstimate}
              />
            </Reveal>
          </div>
        </section>
      </main>

      {/* 10. Full-Width Deep Basalt Footer */}
      <footer className="w-full bg-[#0D1F23] text-[#F6F8F8] px-4 sm:px-8 lg:px-12 py-9 sm:py-11">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <a href="#top" className="font-display text-base sm:text-lg font-bold tracking-[-0.03em]">
              Curbline Wash
            </a>
            <p className="text-[11px] sm:text-xs text-[#9ABDC2]">
              Driveway power washing &amp; sealing · Oregon CCB #248910
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#DCE6E8]">
            <a href="#services" className="hover:text-[#9ABDC2] transition-colors">Services</a>
            <a href="#transformations" className="hover:text-[#9ABDC2] transition-colors">Transformations</a>
            <a href="#reviews" className="hover:text-[#9ABDC2] transition-colors">Reviews</a>
            <a href="#process" className="hover:text-[#9ABDC2] transition-colors">Process</a>
            <a href="#calculator" className="hover:text-[#9ABDC2] transition-colors">Estimator</a>
            <a href="#quote" className="hover:text-[#9ABDC2] transition-colors">Get a Quote</a>
          </nav>

          <p className="text-[11px] sm:text-xs text-[#9ABDC2]">
            © {new Date().getFullYear()} Curbline Wash LLC
          </p>
        </div>
      </footer>

      {/* Bottom-left capsule inquiry popup (20 rotating names, every 30s, stays 8s) */}
      <RecentInquiryToast hidden={chatOpen} />

      {/* Bottom-right FAQ chat icon & panel (5 buttons → all 25 essential questions) */}
      <HelpChatWidget open={chatOpen} onOpenChange={setChatOpen} />
    </div>
  );
}
