import {memo, useState} from 'react';
import {Minus, Plus} from 'lucide-react';
import {PROCESS_STEPS} from '../data/content';

export const ProcessAccordion = memo(function ProcessAccordion() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="divide-y divide-[#CFD9DC] border-y border-[#CFD9DC]">
      {PROCESS_STEPS.map((step, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={step.number}
            className={`transition-colors duration-150 ${
              isOpen
                ? 'bg-[#0D1F23] text-[#F6F8F8] rounded-2xl border-transparent my-3 first:mt-0 last:mb-0 shadow-sm'
                : 'bg-transparent text-[#0D1F23]'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              aria-expanded={isOpen}
              className={`w-full flex items-center justify-between gap-4 sm:gap-6 text-left cursor-pointer transition-colors ${
                isOpen ? 'px-4 sm:px-8 pt-5 pb-3 sm:pt-6 sm:pb-4' : 'px-2 sm:px-4 py-4 sm:py-5 hover:bg-[#E4ECEE]/60'
              }`}
            >
              <div className="flex items-baseline gap-3 sm:gap-7 min-w-0">
                <span
                  className={`font-mono text-xs sm:text-sm font-medium tabular-nums shrink-0 ${
                    isOpen ? 'text-[#9ABDC2]' : 'text-[#2F6F78]'
                  }`}
                >
                  {step.number}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[15px] sm:text-xl font-semibold tracking-[-0.02em] leading-snug">
                    {step.title}
                  </h3>
                  {!isOpen && (
                    <p className="text-[11px] sm:text-xs font-mono text-[#3E555E] mt-1">
                      {step.duration} · {step.spec}
                    </p>
                  )}
                </div>
              </div>

              <span
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                  isOpen
                    ? 'border-[#3D636B] text-[#F6F8F8] bg-[#1F4A52]'
                    : 'border-[#B9C8CC] text-[#0D1F23] bg-[#FFFFFF]'
                }`}
              >
                {isOpen ? (
                  <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2} />
                ) : (
                  <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2} />
                )}
              </span>
            </button>

            {isOpen && (
              <div className="px-4 sm:px-8 pb-5 sm:pb-7 pt-1 pl-11 sm:pl-20 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
                <div className="md:col-span-7">
                  <p className="text-[13px] sm:text-[15px] text-[#DCE6E8] leading-relaxed">
                    {step.summary}
                  </p>
                  <p className="text-[11px] sm:text-xs font-mono text-[#9ABDC2] mt-3 sm:mt-4">
                    {step.duration} · {step.spec}
                  </p>
                </div>
                <ul className="md:col-span-5 space-y-1.5 sm:space-y-2 text-[13px] sm:text-sm text-[#DCE6E8]">
                  {step.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 leading-snug">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#7FAAB2] shrink-0"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
});
