import {memo, useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent} from 'react';
import {MoveHorizontal} from 'lucide-react';
import {MEDIA} from '../data/content';
import {FallbackImage} from './FallbackImage';

type CompareMode = 'slider' | 'side-by-side';

const MODES: {id: CompareMode; label: string}[] = [
  {id: 'slider', label: 'Wipe Slider'},
  {id: 'side-by-side', label: 'Side by Side'},
];

export const BeforeAfterSlider = memo(function BeforeAfterSlider() {
  const [mode, setMode] = useState<CompareMode>('slider');
  const [position, setPosition] = useState(50);

  const draggingRef = useRef(false);
  const posRef = useRef(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  const applyVisualPosition = useCallback((pct: number) => {
    posRef.current = pct;
    if (clipRef.current) {
      clipRef.current.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    }
    if (handleRef.current) {
      handleRef.current.style.left = `${pct}%`;
    }
    if (labelRef.current) {
      labelRef.current.textContent = `1,180 sq ft · ${Math.round(pct)}% split`;
    }
  }, []);

  useEffect(() => {
    if (mode === 'slider') {
      applyVisualPosition(position);
    }
  }, [mode, position, applyVisualPosition]);

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const rect = frameRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0) return;
      const raw = ((clientX - rect.left) / rect.width) * 100;
      const clamped = Math.max(3, Math.min(97, raw));
      applyVisualPosition(clamped);
    },
    [applyVisualPosition]
  );

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setPosition(Math.round(posRef.current));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(3, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(97, p + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(3);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(97);
    }
  };

  return (
    <div className="w-full">
      {/* Header row outside image frame */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5 px-4 sm:px-8 lg:px-12">
        <div>
          <p className="text-[11px] sm:text-xs font-mono font-medium text-[#2F6F78] mb-1.5">
            Real Driveway Restoration · Exact Same Slab
          </p>
          <h2 className="text-[1.55rem] sm:text-[2.1rem] lg:text-[clamp(2rem,2.9vw,2.7rem)] leading-[1.08] tracking-[-0.03em] font-semibold text-[#0D1F23]">
            Drag to reveal the clean pour
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Comparison display mode"
          className="inline-flex items-center p-1 rounded-full bg-[#E4ECEE] border border-[#B9C8CC] self-start sm:self-auto shrink-0"
        >
          {MODES.map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(item.id)}
                className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0D1F23] text-[#F6F8F8]'
                    : 'text-[#3E555E] hover:text-[#0D1F23]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main unobstructed image viewport */}
      {mode === 'slider' && (
        <div className="w-full bg-[#FFFFFF] border-y border-[#CFD9DC]">
          <div
            ref={frameRef}
            role="slider"
            tabIndex={0}
            aria-label="Drag to compare before and after driveway wash"
            aria-valuemin={3}
            aria-valuemax={97}
            aria-valuenow={Math.round(position)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative w-full aspect-[16/9] max-h-[680px] select-none touch-none cursor-ew-resize overflow-hidden bg-[#0D1F23] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#F6F8F8]"
          >
            {/* Base layer: AFTER clean driveway */}
            <FallbackImage
              src={MEDIA.afterClean}
              width={1376}
              height={768}
              loading="lazy"
              decoding="async"
              alt="Clean restored concrete driveway after heated rotary washing"
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
              fallbackLabel="After · Restored Concrete"
            />

            {/* Clipped top layer: pixel-matched BEFORE dirty driveway (direct ref update, zero drag re-renders) */}
            <div
              ref={clipRef}
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{clipPath: `inset(0 ${100 - position}% 0 0)`}}
            >
              <FallbackImage
                src={MEDIA.beforeDirty}
                width={1376}
                height={768}
                loading="lazy"
                decoding="async"
                alt="Identical concrete driveway heavily stained with moss, algae, and oil before washing"
                className="w-full h-full object-cover object-center"
                fallbackLabel="Before · Moss & Oil Stained"
              />
            </div>

            {/* Crisp vertical hairline divider + dark basalt handle */}
            <div
              ref={handleRef}
              className="absolute inset-y-0 w-[2px] bg-[#F6F8F8] shadow-[0_0_14px_rgba(13,31,35,0.45)] pointer-events-none"
              style={{left: `${position}%`, transform: 'translateX(-50%)'}}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#0D1F23] border-2 sm:border-[3px] border-[#F6F8F8] text-[#F6F8F8] flex items-center justify-center shadow-xl">
                <MoveHorizontal className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
              </div>
            </div>
          </div>

          {/* All captions & controls placed cleanly BELOW the photo */}
          <div className="px-4 sm:px-8 lg:px-12 py-3.5 sm:py-4 flex flex-wrap items-center justify-between gap-3 text-[11px] sm:text-xs text-[#3E555E]">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="font-semibold text-[#0D1F23]">Left: Before (7 winters untreated)</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#1F4A52]">Right: After (200°F rotary wash)</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span ref={labelRef} className="font-mono tabular-nums hidden sm:inline">
                1,180 sq ft · {Math.round(position)}% split
              </span>
            </div>

            <div className="flex items-center gap-4 font-semibold">
              <button
                type="button"
                onClick={() => setPosition(88)}
                className="text-[#3E555E] hover:text-[#0D1F23] transition-colors cursor-pointer"
              >
                Before
              </button>
              <button
                type="button"
                onClick={() => setPosition(50)}
                className="text-[#1F4A52] underline underline-offset-4 cursor-pointer"
              >
                50 / 50
              </button>
              <button
                type="button"
                onClick={() => setPosition(12)}
                className="text-[#3E555E] hover:text-[#0D1F23] transition-colors cursor-pointer"
              >
                After
              </button>
            </div>
          </div>
        </div>
      )}

      {mode === 'side-by-side' && (
        <div className="px-4 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-5">
          <figure className="rounded-2xl overflow-hidden border border-[#CFD9DC] bg-[#FFFFFF]">
            <div className="aspect-[16/9] overflow-hidden bg-[#0D1F23]">
              <FallbackImage
                src={MEDIA.beforeDirty}
                width={1376}
                height={768}
                loading="lazy"
                decoding="async"
                alt="Concrete driveway covered in moss, algae, and oil stains before washing"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <figcaption className="px-6 py-4 flex items-center justify-between text-xs text-[#3E555E]">
              <span className="font-semibold text-[#0D1F23]">Before Treatment</span>
              <span className="font-mono">Heavy moss · Tire &amp; oil stains</span>
            </figcaption>
          </figure>

          <figure className="rounded-2xl overflow-hidden border border-[#CFD9DC] bg-[#FFFFFF]">
            <div className="aspect-[16/9] overflow-hidden bg-[#0D1F23]">
              <FallbackImage
                src={MEDIA.afterClean}
                width={1376}
                height={768}
                loading="lazy"
                decoding="async"
                alt="Identical concrete driveway cleanly restored after heated rotary washing"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <figcaption className="px-6 py-4 flex items-center justify-between text-xs text-[#3E555E]">
              <span className="font-semibold text-[#1F4A52]">After Restoration</span>
              <span className="font-mono">200°F rotary · Uniform finish</span>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
});
