import {BookMarked, GraduationCap, Users} from 'lucide-react';
import {SectionHeader} from '../components/SectionHeader';
import {CURRICULUM_TRACK_NOTE, SCHOOL_CLASSES} from '../data/classes';

export function ClassesSection() {
  return (
    <section id="classes" className="py-16 sm:py-24 bg-[#FAF8F3] dark:bg-[#070E24] transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="الفصول والمراحل العمرية"
          title="المراحل الدراسية بالمدرسة"
          description="المدرسة متاحة لجميع الفئات العمرية، ومقسمة إلى فصول منظمة تضمن التدرج التعليمي السليم."
        />

        {/* Curriculum System Notice Banner */}
        <div className="mb-10 rounded-2xl border border-[#C89B2B]/40 bg-white dark:bg-[#101E4A] px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 shadow-xs">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C89B2B]/15 text-[#8A1624] dark:text-[#E6C24B]">
            <BookMarked className="h-5 w-5" />
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-[#161B2E] dark:text-slate-200">
            <strong className="font-bold text-[#0E2460] dark:text-[#E6C24B]">نظام المناهج للمراحل: </strong>
            {CURRICULUM_TRACK_NOTE}
          </p>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SCHOOL_CLASSES.map((stage) => (
            <article
              key={stage.id}
              className="group rounded-2xl border border-[#0E2460]/12 dark:border-[#E6C24B]/20 bg-white dark:bg-[#101E4A] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#1B49C8]/45 dark:hover:border-[#E6C24B]/60"
            >
              {stage.image ? (
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#F2EDE2] dark:bg-[#091230]">
                  <img
                    src={stage.image}
                    alt={stage.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="relative h-28 bg-gradient-to-l from-[#0E2460] to-[#1B49C8] dark:from-[#081232] dark:to-[#133287] px-6 flex items-center justify-between overflow-hidden">
                  <div className="relative z-10">
                    <span className="text-xs font-semibold text-[#E6C24B]">
                      المرحلة {stage.order}
                    </span>
                    <h3 className="mt-0.5 font-display-ar text-2xl font-bold text-white">
                      {stage.name}
                    </h3>
                  </div>
                  <div className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#E6C24B] transition-transform duration-200 group-hover:scale-110">
                    {stage.id === 'adults' ? (
                      <Users className="h-5 w-5" />
                    ) : (
                      <GraduationCap className="h-5 w-5" />
                    )}
                  </div>
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {stage.image && (
                    <h3 className="font-display-ar text-2xl font-bold text-[#0E2460] dark:text-white">
                      {stage.name}
                    </h3>
                  )}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#8A1624] dark:text-[#E6C24B]">
                    <span>{stage.ageGroup}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#1B49C8] dark:text-slate-300">{stage.curriculumPlan}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#525A70] dark:text-slate-300">
                    {stage.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#0E2460]/10 dark:border-white/10 text-xs text-[#161B2E]/80 dark:text-slate-300">
                  {stage.focusSubjects.join(' · ')}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
