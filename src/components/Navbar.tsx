import {useState} from 'react';
import {Menu, X} from 'lucide-react';

// Order matches page flow: Services → Transformations → Reviews → Process
const NAV_LINKS = [
  {href: '#services', label: 'Services'},
  {href: '#transformations', label: 'Transformations'},
  {href: '#reviews', label: 'Reviews'},
  {href: '#process', label: 'Process'},
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F6F8F8]/94 backdrop-blur-md border-b border-[#CFD9DC]">
      <div className="w-full px-4 sm:px-8 lg:px-12 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-bold tracking-[-0.03em] text-[#0D1F23] whitespace-nowrap shrink-0"
        >
          Curbline Wash
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#3E555E] hover:text-[#0D1F23] transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#1F4A52] hover:after:w-full after:transition-all after:duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#quote"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#0D1F23] text-[#F6F8F8] text-sm font-medium hover:bg-[#1F4A52] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Get a Quote
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#0D1F23] hover:bg-[#E4ECEE] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#CFD9DC] bg-[#F6F8F8] px-5 py-4">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-base font-medium text-[#0D1F23] border-b border-[#CFD9DC]/70 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#quote"
              onClick={() => setMenuOpen(false)}
              className="mt-3 inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#0D1F23] text-[#F6F8F8] text-sm font-medium"
            >
              Get a Quote
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
