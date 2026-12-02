import {Award, BookOpenCheck, Expand, Music2, Trophy} from 'lucide-react';
import type {LightboxImageItem} from '../components/LightboxModal';
import {SectionHeader} from '../components/SectionHeader';
import {COMPETITIONS_SECTION_HEADER, SCHOOL_COMPETITIONS} from '../data/competitions';

interface CompetitionsSectionProps {
  onOpenLightbox: (items: LightboxImageItem[], startIndex: number) => void;
}

export function CompetitionsSection({onOpenLightbox}: CompetitionsSectionProps) {
  const imageItems: LightboxImageItem[] = SCHOOL_COMPETITIONS.filter((c) => c.image).map((c) => ({
    id: c.id,
    title: c.title,
    caption: c.description,
    image: c.image!,
  }));

  return (
    <section
      id="competitions"
      className="py-16 sm:py-24 bg-[#FAF8F3] dark:bg-[#070E24] transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={COMPETITIONS_SECTION_HEADER.eyebrow}
          title={COMPETITIONS_SECTION_HEADER.title}
          description={COMPETITIONS_SECTION_HEADER.description}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {SCHOOL_COMPETITIONS.map((comp) => {
            const isReading = comp.id === 'iqra-w-ertaqi';

            return (
              <article
                key={comp.id}
                className="group rounded-3xl border border-[#0E2460]/12 dark:border-[#E6C24B]/25 bg-white dark:bg-[#101E4A] overflow-hidden flex flex-col justify-between shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#C89B2B]/65"
              >
                {/* Visual Emblem / Trophy Showcase */}
                <div className="relative border-b border-[#0E2460]/10 dark:border-white/10 bg-gradient-to-b from-[#F2EDE2]/60 to-white dark:from-[#0A1436] dark:to-[#101E4A] p-6 sm:p-8 flex items-center justify-center">
                  <span className="absolute top-4 right-5 font-display-ar text-2xl font-bold text-[#C89B2B]/70 tabular-nums">
                    {comp.order}
                  </span>

                  {comp.image ? (
                    <button
                      type="button"
                      onClick={() => {
                        const idx = imageItems.findIndex((i) => i.id === comp.id);
                        if (idx >= 0) onOpenLightbox(imageItems, idx);
                      }}
                      aria-label={`عرض شعار ${comp.title} بحجم أكبر`}
                      className="relative h-56 w-56 sm:h-64 sm:w-64 rounded-2xl bg-white p-3 border border-[#C89B2B]/40 shadow-sm overflow-hidden transition-all duration-300 group-hover:scale-[1.03] group-hover:shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1B49C8]"
                    >
                      <img
                        src={comp.image}
                        alt={comp.imageAlt || comp.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-2.5 left-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0E2460]/85 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <Expand className="h-4 w-4" />
                      </span>
                    </button>
                  ) : (
                    <div className="relative h-56 w-56 sm:h-64 sm:w-64 rounded-2xl bg-gradient-to-br from-[#0E2460] via-[#133287] to-[#1B49C8] dark:from-[#070E24] dark:to-[#133287] border border-[#E6C24B]/50 p-6 flex flex-col items-center justify-center text-center shadow-sm transition-transform duration-300 group-hover:scale-[1.03]">
                      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#E6C24B]/70 bg-white/10 text-[#E6C24B] shadow-inner transition-transform duration-300 group-hover:scale-110">
                        <Trophy className="h-11 w-11" />
                        <Music2 className="h-5 w-5 absolute -bottom-1 -right-1 rounded-full bg-[#0E2460] p-1 text-[#E6C24B] border border-[#E6C24B]" />
                      </div>
                      <p className="mt-4 font-display-ar text-2xl font-bold text-white">
                        {comp.title}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#E6C24B]">
                        ٣ ألحان مناسبات · اختبار كل شهر
                      </p>
                    </div>
                  )}
                </div>

                {/* Competition Details */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#8A1624] dark:text-[#E6C24B]">
                      <span>{comp.category}</span>
                      {comp.motto && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#1B49C8] dark:text-slate-300">{comp.motto}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-display-ar text-2xl sm:text-3xl font-bold text-[#0E2460] dark:text-white">
                      {comp.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525A70] dark:text-slate-300">
                      {comp.description}
                    </p>

                    <div className="mt-6 space-y-3.5">
                      {comp.highlights.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-xl border border-[#0E2460]/10 dark:border-white/10 bg-[#FAF8F3] dark:bg-[#091230] p-4"
                        >
                          <div className="flex items-center gap-2 text-xs font-bold text-[#1B49C8] dark:text-[#E6C24B]">
                            {isReading ? (
                              <BookOpenCheck className="h-4 w-4 shrink-0" />
                            ) : (
                              <Music2 className="h-4 w-4 shrink-0" />
                            )}
                            <span>{item.label}</span>
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#161B2E] dark:text-slate-200">
                            {item.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Honor & Reward Callout */}
                  <div className="mt-6 pt-5 border-t border-[#0E2460]/10 dark:border-white/10 flex items-start gap-3">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#C89B2B]/15 text-[#8A1624] dark:text-[#E6C24B]">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#8A1624] dark:text-[#E6C24B]">
                        التكريم والجائزة
                      </p>
                      <p className="mt-0.5 text-sm sm:text-base font-bold text-[#0E2460] dark:text-white">
                        {comp.reward}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
