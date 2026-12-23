export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#F6F8F8]/94 backdrop-blur-md border-b border-[#CFD9DC]">
      <div className="w-full px-4 sm:px-8 lg:px-12 h-14 sm:h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-bold tracking-[-0.03em] text-[#0D1F23] whitespace-nowrap shrink-0"
        >
          Curbline Wash
        </a>

        <a
          href="#quote"
          className="inline-flex items-center justify-center px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#0D1F23] text-[#F6F8F8] text-xs sm:text-sm font-medium hover:bg-[#1F4A52] transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          Get a Quote
        </a>
      </div>
    </header>
  );
}
