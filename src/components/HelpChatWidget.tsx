import {useEffect, useRef, useState, type FormEvent} from 'react';
import {ArrowLeft, ArrowUpRight, MessageCircle, Send, X} from 'lucide-react';
import {FAQ_CATEGORIES, type FaqCategory, type FaqItem} from '../data/content';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actionLabel?: string;
  actionHref?: string;
}

interface HelpChatWidgetProps {
  open: boolean;
  onOpenChange: (next: boolean) => void;
}

function findMatchingFaq(query: string): FaqItem | null {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  let best: {item: FaqItem; score: number} | null = null;

  for (const cat of FAQ_CATEGORIES) {
    for (const item of cat.items) {
      let score = 0;
      for (const kw of item.keywords) {
        if (q.includes(kw)) score += 3;
      }
      const words = q.split(/\s+/).filter((w) => w.length > 2);
      const hay = `${item.question} ${item.answer}`.toLowerCase();
      for (const w of words) {
        if (hay.includes(w)) score += 1;
      }
      if (score > 0 && (!best || score > best.score)) {
        best = {item, score};
      }
    }
  }
  return best ? best.item : null;
}

export function HelpChatWidget({open, onOpenChange}: HelpChatWidgetProps) {
  const [activeCategory, setActiveCategory] = useState<FaqCategory | null>(null);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Hi there! Pick a topic below to browse all 25 common driveway wash questions, or type your own',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({behavior: 'smooth'});
    }
  }, [messages, activeCategory, open]);

  const selectCategory = (cat: FaqCategory) => {
    setActiveCategory(cat);
  };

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput('');
    const match = findMatchingFaq(text);
    const uid = `${Date.now()}`;
    if (match) {
      setMessages((prev) => [
        ...prev,
        {id: `u-${uid}`, sender: 'user', text},
        {
          id: `b-${uid}`,
          sender: 'bot',
          text: match.answer,
          actionLabel: match.actionLabel,
          actionHref: match.actionHref,
        },
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        {id: `u-${uid}`, sender: 'user', text},
        {
          id: `b-${uid}`,
          sender: 'bot',
          text: 'Great question! Call or text our owner desk at (503) 555-0188, email quotes@curblinewash.com, or tap any topic button below for instant answers',
          actionLabel: 'Send Custom Quote',
          actionHref: '#quote',
        },
      ]);
    }
  };

  const handleActionClick = (href: string) => {
    onOpenChange(false);
    const target = document.querySelector(href);
    target?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <div className="fixed bottom-5 right-4 sm:right-5 z-50 flex flex-col items-end gap-3">
      {/* Compact slightly-rounded chat window */}
      {open && (
        <section
          role="dialog"
          aria-label="Curbline Wash quick answers chat"
          className="w-[calc(100vw-2rem)] sm:w-[376px] h-[520px] max-h-[calc(100vh-6rem)] rounded-2xl bg-[#FFFFFF] border border-[#CFD9DC] shadow-[0_20px_50px_rgba(13,31,35,0.22)] flex flex-col overflow-hidden animate-chat-pop"
        >
          {/* Chat Header */}
          <div className="bg-[#0D1F23] text-[#F6F8F8] px-4 py-3.5 flex items-center justify-between gap-3 shrink-0">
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
                <p className="font-display text-sm font-semibold leading-tight truncate">
                  {activeCategory ? activeCategory.label : 'Curbline Quick Help'}
                </p>
                <p className="text-[11px] text-[#9ABDC2] leading-tight truncate">
                  {activeCategory ? '5 answers in this topic' : '25 instant answers · Mon–Sat desk'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="Close help chat"
              className="w-8 h-8 rounded-lg text-[#9ABDC2] hover:text-[#F6F8F8] hover:bg-[#1A353C] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable message & topic panel */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#F6F8F8]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#1F4A52] text-[#F6F8F8]'
                      : 'bg-[#FFFFFF] text-[#0D1F23] border border-[#CFD9DC]'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.actionLabel && msg.actionHref && (
                    <button
                      type="button"
                      onClick={() => handleActionClick(msg.actionHref!)}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#1F4A52] hover:text-[#0D1F23] cursor-pointer"
                    >
                      {msg.actionLabel}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {/* Either 5 Main Topic Buttons OR the 5 Questions inside selected topic */}
            <div className="pt-2 space-y-2">
              {!activeCategory ? (
                <>
                  <p className="text-[11px] font-mono text-[#3E555E] px-0.5">
                    Choose a topic (25 questions)
                  </p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {FAQ_CATEGORIES.map((cat, idx) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => selectCategory(cat)}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#E4ECEE] hover:bg-[#0D1F23] text-[#0D1F23] hover:text-[#F6F8F8] text-[13px] font-medium transition-colors duration-150 text-left cursor-pointer"
                      >
                        <span>
                          {idx + 1}. {cat.label}
                        </span>
                        <span className="text-[11px] font-mono opacity-80">5 Qs</span>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between px-0.5">
                    <p className="text-[11px] font-mono text-[#3E555E]">
                      Tap a question
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveCategory(null)}
                      className="text-[11px] font-semibold text-[#1F4A52] hover:underline cursor-pointer"
                    >
                      All 5 topics
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    {activeCategory.items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => askQuestion(item)}
                        className="w-full text-left px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#B9C8CC] hover:border-[#1F4A52] hover:bg-[#E4ECEE] text-[#0D1F23] text-[12.5px] font-medium leading-snug transition-colors duration-150 cursor-pointer"
                      >
                        {item.question}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
            <div ref={endRef} />
          </div>

          {/* Search/Ask input bar */}
          <form
            onSubmit={handleSubmit}
            className="p-2.5 bg-[#FFFFFF] border-t border-[#CFD9DC] flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about pricing, pets, hours..."
              aria-label="Type your question"
              className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-[#F6F8F8] border border-[#CFD9DC] text-[13px] text-[#0D1F23] placeholder:text-[#667D84] focus:border-[#2F6F78] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="w-9 h-9 rounded-xl bg-[#0D1F23] hover:bg-[#1F4A52] text-[#F6F8F8] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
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
}
