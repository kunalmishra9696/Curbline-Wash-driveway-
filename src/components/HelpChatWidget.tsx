import {memo, useEffect, useRef, useState} from 'react';
import {ArrowLeft, ArrowUpRight, Mail, MessageCircle, Phone, X} from 'lucide-react';
import {FAQ_CATEGORIES, type FaqCategory, type FaqItem} from '../data/content';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actionLabel?: string;
  actionHref?: string;
  showContact?: boolean;
}

interface HelpChatWidgetProps {
  open: boolean;
  onOpenChange: (next: boolean) => void;
}

const SHORT_LABELS: Record<string, string> = {
  pricing: 'Pricing',
  booking: 'Booking',
  details: 'Details & Prep',
  changes: 'Changes & Refunds',
  trust: 'Trust & Safety',
};

export const HelpChatWidget = memo(function HelpChatWidget({open, onOpenChange}: HelpChatWidgetProps) {
  const [activeCategory, setActiveCategory] = useState<FaqCategory | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Hi! Tap an option below to get quick answers about our driveway wash service',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({behavior: 'auto'});
    }
  }, [messages, open]);

  const askQuestion = (item: FaqItem) => {
    const uid = `${item.id}-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      {id: `u-${uid}`, sender: 'user', text: item.question},
      {
        id: `b-${uid}`,
        sender: 'bot',
        text: item.answer,
        actionLabel: item.actionLabel,
        actionHref: item.actionHref,
      },
    ]);
  };

  const handleOther = () => {
    const uid = `other-${Date.now()}`;
    setActiveCategory(null);
    setMessages((prev) => [
      ...prev,
      {id: `u-${uid}`, sender: 'user', text: 'I have another question'},
      {
        id: `b-${uid}`,
        sender: 'bot',
        text: 'Happy to help directly! Reach our team by phone or email during Mon–Sat, 7:30 AM – 6:00 PM',
        showContact: true,
        actionLabel: 'Go to Contact & Quote',
        actionHref: '#quote',
      },
    ]);
  };

  const handleActionClick = (href: string) => {
    onOpenChange(false);
    const target = document.querySelector(href);
    target?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <div className="fixed bottom-4 right-3 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-2.5 sm:gap-3">
      {/* Compact option-driven chat window */}
      {open && (
        <section
          role="dialog"
          aria-label="Curbline Wash quick answers"
          className="w-[calc(100vw-1.5rem)] max-w-[356px] sm:max-w-[376px] h-[460px] sm:h-[520px] max-h-[calc(100vh-5.5rem)] rounded-2xl bg-[#FFFFFF] border border-[#CFD9DC] shadow-[0_20px_50px_rgba(13,31,35,0.22)] flex flex-col overflow-hidden animate-chat-pop"
        >
          {/* Header */}
          <div className="bg-[#0D1F23] text-[#F6F8F8] px-3.5 sm:px-4 py-3 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              {activeCategory ? (
                <button
                  type="button"
                  onClick={() => setActiveCategory(null)}
                  aria-label="Back to all topics"
                  className="w-7 h-7 rounded-lg bg-[#1A353C] hover:bg-[#244A53] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              ) : (
                <div className="w-7 h-7 rounded-lg bg-[#1F4A52] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4 text-[#F6F8F8]" strokeWidth={2} />
                </div>
              )}
              <div className="min-w-0">
                <p className="font-display text-[13.5px] sm:text-sm font-semibold leading-tight truncate">
                  {activeCategory ? activeCategory.label : 'Curbline Quick Help'}
                </p>
                <p className="text-[10.5px] sm:text-[11px] text-[#9ABDC2] leading-tight truncate">
                  {activeCategory ? 'Select a question below' : 'Choose a topic below'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="Close help chat"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-[#9ABDC2] hover:text-[#F6F8F8] hover:bg-[#1A353C] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Clean message-only chat thread (NO option buttons inside messages) */}
          <div className="flex-1 min-h-0 overflow-y-auto px-3.5 sm:px-4 py-3.5 space-y-2.5 bg-[#F6F8F8]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[90%] rounded-xl px-3 py-2 text-[12.5px] sm:text-[13px] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#1F4A52] text-[#F6F8F8]'
                      : 'bg-[#FFFFFF] text-[#0D1F23] border border-[#CFD9DC]'
                  }`}
                >
                  <p>{msg.text}</p>

                  {msg.showContact && (
                    <div className="mt-2 pt-2 border-t border-[#E4ECEE] space-y-1.5 text-[12px]">
                      <a
                        href="tel:+15035550188"
                        className="flex items-center gap-2 font-mono font-medium text-[#0D1F23] hover:text-[#1F4A52]"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#1F4A52] shrink-0" />
                        (503) 555-0188
                      </a>
                      <a
                        href="mailto:quotes@curblinewash.com"
                        className="flex items-center gap-2 font-medium text-[#0D1F23] hover:text-[#1F4A52]"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#1F4A52] shrink-0" />
                        quotes@curblinewash.com
                      </a>
                    </div>
                  )}

                  {msg.actionLabel && msg.actionHref && (
                    <button
                      type="button"
                      onClick={() => handleActionClick(msg.actionHref!)}
                      className="mt-2 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#1F4A52] hover:text-[#0D1F23] cursor-pointer"
                    >
                      {msg.actionLabel}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Fixed bottom option buttons tray (replaces message input box) */}
          <div className="shrink-0 bg-[#FFFFFF] border-t border-[#CFD9DC] p-2.5 sm:p-3">
            {!activeCategory ? (
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                {FAQ_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className="px-2.5 py-2 rounded-xl bg-[#E4ECEE] hover:bg-[#0D1F23] text-[#0D1F23] hover:text-[#F6F8F8] text-[11.5px] sm:text-[12px] font-semibold transition-colors duration-150 text-center leading-tight cursor-pointer"
                  >
                    {SHORT_LABELS[cat.id] ?? cat.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleOther}
                  className="px-2.5 py-2 rounded-xl bg-[#0D1F23] hover:bg-[#1F4A52] text-[#F6F8F8] text-[11.5px] sm:text-[12px] font-semibold transition-colors duration-150 text-center leading-tight cursor-pointer"
                >
                  Other
                </button>
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between px-0.5 pb-0.5">
                  <button
                    type="button"
                    onClick={() => setActiveCategory(null)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1F4A52] hover:text-[#0D1F23] cursor-pointer"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    All topics
                  </button>
                  <button
                    type="button"
                    onClick={handleOther}
                    className="text-[11px] font-medium text-[#3E555E] hover:text-[#0D1F23] cursor-pointer"
                  >
                    Other / Contact
                  </button>
                </div>
                <div className="max-h-[156px] sm:max-h-[172px] overflow-y-auto space-y-1.5 pr-0.5">
                  {activeCategory.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => askQuestion(item)}
                      className="w-full text-left px-3 py-2 rounded-xl bg-[#F6F8F8] border border-[#CFD9DC] hover:border-[#1F4A52] hover:bg-[#E4ECEE] text-[#0D1F23] text-[11.5px] sm:text-[12px] font-medium leading-snug transition-colors duration-150 cursor-pointer"
                    >
                      {item.question}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Floating bottom-right chat launcher */}
      <button
        type="button"
        onClick={() => onOpenChange(!open)}
        aria-label={open ? 'Close help chat' : 'Open help chat'}
        aria-expanded={open}
        className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#0D1F23] hover:bg-[#1F4A52] text-[#F6F8F8] flex items-center justify-center shadow-[0_10px_28px_rgba(13,31,35,0.28)] transition-all duration-200 hover:scale-105 cursor-pointer"
      >
        {open ? (
          <X className="w-4.5 h-4.5 sm:w-5 sm:h-5" strokeWidth={2} />
        ) : (
          <MessageCircle className="w-4.5 h-4.5 sm:w-5 sm:h-5" strokeWidth={2} />
        )}
      </button>
    </div>
  );
});
