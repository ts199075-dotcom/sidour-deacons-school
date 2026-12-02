import {BookHeart, CalendarCheck2, Compass, Target} from 'lucide-react';
import {SectionHeader} from '../components/SectionHeader';
import {ABOUT_CONTENT, SCHOOL_INFO} from '../data/schoolInfo';

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[#FAF8F3] dark:bg-[#070E24] transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={ABOUT_CONTENT.eyebrow}
          title={ABOUT_CONTENT.heading}
          description={SCHOOL_INFO.churchName}
        />

        {/* Main Institutional Overview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Narrative & Founding Card */}
          <div className="lg:col-span-7 rounded-2xl border border-[#0E2460]/12 dark:border-[#E6C24B]/20 bg-white dark:bg-[#101E4A] p-6 sm:p-9 flex flex-col justify-between shadow-xs transition-colors duration-200">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#8A1624] dark:text-[#E6C24B] font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarCheck2 className="h-4 w-4" />
                  تاريخ التأسيس: <span className="tabular-nums">{SCHOOL_INFO.foundingDate}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#525A70] dark:text-slate-300">خدمة تعليمية كنسية متواصلة</span>
              </div>

              <h3 className="mt-4 font-display-ar text-2xl sm:text-3xl font-bold text-[#0E2460] dark:text-white">
                منارة لتعليم التسبيح والليتورجيا
              </h3>

              <p className="mt-4 text-base sm:text-[1.05rem] leading-[1.9] text-[#161B2E] dark:text-slate-200">
                {ABOUT_CONTENT.overview}
              </p>

              <p className="mt-4 rounded-xl bg-[#F2EDE2]/75 dark:bg-[#091230] px-4 py-3 text-xs sm:text-sm text-[#525A70] dark:text-slate-300 leading-relaxed">
                {ABOUT_CONTENT.editableChurchHistoryNote}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#0E2460]/10 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-2 text-[#1B49C8] dark:text-[#E6C24B] font-bold text-sm">
                  <Target className="h-4 w-4 shrink-0" />
                  <span>{ABOUT_CONTENT.goalTitle}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#525A70] dark:text-slate-300">
                  {ABOUT_CONTENT.goalText}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-[#8A1624] dark:text-[#E6C24B] font-bold text-sm">
                  <Compass className="h-4 w-4 shrink-0" />
                  <span>{ABOUT_CONTENT.visionTitle}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#525A70] dark:text-slate-300">
                  {ABOUT_CONTENT.visionText}
                </p>
              </div>
            </div>
          </div>

          {/* Importance of Coptic Heritage Column */}
          <div className="lg:col-span-5 rounded-2xl bg-[#0E2460] dark:bg-[#0A1436] border border-transparent dark:border-[#E6C24B]/20 text-white p-6 sm:p-9 flex flex-col justify-between shadow-sm">
            <div>
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#E6C24B]">
                <BookHeart className="h-4 w-4" />
                <span>رسالتنا للأجيال الجديدة</span>
              </div>
              <h3 className="mt-3 font-display-ar text-2xl font-bold leading-snug text-white">
                {ABOUT_CONTENT.heritageImportanceTitle}
              </h3>

              <div className="mt-6 space-y-5 divide-y divide-white/12">
                {ABOUT_CONTENT.heritageImportancePoints.map((point, index) => (
                  <div key={point.title} className={index > 0 ? 'pt-5' : ''}>
                    <h4 className="font-display-ar text-lg font-bold text-[#E6C24B]">
                      {String(index + 1).padStart(2, '0')}. {point.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/15 flex items-center justify-between text-xs text-slate-300">
              <span>متاح لجميع الفئات العمرية</span>
              <a
                href="#classes"
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-semibold text-[#E6C24B] hover:bg-white/10 transition-colors"
              >
                استعراض المراحل الدراسية ←
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
