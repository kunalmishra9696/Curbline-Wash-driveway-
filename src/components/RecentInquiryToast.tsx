import {useEffect, useState} from 'react';
import {Droplets, X} from 'lucide-react';
import {RECENT_INQUIRIES} from '../data/content';

interface RecentInquiryToastProps {
  hidden?: boolean;
}

export function RecentInquiryToast({hidden = false}: RecentInquiryToastProps) {
  const [dismissed, setDismissed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (dismissed) return;

    let showTimer: ReturnType<typeof setTimeout>;
    let hideTimer: ReturnType<typeof setTimeout>;

    const scheduleNext = (initial = false) => {
      // Appears gently after 4s on load, then once every 30 seconds
      const delay = initial ? 4000 : 30000;
      showTimer = setTimeout(() => {
        setVisible(true);
        // Stays visible 8 seconds so visitors can read every detail clearly
        hideTimer = setTimeout(() => {
          setVisible(false);
          setIndex((prev) => (prev + 1) % RECENT_INQUIRIES.length);
          scheduleNext(false);
        }, 8000);
      }, delay);
    };

    scheduleNext(true);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [dismissed]);

  if (dismissed || !visible || hidden) return null;

  const entry = RECENT_INQUIRIES[index];

  return (
    <aside
      aria-live="polite"
      className="fixed bottom-4 left-3 sm:bottom-5 sm:left-5 z-40 w-[calc(100vw-5.25rem)] max-w-[272px] sm:max-w-[300px] animate-capsule-in"
    >
      <div className="flex items-start gap-3 px-3.5 py-3 sm:px-4 sm:py-4 rounded-[24px] sm:rounded-[28px] bg-[#0D1F23] text-[#F6F8F8] border border-[#2B4B53] shadow-[0_14px_36px_rgba(13,31,35,0.28)]">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#1F4A52] text-[#F6F8F8] flex items-center justify-center shrink-0 mt-0.5">
          <Droplets className="w-4 h-4 sm:w-4.5 sm:h-4.5" strokeWidth={1.8} />
        </div>
        <div className="flex-1 min-w-0 leading-snug space-y-0.5 pr-0.5">
          <p className="text-[12px] sm:text-[13px] font-semibold text-[#F6F8F8]">
            {entry.name}
          </p>
          <p className="text-[11px] sm:text-[12px] text-[#DCE6E8]">
            {entry.action}
          </p>
          <p className="text-[10px] sm:text-[11px] font-mono text-[#9ABDC2] pt-0.5">
            {entry.area} · {entry.timeAgo}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss notification"
          className="w-6 h-6 rounded-full flex items-center justify-center text-[#9ABDC2] hover:text-[#F6F8F8] hover:bg-[#1F4A52] transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
}
