import { MailOpen, RotateCcw } from 'lucide-react';

interface SectionEnvelopeProps {
  isOpen: boolean;
  onToggleOpen: () => void;
  onContinue: () => void;
}

export function SectionEnvelope({
  isOpen,
  onToggleOpen,
  onContinue,
}: SectionEnvelopeProps) {
  return (
    <section
      id="letter"
      aria-labelledby="letter-heading"
      className="relative overflow-x-clip border-t border-[#E9EEF7]/8 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(214,175,98,0.11),transparent_58%)]"
      />

      <div className="relative mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium text-[#D6AF62]">فصل چهارم</p>
          <h2
            id="letter-heading"
            className="text-balance text-3xl font-bold tracking-tight text-[#E9EEF7] sm:text-4xl"
          >
            نامه‌ای از ته دل برای تو
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#E9EEF7]/72">
            پاکت را باز کن تا حرف‌هایی را که همیشه در دلم بوده بخوانی.
          </p>
        </div>

        {/* Interactive Envelope Stage */}
        <div className="mx-auto flex max-w-[600px] flex-col items-center">
          <div
            className={`envelope-stage relative w-full transition-[padding] duration-700 ease-out ${
              isOpen ? 'pt-6 sm:pt-10' : 'pt-4'
            }`}
          >
            {/* Letter Revealed Panel */}
            <div
              className={`envelope-body relative mx-auto w-full ${
                isOpen ? 'envelope-open' : ''
              }`}
            >
              {/* Back layer + Sealed Envelope Shell when closed */}
              <div
                className={`relative mx-auto w-full overflow-hidden rounded-2xl border transition-all duration-700 ease-out ${
                  isOpen
                    ? 'border-[#D6AF62]/35 bg-[#0F1E3A] shadow-[0_32px_90px_rgba(0,0,0,0.55)]'
                    : 'aspect-[16/10] border-[#D6AF62]/30 bg-gradient-to-br from-[#162C52] via-[#10203E] to-[#0A1428] shadow-[0_28px_70px_rgba(0,0,0,0.52)]'
                }`}
              >
                {/* Decorative inner gold hairline border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-xl border border-[#D6AF62]/18"
                />

                {/* Top Triangular Flap (visible during closed/opening transition) */}
                <div
                  aria-hidden="true"
                  className={`envelope-flap pointer-events-none absolute inset-x-0 top-0 z-20 transition-opacity duration-500 ${
                    isOpen ? 'opacity-0' : 'h-[58%] opacity-100'
                  }`}
                >
                  <svg
                    viewBox="0 0 600 220"
                    preserveAspectRatio="none"
                    className="h-full w-full drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
                  >
                    <defs>
                      <linearGradient id="flapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1B3560" />
                        <stop offset="100%" stopColor="#0E1C36" />
                      </linearGradient>
                    </defs>
                    <polygon points="0,0 600,0 300,210" fill="url(#flapGrad)" />
                    <polyline
                      points="4,2 300,206 596,2"
                      fill="none"
                      stroke="#D6AF62"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>

                {/* Envelope Bottom Diagonal Folds (closed visual) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 375"
                  preserveAspectRatio="none"
                  className={`pointer-events-none absolute inset-0 z-10 h-full w-full transition-opacity duration-500 ${
                    isOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  <polygon points="0,0 0,375 300,195" fill="rgba(13, 27, 52, 0.78)" />
                  <polygon points="600,0 600,375 300,195" fill="rgba(11, 22, 44, 0.85)" />
                  <polygon points="0,375 600,375 300,185" fill="rgba(20, 39, 71, 0.92)" />
                  <polyline
                    points="0,375 300,185 600,375"
                    fill="none"
                    stroke="#D6AF62"
                    strokeOpacity="0.28"
                    strokeWidth="1.25"
                  />
                </svg>

                {/* Wax Seal & Address Label when closed */}
                {!isOpen && (
                  <button
                    type="button"
                    onClick={onToggleOpen}
                    aria-label="باز کردن پاکت نامه"
                    className="group absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 px-6 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#D6AF62] cursor-pointer"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F3DFA8]/70 bg-gradient-to-br from-[#E2BE73] via-[#D6AF62] to-[#9B742E] text-[#0A1428] shadow-[0_10px_30px_rgba(214,175,98,0.42)] transition-transform duration-300 group-hover:scale-105 sm:h-20 sm:w-20">
                      <span className="text-xl font-bold sm:text-2xl">پ</span>
                    </span>
                    <span className="text-center text-sm font-medium text-[#E9EEF7]/88 sm:text-base">
                      تقدیم به عزیزترین پدر دنیا
                    </span>
                  </button>
                )}

                {/* Revealed Letter Sheet */}
                <article
                  aria-hidden={!isOpen}
                  className={`envelope-letter relative z-20 ${
                    isOpen
                      ? 'translate-y-0 opacity-100 px-6 py-10 sm:px-12 sm:py-12'
                      : 'pointer-events-none max-h-0 translate-y-10 overflow-hidden opacity-0'
                  }`}
                >
                  <div className="mx-auto max-w-[52ch]">
                    <div className="mb-8 flex items-center justify-between border-b border-[#D6AF62]/25 pb-5">
                      <span className="text-sm font-semibold text-[#D6AF62]">
                        روز پدر مبارک
                      </span>
                      <span className="text-xs text-[#E9EEF7]/60">
                        با تمام عشق و احترام
                      </span>
                    </div>

                    <div className="space-y-6 text-right text-base leading-[2] text-[#E9EEF7] sm:text-lg sm:leading-[2.1]">
                      <p className="text-xl font-bold text-[#F3DFA8] sm:text-2xl">
                        بابای عزیزم،
                      </p>

                      <p className="text-[#E9EEF7]/92">
                        شاید هیچ کلمه‌ای نتواند تمام احساسم را بیان کند. ممنونم برای تمام زحمت‌ها، مهربانی‌ها، حمایت‌ها و لحظه‌هایی که برای من وقت گذاشتی.
                      </p>

                      <p className="text-[#E9EEF7]/92">
                        امیدوارم همیشه سالم، خوشحال و موفق باشی.
                      </p>

                      <div className="pt-4">
                        <p className="font-semibold text-[#E9EEF7]">
                          دوستت دارم بابا.
                        </p>
                        <p className="mt-2 text-lg font-bold text-[#F3DFA8] sm:text-xl">
                          روزت مبارک ❤️
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>

          {/* Primary Open / Close Control */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onToggleOpen}
              aria-expanded={isOpen}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-l from-[#E2BE73] to-[#C69B49] px-7 py-3 text-sm font-bold text-[#0A1428] shadow-[0_12px_32px_rgba(214,175,98,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(214,175,98,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6AF62] whitespace-nowrap shrink-0 cursor-pointer sm:text-base"
            >
              {isOpen ? (
                <>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>بستن نامه</span>
                </>
              ) : (
                <>
                  <MailOpen className="h-4 w-4" aria-hidden="true" />
                  <span>نامه‌ام را باز کن</span>
                </>
              )}
            </button>

            {isOpen && (
              <button
                type="button"
                onClick={onContinue}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#E9EEF7]/20 bg-[#142747]/55 px-6 py-3 text-sm font-medium text-[#E9EEF7] transition-colors hover:border-[#42C7D9]/55 hover:text-[#42C7D9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#42C7D9] whitespace-nowrap shrink-0 cursor-pointer"
              >
                ادامه تا جشن پایانی
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
