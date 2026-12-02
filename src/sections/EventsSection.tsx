import {Award, CalendarDays, Expand, Sparkles} from 'lucide-react';
import type {LightboxImageItem} from '../components/LightboxModal';
import {SectionHeader} from '../components/SectionHeader';
import {SCHOOL_EVENTS} from '../data/events';

interface EventsSectionProps {
  onOpenLightbox: (items: LightboxImageItem[], startIndex: number) => void;
}

export function EventsSection({onOpenLightbox}: EventsSectionProps) {
  const eventImages: LightboxImageItem[] = SCHOOL_EVENTS.filter((e) => e.image).map((e) => ({
    id: e.id,
    title: e.title,
    caption: e.description,
    image: e.image!,
  }));

  return (
    <section
      id="events"
      className="py-16 sm:py-24 bg-[#F2EDE2]/70 dark:bg-[#0B1536] border-y border-[#0E2460]/10 dark:border-white/10 transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="الحياة الكنسية والأنشطة"
          title="الحفلات والأنشطة والمسابقات"
          description="توثيق مشاركات المدرسة في حفلات التكريم والمسابقات الكنسية."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SCHOOL_EVENTS.map((ev, index) => {
            const hasImage = Boolean(ev.image);
            return (
              <article
                key={ev.id}
                className="group rounded-2xl border border-[#0E2460]/12 dark:border-[#E6C24B]/20 bg-white dark:bg-[#101E4A] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#1B49C8]/45 dark:hover:border-[#E6C24B]/55"
              >
                {hasImage && (
                  <button
                    type="button"
                    onClick={() => {
                      const idx = eventImages.findIndex((i) => i.id === ev.id);
                      if (idx >= 0) onOpenLightbox(eventImages, idx);
                    }}
                    className="relative aspect-[16/9] w-full overflow-hidden bg-[#0E2460]/10 text-start cursor-pointer"
                  >
                    <img
                      src={ev.image}
                      alt={ev.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/90 text-[#0E2460]">
                      <Expand className="h-4 w-4" />
                    </span>
                  </button>
                )}

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B49C8]/10 dark:bg-[#E6C24B]/15 text-[#1B49C8] dark:text-[#E6C24B] transition-colors duration-200 group-hover:bg-[#1B49C8] group-hover:text-white dark:group-hover:bg-[#E6C24B] dark:group-hover:text-[#0E2460]">
                        {index === 0 ? <Sparkles className="h-5 w-5" /> : <Award className="h-5 w-5" />}
                      </div>
                      <span className="font-display-ar text-2xl font-bold text-[#C89B2B]/65 dark:text-[#E6C24B]/70 tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#8A1624] dark:text-[#E6C24B]">
                      <span>{ev.category}</span>
                      {ev.date && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[#525A70] dark:text-slate-300">
                            <CalendarDays className="h-3.5 w-3.5 text-[#1B49C8] dark:text-[#E6C24B]" />
                            {ev.date}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-display-ar text-2xl font-bold text-[#0E2460] dark:text-white">
                      {ev.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525A70] dark:text-slate-300">
                      {ev.description}
                    </p>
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
