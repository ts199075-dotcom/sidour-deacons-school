import {BookOpen, Languages, Music2, ScrollText} from 'lucide-react';
import {SectionHeader} from '../components/SectionHeader';
import {HYMNS_TERM_IDEA, SUBJECTS, type SubjectItem} from '../data/subjects';

function SubjectIcon({name}: {name: SubjectItem['iconName']}) {
  const iconClass =
    'h-6 w-6 text-[#1B49C8] dark:text-[#E6C24B] group-hover:text-white dark:group-hover:text-[#0E2460] transition-colors duration-200';
  switch (name) {
    case 'music':
      return <Music2 className={iconClass} />;
    case 'book-open':
      return <BookOpen className={iconClass} />;
    case 'languages':
      return <Languages className={iconClass} />;
    case 'scroll-text':
      return <ScrollText className={iconClass} />;
  }
}

export function SubjectsSection() {
  return (
    <section
      id="subjects"
      className="py-16 sm:py-24 bg-[#F2EDE2]/70 dark:bg-[#0B1536] border-y border-[#0E2460]/10 dark:border-white/10 transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="المناهج والمواد الدراسية"
          title="المواد التي يتم تدريسها في المدرسة"
          description="منهج متكامل يجمع بين الروحانية والتأسيس العلمي والعملي في أربعة محاور أساسية."
        />

        {/* 4 Subjects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SUBJECTS.map((subject) => (
            <article
              key={subject.id}
              className="group rounded-2xl border border-[#0E2460]/12 dark:border-[#E6C24B]/20 bg-white dark:bg-[#101E4A] p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#1B49C8]/45 dark:hover:border-[#E6C24B]/60"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B49C8]/10 dark:bg-[#E6C24B]/15 group-hover:bg-[#1B49C8] dark:group-hover:bg-[#E6C24B] transition-colors duration-200">
                    <SubjectIcon name={subject.iconName} />
                  </div>
                  <span className="font-display-ar text-2xl font-bold text-[#C89B2B]/65 dark:text-[#E6C24B]/70 tabular-nums">
                    {subject.order}
                  </span>
                </div>

                <h3 className="mt-5 font-display-ar text-2xl font-bold text-[#0E2460] dark:text-white">
                  {subject.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#8A1624] dark:text-[#E6C24B]">
                  {subject.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#525A70] dark:text-slate-300">
                  {subject.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#0E2460]/10 dark:border-white/10 text-xs leading-relaxed text-[#161B2E]/80 dark:text-slate-300">
                {subject.curriculumNote}
              </div>
            </article>
          ))}
        </div>

        {/* 3-Term Hymnal Curriculum Architecture */}
        <div className="mt-14 rounded-2xl border border-[#0E2460]/12 dark:border-[#E6C24B]/20 bg-white dark:bg-[#101E4A] p-6 sm:p-9 shadow-xs transition-colors duration-200">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#8A1624] dark:text-[#E6C24B]">
              نظام السنة الدراسية ومنهج الألحان
            </p>
            <h3 className="mt-1.5 font-display-ar text-2xl sm:text-3xl font-bold text-[#0E2460] dark:text-white">
              {HYMNS_TERM_IDEA.title}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#525A70] dark:text-slate-300">
              {HYMNS_TERM_IDEA.summary}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {HYMNS_TERM_IDEA.terms.map((term) => (
              <div
                key={term.id}
                className="rounded-xl border border-[#0E2460]/12 dark:border-white/10 bg-[#FAF8F3] dark:bg-[#091230] p-5 flex flex-col justify-between transition-colors duration-200 hover:border-[#C89B2B]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="text-[#1B49C8] dark:text-[#E6C24B]">{term.termNumber}</span>
                    <span className="text-[#8A1624] dark:text-slate-300 tabular-nums">{term.duration}</span>
                  </div>
                  <h4 className="mt-2 font-display-ar text-xl font-bold text-[#0E2460] dark:text-white">
                    {term.title}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-[#525A70] dark:text-slate-400 tabular-nums">
                    {term.period}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#161B2E] dark:text-slate-200">
                    {term.hymnFocus}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#0E2460]/10 dark:border-white/10 text-xs text-[#525A70] dark:text-slate-300">
                  {term.occasions.join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
