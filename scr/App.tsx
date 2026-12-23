/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, Compass, RotateCcw, Shield, Sparkles, Star } from 'lucide-react';
import { AmbientParticles } from './components/AmbientParticles';
import { AudioPlayer } from './components/AudioPlayer';
import { Header } from './components/Header';
import { SectionEnvelope } from './components/SectionEnvelope';

const HERO_IMAGE_URL = '/src/assets/images/hero_father_child_warm_1797969857032.jpg';
const HORIZON_IMAGE_URL = '/src/assets/images/horizon_father_child_1797969841817.jpg';

const SPECIAL_MESSAGE_TEXT =
  'چون همیشه کنارم بودی، چون از من حمایت کردی، چون با تلاش‌هایت به من یاد دادی که هیچ‌وقت تسلیم نشوم. شاید همیشه نتوانسته باشم به زبان بیاورم، اما می‌خواهم بدانی که چقدر برایم ارزشمندی.';

const HERO_PILLARS = [
  {
    index: '۰۱',
    title: 'تکیه‌گاه من',
    description: 'برای تمام لحظاتی که کنارم بودی.',
    icon: Shield,
  },
  {
    index: '۰۲',
    title: 'آموزگار من',
    description: 'برای تمام چیزهایی که از تو یاد گرفتم.',
    icon: Compass,
  },
  {
    index: '۰۳',
    title: 'افتخار من',
    description: 'برای اینکه پدر من هستی.',
    icon: Star,
  },
];

function usePrefersReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReduced(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return prefersReduced;
}

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [horizonImgFailed, setHorizonImgFailed] = useState(false);

  const [messageInView, setMessageInView] = useState(false);
  const [pillarsInView, setPillarsInView] = useState(false);
  const [celebrationInView, setCelebrationInView] = useState(false);

  const [typedCount, setTypedCount] = useState(0);
  const [typewriterSeed, setTypewriterSeed] = useState(0);
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [celebrationBurstKey, setCelebrationBurstKey] = useState(0);

  const messageSectionRef = useRef<HTMLElement | null>(null);
  const pillarsSectionRef = useRef<HTMLElement | null>(null);
  const celebrationSectionRef = useRef<HTMLElement | null>(null);
  const celebrationBurstTriggeredRef = useRef(false);

  const scrollToSection = useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    [prefersReducedMotion]
  );

  // Observe sections for smooth entrance reveals and triggered effects
  useEffect(() => {
    if (prefersReducedMotion) {
      setMessageInView(true);
      setPillarsInView(true);
      setCelebrationInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target === messageSectionRef.current) {
            setMessageInView(true);
          } else if (entry.target === pillarsSectionRef.current) {
            setPillarsInView(true);
          } else if (entry.target === celebrationSectionRef.current) {
            setCelebrationInView(true);
            if (!celebrationBurstTriggeredRef.current) {
              celebrationBurstTriggeredRef.current = true;
              setCelebrationBurstKey((prev) => prev + 1);
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    if (messageSectionRef.current) observer.observe(messageSectionRef.current);
    if (pillarsSectionRef.current) observer.observe(pillarsSectionRef.current);
    if (celebrationSectionRef.current) observer.observe(celebrationSectionRef.current);

    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  // Tasteful Persian typewriter effect for Section 02
  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedCount(SPECIAL_MESSAGE_TEXT.length);
      return;
    }

    if (!messageInView) return;

    setTypedCount(0);
    const chars = Array.from(SPECIAL_MESSAGE_TEXT);
    let current = 0;

    const timer = window.setInterval(() => {
      current += 1;
      setTypedCount(current);
      if (current >= chars.length) {
        window.clearInterval(timer);
      }
    }, 34);

    return () => window.clearInterval(timer);
  }, [messageInView, prefersReducedMotion, typewriterSeed]);

  const chars = Array.from(SPECIAL_MESSAGE_TEXT);
  const displayedMessage = prefersReducedMotion
    ? SPECIAL_MESSAGE_TEXT
    : chars.slice(0, typedCount).join('');
  const isTypingComplete =
    prefersReducedMotion || typedCount >= chars.length;

  const handleStartSurprise = () => {
    setMessageInView(true);
    setTypewriterSeed((prev) => prev + 1);
    scrollToSection('message');
  };

  const handleReplayTypewriter = () => {
    setMessageInView(true);
    setTypewriterSeed((prev) => prev + 1);
  };

  const handleShowFullMessage = () => {
    setTypedCount(chars.length);
  };

  const handleCelebrateBurst = () => {
    setCelebrationBurstKey((prev) => prev + 1);
  };

  const handleReplayExperience = () => {
    setIsEnvelopeOpen(false);
    setTypedCount(0);
    celebrationBurstTriggeredRef.current = false;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    window.setTimeout(() => {
      setTypewriterSeed((prev) => prev + 1);
    }, 550);
  };

  return (
    <div dir="rtl" className="min-h-screen overflow-x-clip bg-[#0A1428] text-[#E9EEF7]">
      <Header onNavigate={scrollToSection} />

      <main>
        {/* SECTION 01 — HERO */}
        <section
          id="hero"
          aria-labelledby="hero-heading"
          className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-x-clip py-14 sm:py-20 lg:py-24"
        >
          {/* Ambient Background Lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_32%,rgba(66,199,217,0.16),transparent_52%),radial-gradient(ellipse_at_24%_70%,rgba(214,175,98,0.14),transparent_48%)]"
          />
          <div className="pointer-events-none absolute inset-0">
            <AmbientParticles mode="ambient" />
          </div>

          <div className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
            {/* Hero Copy Column (Right in RTL) */}
            <div className="text-center lg:col-span-6 lg:text-right">
              <p className="animate-hero-in mb-4 text-sm font-medium text-[#D6AF62] sm:text-base">
                روز پدر مبارک
              </p>

              <h1
                id="hero-heading"
                className="animate-hero-in-delay-1 text-balance text-4xl font-extrabold leading-[1.3] tracking-tight text-[#E9EEF7] sm:text-5xl lg:text-[3.5rem]"
              >
                برای قهرمان زندگی من...
              </h1>

              <p className="animate-hero-in-delay-2 mt-4 text-3xl font-bold leading-tight gold-text-gradient sm:text-4xl lg:text-5xl">
                <span>بابا</span>{' '}
                <span className="text-[#E9EEF7]" aria-label="قلب">
                  ❤️
                </span>
              </p>

              <p className="animate-hero-in-delay-2 mx-auto mt-6 max-w-xl text-base leading-[1.9] text-[#E9EEF7]/80 sm:text-lg lg:mx-0">
                بعضی قهرمان‌ها شنل ندارند؛ فقط نامشان پدر است.
              </p>

              <div className="animate-hero-in-delay-3 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                <button
                  type="button"
                  onClick={handleStartSurprise}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-l from-[#E4C278] to-[#C49946] px-8 py-3.5 text-sm font-bold text-[#0A1428] shadow-[0_14px_40px_rgba(214,175,98,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_46px_rgba(214,175,98,0.44)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6AF62] whitespace-nowrap shrink-0 cursor-pointer sm:text-base"
                >
                  <span>شروع سورپرایز من برای بابا</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Hero Artistic Visual Column (Left in RTL) */}
            <div className="animate-hero-in-delay-2 lg:col-span-6">
              <div className="animate-gentle-float relative mx-auto max-w-[600px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(circle_at_60%_40%,rgba(66,199,217,0.22),transparent_60%),radial-gradient(circle_at_30%_75%,rgba(214,175,98,0.2),transparent_58%)] blur-2xl"
                />

                <div className="relative overflow-hidden rounded-3xl border border-[#E9EEF7]/12 bg-[#071022] shadow-[0_32px_90px_rgba(0,0,0,0.62)]">
                  {heroImgFailed ? (
                    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#142747] via-[#0A1428] to-[#081224] p-8 text-center">
                      <Shield className="mb-4 h-12 w-12 text-[#D6AF62]/80" aria-hidden="true" />
                      <p className="text-lg font-semibold text-[#E9EEF7]">
                        بابا، قهرمان همیشگی من
                      </p>
                    </div>
                  ) : (
                    <img
                      src={HERO_IMAGE_URL}
                      alt="تصویر هنری پدر و فرزند در کنار هم با نورپردازی طلایی و فیروزه‌ای"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="aspect-[4/3] w-full object-cover object-center"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1428]/55 via-transparent to-[#0A1428]/15"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02 — A SPECIAL MESSAGE */}
        <section
          id="message"
          ref={messageSectionRef}
          aria-labelledby="message-heading"
          className="relative overflow-x-clip border-t border-[#E9EEF7]/8 py-24 sm:py-32"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(66,199,217,0.09),transparent_58%)]"
          />

          <div className="relative mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
            <div
              className={`reveal-section ${messageInView ? 'is-visible' : ''} text-center`}
            >
              <p className="mb-3 text-sm font-medium text-[#42C7D9]">فصل دوم</p>

              <h2
                id="message-heading"
                className="text-balance text-3xl font-bold leading-snug tracking-tight text-[#E9EEF7] sm:text-4xl lg:text-[2.6rem]"
              >
                بابا، می‌دونی چرا قهرمان منی؟
              </h2>

              <div className="mx-auto mt-10 rounded-3xl glass-surface-gold px-6 py-10 text-right shadow-[0_28px_80px_rgba(0,0,0,0.42)] sm:px-12 sm:py-14">
                <div
                  aria-hidden="true"
                  className="mb-7 h-px w-16 bg-gradient-to-l from-[#D6AF62] to-transparent"
                />

                <p className="min-h-[8.5rem] text-lg leading-[2.1] font-normal text-[#E9EEF7] sm:min-h-[7.5rem] sm:text-xl sm:leading-[2.2] lg:text-[1.375rem]">
                  <span>{displayedMessage}</span>
                  {!isTypingComplete && (
                    <span
                      aria-hidden="true"
                      className="animate-caret mr-1 inline-block h-[1.15em] w-[2px] align-middle bg-[#D6AF62]"
                    />
                  )}
                </p>

                <span className="sr-only">{SPECIAL_MESSAGE_TEXT}</span>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E9EEF7]/10 pt-6">
                  <div className="flex items-center gap-3">
                    {!isTypingComplete && !prefersReducedMotion ? (
                      <button
                        type="button"
                        onClick={handleShowFullMessage}
                        className="rounded-full border border-[#E9EEF7]/20 px-4 py-2 text-xs font-medium text-[#E9EEF7]/85 transition-colors hover:border-[#D6AF62]/60 hover:text-[#F3DFA8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6AF62] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        نمایش کامل متن
                      </button>
                    ) : (
                      !prefersReducedMotion && (
                        <button
                          type="button"
                          onClick={handleReplayTypewriter}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#E9EEF7]/20 px-4 py-2 text-xs font-medium text-[#E9EEF7]/85 transition-colors hover:border-[#D6AF62]/60 hover:text-[#F3DFA8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6AF62] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>پخش دوباره پیام</span>
                        </button>
                      )
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection('first-hero')}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#D6AF62] transition-colors hover:text-[#F3DFA8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6AF62] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>فصل بعدی</span>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03 — MY FIRST HERO */}
        <section
          id="first-hero"
          ref={pillarsSectionRef}
          aria-labelledby="first-hero-heading"
          className="relative overflow-x-clip border-t border-[#E9EEF7]/8 py-24 sm:py-32"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(214,175,98,0.1),transparent_54%)]"
          />

          <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div
              className={`reveal-section ${pillarsInView ? 'is-visible' : ''} mx-auto mb-12 max-w-2xl text-center`}
            >
              <p className="mb-3 text-sm font-medium text-[#D6AF62]">فصل سوم</p>
              <h2
                id="first-hero-heading"
                className="text-balance text-3xl font-bold tracking-tight text-[#E9EEF7] sm:text-4xl lg:text-[2.6rem]"
              >
                اولین قهرمان زندگی من
              </h2>
            </div>

            {/* Wide Cinematic Illustration */}
            <div
              className={`reveal-section ${pillarsInView ? 'is-visible' : ''} relative mb-10 overflow-hidden rounded-3xl border border-[#E9EEF7]/12 bg-[#071022] shadow-[0_32px_90px_rgba(0,0,0,0.55)]`}
            >
              {horizonImgFailed ? (
                <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-gradient-to-tr from-[#0A1428] via-[#142747] to-[#0E2438] p-8 text-center">
                  <Compass className="mb-4 h-12 w-12 text-[#42C7D9]/80" aria-hidden="true" />
                  <p className="text-xl font-semibold text-[#E9EEF7]">
                    همراه همیشگی در مسیر زندگی
                  </p>
                </div>
              ) : (
                <img
                  src={HORIZON_IMAGE_URL}
                  alt="پدر و فرزند دست در دست هم در حال قدم زدن به سوی افقی درخشان"
                  referrerPolicy="no-referrer"
                  onError={() => setHorizonImgFailed(true)}
                  className="aspect-[16/9] w-full max-h-[580px] object-cover object-[50%_52%]"
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1428]/78 via-[#0A1428]/18 to-transparent"
              />
            </div>

            {/* Three Premium Glassmorphism Cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
              {HERO_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.title}
                    style={{
                      transitionDelay: prefersReducedMotion ? '0ms' : `${idx * 100}ms`,
                    }}
                    className={`reveal-section ${
                      pillarsInView ? 'is-visible' : ''
                    } group glass-surface rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#D6AF62]/40`}
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D6AF62]/30 bg-[#D6AF62]/10 text-[#D6AF62] transition-colors group-hover:bg-[#D6AF62]/18">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-medium tabular-nums text-[#E9EEF7]/45">
                        {pillar.index}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#E9EEF7]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-base leading-[1.85] text-[#E9EEF7]/75">
                      {pillar.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 04 — A LETTER FOR DAD */}
        <SectionEnvelope
          isOpen={isEnvelopeOpen}
          onToggleOpen={() => setIsEnvelopeOpen((prev) => !prev)}
          onContinue={() => scrollToSection('celebration')}
        />

        {/* SECTION 05 — FINAL CELEBRATION */}
        <section
          id="celebration"
          ref={celebrationSectionRef}
          aria-labelledby="celebration-heading"
          className="relative flex min-h-[78svh] items-center overflow-x-clip border-t border-[#E9EEF7]/8 py-24 sm:py-32"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(214,175,98,0.2),transparent_56%),radial-gradient(ellipse_at_50%_80%,rgba(66,199,217,0.12),transparent_52%)]"
          />

          <div className="pointer-events-none absolute inset-0">
            <AmbientParticles
              mode="celebration"
              burstKey={celebrationBurstKey}
            />
          </div>

          <div
            className={`reveal-section ${
              celebrationInView ? 'is-visible' : ''
            } relative z-10 mx-auto max-w-[820px] px-4 text-center sm:px-6 lg:px-8`}
          >
            <p className="mb-4 text-sm font-medium text-[#D6AF62]">
              پایان آغازِ قدردانی
            </p>

            <h2
              id="celebration-heading"
              className="text-balance text-3xl font-extrabold leading-[1.35] tracking-tight gold-text-gradient sm:text-5xl lg:text-[3.4rem]"
            >
              روزت مبارک بهترین بابای دنیا
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-[1.9] text-[#E9EEF7]/86 sm:text-xl">
              بهترین هدیه زندگی من، داشتن توست.
            </p>

            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button
                type="button"
                onClick={handleReplayExperience}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-l from-[#E4C278] to-[#C49946] px-8 py-3 text-sm font-bold text-[#0A1428] shadow-[0_14px_38px_rgba(214,175,98,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_46px_rgba(214,175,98,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6AF62] whitespace-nowrap shrink-0 cursor-pointer sm:text-base"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>مرور دوباره تجربه</span>
              </button>

              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={handleCelebrateBurst}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#D6AF62]/45 bg-[#142747]/55 px-6 py-3 text-sm font-medium text-[#F3DFA8] transition-colors hover:border-[#D6AF62] hover:bg-[#142747]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6AF62] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4 text-[#D6AF62]" aria-hidden="true" />
                  <span>بارش نور طلایی</span>
                </button>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E9EEF7]/8 bg-[#081020]/90 pt-8 pb-20 sm:py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-4 text-center text-xs text-[#E9EEF7]/55 sm:flex-row sm:px-6 lg:px-8">
          <p>ساخته‌شده با تمام عشق و قدردانی برای بابا</p>
          <p className="text-[#E9EEF7]/45">روز پدر مبارک</p>
        </div>
      </footer>

      <AudioPlayer />
    </div>
  );
}
