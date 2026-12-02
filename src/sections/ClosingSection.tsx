import {Expand, HeartHandshake} from 'lucide-react';
import {CopticCrossDivider} from '../components/CopticCrossDivider';
import type {LightboxImageItem} from '../components/LightboxModal';
import {CLOSING_GOAL_CONTENT} from '../data/schoolInfo';

interface ClosingSectionProps {
  onOpenLightbox: (items: LightboxImageItem[], startIndex: number) => void;
}

export function ClosingSection({onOpenLightbox}: ClosingSectionProps) {
  const closingLightboxItem: LightboxImageItem[] = [
    {
      id: 'closing-group-photo',
      title: CLOSING_GOAL_CONTENT.imageAlt,
      caption: CLOSING_GOAL_CONTENT.quote,
      image: CLOSING_GOAL_CONTENT.image,
    },
  ];

  return (
    <section
      id="closing"
      className="py-16 sm:py-24 bg-[#FAF8F3] dark:bg-[#070E24] transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#C89B2B]/40 bg-white dark:bg-[#101E4A] overflow-hidden shadow-md">
          {/* Group Photo Showcase with Smooth Hover & Click-to-Enlarge */}
          <div className="relative group overflow-hidden bg-[#0E2460]">
            <button
              type="button"
              onClick={() => onOpenLightbox(closingLightboxItem, 0)}
              aria-label="عرض الصورة الجماعية بحجم أكبر"
              className="relative block w-full overflow-hidden text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E6C24B]"
            >
              <div className="aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
                <img
                  src={CLOSING_GOAL_CONTENT.image}
                  alt={CLOSING_GOAL_CONTENT.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08122E]/75 via-transparent to-transparent opacity-40 group-hover:opacity-70 transition-opacity duration-300"
                aria-hidden="true"
              />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-xl bg-white/95 dark:bg-[#0E2460]/95 px-3.5 py-2 text-xs font-bold text-[#0E2460] dark:text-[#E6C24B] shadow-lg transition-all duration-200 group-hover:scale-105 group-hover:bg-[#E6C24B] group-hover:text-[#0E2460]">
                <Expand className="h-4 w-4" />
                <span>تكبير الصورة</span>
              </span>
            </button>
          </div>

          {/* Goal & Mission Statement */}
          <div className="px-6 py-10 sm:px-12 sm:py-12 text-center">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#8A1624] dark:text-[#E6C24B]">
              <HeartHandshake className="h-4 w-4" />
              <span>{CLOSING_GOAL_CONTENT.eyebrow}</span>
            </div>

            <CopticCrossDivider tone="gold" className="my-4" />

            <blockquote className="mx-auto max-w-4xl font-display-ar text-2xl sm:text-3xl lg:text-[2.15rem] font-bold leading-relaxed text-[#0E2460] dark:text-white text-balance">
              «{CLOSING_GOAL_CONTENT.quote}»
            </blockquote>

            <p className="mt-4 text-xs sm:text-sm text-[#525A70] dark:text-slate-300">
              {CLOSING_GOAL_CONTENT.caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
