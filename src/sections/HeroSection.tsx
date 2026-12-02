import {ArrowDown, Calendar, Clock, Sparkles} from 'lucide-react';
import {motion} from 'motion/react';
import {CopticCrossDivider} from '../components/CopticCrossDivider';
import type {LightboxImageItem} from '../components/LightboxModal';
import {CLERGY_PORTRAITS, SCHOOL_INFO} from '../data/schoolInfo';

interface HeroSectionProps {
  onOpenLightbox: (items: LightboxImageItem[], startIndex: number) => void;
}

export function HeroSection({onOpenLightbox}: HeroSectionProps) {
  const heroLightboxItems: LightboxImageItem[] = [
    {
      id: 'hero-pope',
      title: CLERGY_PORTRAITS.pope.name,
      caption: CLERGY_PORTRAITS.pope.subtitle,
      image: CLERGY_PORTRAITS.pope.image,
    },
    {
      id: 'hero-logo',
      title: SCHOOL_INFO.name,
      caption: SCHOOL_INFO.churchName,
      image: SCHOOL_INFO.logo,
    },
    {
      id: 'hero-abouna',
      title: CLERGY_PORTRAITS.supervisor.name,
      caption: CLERGY_PORTRAITS.supervisor.subtitle,
      image: CLERGY_PORTRAITS.supervisor.image,
    },
    {
      id: 'hero-bishop',
      title: CLERGY_PORTRAITS.bishop.name,
      caption: CLERGY_PORTRAITS.bishop.subtitle,
      image: CLERGY_PORTRAITS.bishop.image,
    },
  ];

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-[#0E2460] via-[#133287] to-[#1B49C8] dark:from-[#040817] dark:via-[#081232] dark:to-[#0E2460] text-white transition-colors duration-300"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 18%, rgba(230,194,75,0.45), transparent 55%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
          {/* RIGHT IN RTL: قداسة البابا تواضروس الثاني */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="order-2 lg:order-1 lg:col-span-3 flex flex-col items-center text-center"
          >
            <button
              type="button"
              onClick={() => onOpenLightbox(heroLightboxItems, 0)}
              aria-label={`عرض صورة ${CLERGY_PORTRAITS.pope.name}`}
              className="group relative w-48 sm:w-56 lg:w-full max-w-[230px] rounded-t-[999px] rounded-b-2xl border-2 border-[#E6C24B]/70 bg-white dark:bg-[#0D1A42] p-2 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E6C24B] hover:shadow-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-t-[999px] rounded-b-xl bg-white dark:bg-[#091230]">
                <img
                  src={CLERGY_PORTRAITS.pope.image}
                  alt={CLERGY_PORTRAITS.pope.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </div>
            </button>
            <p className="mt-3 text-xs font-medium text-[#E6C24B]">
              {CLERGY_PORTRAITS.pope.roleTitle}
            </p>
            <h2 className="mt-0.5 font-display-ar text-xl font-bold text-white">
              {CLERGY_PORTRAITS.pope.name}
            </h2>
          </motion.div>

          {/* CENTER: الشعار + العنوان الترحيبي + نص البركة + أبونا مينا */}
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
            className="order-1 lg:order-2 lg:col-span-6 flex flex-col items-center text-center"
          >
            {/* School Emblem */}
            <button
              type="button"
              onClick={() => onOpenLightbox(heroLightboxItems, 1)}
              aria-label={`عرض شعار ${SCHOOL_INFO.name}`}
              className="group relative p-1.5 rounded-full bg-gradient-to-b from-[#E6C24B] to-[#C89B2B] shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(230,194,75,0.4)] cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <div className="h-32 w-32 sm:h-40 sm:w-40 rounded-full overflow-hidden bg-white">
                <img
                  src={SCHOOL_INFO.logo}
                  alt={`شعار ${SCHOOL_INFO.name}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </button>

            <p className="mt-4 font-coptic text-sm sm:text-base text-[#E6C24B] tracking-wide">
              {SCHOOL_INFO.copticName}
            </p>

            <h1 className="mt-2 font-display-ar text-3xl sm:text-4xl lg:text-[2.85rem] font-bold leading-snug text-white text-balance">
              {SCHOOL_INFO.welcomeTitle}
            </h1>

            <CopticCrossDivider tone="light" className="my-4" />

            <p className="max-w-2xl text-sm sm:text-base lg:text-[1.06rem] leading-loose text-slate-100 font-medium">
              {SCHOOL_INFO.blessingStatement}
            </p>

            {/* Supervising Father Card (أبونا مينا عبد الشهيد) */}
            <div className="group mt-6 w-full max-w-lg rounded-2xl border border-[#E6C24B]/40 bg-[#0A1944]/75 backdrop-blur-sm p-3.5 sm:p-4 flex items-center gap-4 text-start shadow-lg transition-all duration-300 hover:border-[#E6C24B] hover:bg-[#0A1944]/90 hover:-translate-y-0.5">
              <button
                type="button"
                onClick={() => onOpenLightbox(heroLightboxItems, 2)}
                aria-label={`عرض صورة ${CLERGY_PORTRAITS.supervisor.name}`}
                className="h-16 w-16 sm:h-20 sm:w-20 rounded-xl overflow-hidden border border-[#E6C24B]/60 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <img
                  src={CLERGY_PORTRAITS.supervisor.image}
                  alt={CLERGY_PORTRAITS.supervisor.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                />
              </button>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#E6C24B]">
                  {CLERGY_PORTRAITS.supervisor.roleTitle}
                </p>
                <p className="mt-0.5 font-display-ar text-lg sm:text-xl font-bold text-white">
                  {CLERGY_PORTRAITS.supervisor.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-300 leading-relaxed">
                  {CLERGY_PORTRAITS.supervisor.subtitle}
                </p>
              </div>
            </div>

            {/* Hero Actions */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E6C24B] px-6 py-3 text-sm sm:text-base font-bold text-[#0E2460] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>اعرف المزيد عن المدرسة</span>
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#schedule"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm sm:text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 hover:border-[#E6C24B] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Clock className="h-4 w-4 text-[#E6C24B]" />
                <span>مواعيد الدراسة</span>
              </a>
            </div>
          </motion.div>

          {/* LEFT IN RTL: نيافة الأنبا ميخائيل */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
            className="order-3 lg:col-span-3 flex flex-col items-center text-center"
          >
            <button
              type="button"
              onClick={() => onOpenLightbox(heroLightboxItems, 3)}
              aria-label={`عرض صورة ${CLERGY_PORTRAITS.bishop.name}`}
              className="group relative w-48 sm:w-56 lg:w-full max-w-[230px] rounded-t-[999px] rounded-b-2xl border-2 border-[#E6C24B]/70 bg-[#8A1624]/30 dark:bg-[#0D1A42] p-2 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E6C24B] hover:shadow-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-t-[999px] rounded-b-xl bg-[#0E2460]">
                <img
                  src={CLERGY_PORTRAITS.bishop.image}
                  alt={CLERGY_PORTRAITS.bishop.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </div>
            </button>
            <p className="mt-3 text-xs font-medium text-[#E6C24B]">
              {CLERGY_PORTRAITS.bishop.roleTitle}
            </p>
            <h2 className="mt-0.5 font-display-ar text-xl font-bold text-white">
              {CLERGY_PORTRAITS.bishop.name}
            </h2>
          </motion.div>
        </div>

        {/* Institutional Operational Strip below Hero */}
        <div className="mt-10 rounded-2xl border border-white/15 bg-[#0A1944]/75 backdrop-blur-sm px-5 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-white/15 text-center">
            <div className="flex flex-col items-center justify-center py-1 sm:py-0">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#E6C24B] font-semibold">
                <Calendar className="h-3.5 w-3.5" />
                {SCHOOL_INFO.foundingLabel}
              </span>
              <span className="mt-1 font-display-ar text-lg font-bold text-white tabular-nums">
                {SCHOOL_INFO.foundingDate}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center pt-3 sm:pt-0">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#E6C24B] font-semibold">
                <Clock className="h-3.5 w-3.5" />
                موعد الدراسة الأسبوعي
              </span>
              <span className="mt-1 font-display-ar text-lg font-bold text-white tabular-nums">
                كل جمعة · 2:00م – 4:00م
              </span>
            </div>
            <div className="flex flex-col items-center justify-center pt-3 sm:pt-0">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#E6C24B] font-semibold">
                <Sparkles className="h-3.5 w-3.5" />
                نظام الدراسة
              </span>
              <span className="mt-1 font-display-ar text-lg font-bold text-white">
                ٣ ترمات سنوياً · لجميع الأعمار
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
