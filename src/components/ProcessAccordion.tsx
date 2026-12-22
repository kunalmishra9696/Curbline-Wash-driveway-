import {useState} from 'react';
import {Minus, Plus} from 'lucide-react';
import {PROCESS_STEPS} from '../data/content';

export function ProcessAccordion() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="divide-y divide-[#CFD9DC] border-y border-[#CFD9DC]">
      {PROCESS_STEPS.map((step, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={step.number}
            className={`transition-all duration-200 ${
              isOpen
                ? 'bg-[#0D1F23] text-[#F6F8F8] rounded-2xl border-transparent my-3 first:mt-0 last:mb-0 shadow-sm'
                : 'bg-transparent text-[#0D1F23]'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              aria-expanded={isOpen}
              className={`w-full flex items-center justify-between gap-6 text-left cursor-pointer transition-colors ${
                isOpen ? 'px-6 sm:px-8 pt-6 pb-4' : 'px-2 sm:px-4 py-5 hover:bg-[#E4ECEE]/60'
              }`}
            >
              <div className="flex items-baseline gap-4 sm:gap-7 min-w-0">
                <span
                  className={`font-mono text-sm font-medium tabular-nums shrink-0 ${
                    isOpen ? 'text-[#9ABDC2]' : 'text-[#2F6F78]'
                  }`}
                >
                  {step.number}
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] leading-snug">
                    {step.title}
                  </h3>
                  {!isOpen && (
                    <p className="text-xs font-mono text-[#3E555E] mt-1">
                      {step.duration} · {step.spec}
                    </p>
                  )}
                </div>
              </div>

              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                  isOpen
                    ? 'border-[#3D636B] text-[#F6F8F8] bg-[#1F4A52]'
                    : 'border-[#B9C8CC] text-[#0D1F23] bg-[#FFFFFF]'
                }`}
              >
                {isOpen ? (
                  <Minus className="w-4 h-4" strokeWidth={2} />
                ) : (
                  <Plus className="w-4 h-4" strokeWidth={2} />
                )}
              </span>
            </button>

            {isOpen && (
              <div className="px-6 sm:px-8 pb-7 pt-1 pl-14 sm:pl-20 grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-7">
                  <p className="text-sm sm:text-[15px] text-[#DCE6E8] leading-relaxed">
                    {step.summary}
                  </p>
                  <p className="text-xs font-mono text-[#9ABDC2] mt-4">
                    {step.duration} · {step.spec}
                  </p>
                </div>
                <ul className="md:col-span-5 space-y-2 text-sm text-[#DCE6E8]">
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
}
