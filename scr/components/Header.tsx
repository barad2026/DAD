interface HeaderProps {
  onNavigate: (id: string) => void;
}

const navLinks = [
  { id: 'hero', label: 'آغاز' },
  { id: 'message', label: 'پیام ویژه' },
  { id: 'first-hero', label: 'قهرمان من' },
  { id: 'letter', label: 'نامه' },
  { id: 'celebration', label: 'جشن' },
];

export function Header({ onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E9EEF7]/10 bg-[#0A1428]/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-6 px-4 sm:h-16 sm:px-6 lg:px-8">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          className="text-base font-bold tracking-tight text-[#E9EEF7] transition-colors hover:text-[#D6AF62] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6AF62] whitespace-nowrap shrink-0 sm:text-lg"
        >
          برای بابا
        </a>

        <nav
          aria-label="ناوبری اصلی"
          className="hidden items-center gap-7 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.id);
              }}
              className="relative py-1 text-sm font-medium text-[#E9EEF7]/75 transition-colors hover:text-[#E9EEF7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6AF62] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:right-0 after:h-px after:w-0 after:bg-[#D6AF62] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={() => onNavigate('letter')}
            className="rounded-full border border-[#D6AF62]/55 bg-[#D6AF62]/12 px-4 py-2 text-xs font-semibold text-[#F3DFA8] transition-all duration-200 hover:border-[#D6AF62] hover:bg-[#D6AF62] hover:text-[#0A1428] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6AF62] whitespace-nowrap shrink-0 cursor-pointer sm:text-sm"
          >
            خواندن نامه
          </button>
        </div>
      </div>
    </header>
  );
}
