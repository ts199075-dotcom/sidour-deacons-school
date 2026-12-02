import {useState} from 'react';
import type {LightboxImageItem} from '../components/LightboxModal';
import {SectionHeader} from '../components/SectionHeader';
import {ServantCarousel} from '../components/ServantCarousel';
import {SERVANT_DEPARTMENTS, type Servant, type ServantDepartment} from '../data/servants';

interface ServantsSectionProps {
  onOpenLightbox: (items: LightboxImageItem[], startIndex: number) => void;
}

type DepartmentFilter = 'all' | ServantDepartment['id'];

export function ServantsSection({onOpenLightbox}: ServantsSectionProps) {
  const [selectedDept, setSelectedDept] = useState<DepartmentFilter>('all');

  const visibleDepartments =
    selectedDept === 'all'
      ? SERVANT_DEPARTMENTS
      : SERVANT_DEPARTMENTS.filter((d) => d.id === selectedDept);

  const handleInspectServant = (servant: Servant, dept: ServantDepartment) => {
    const items: LightboxImageItem[] = dept.servants.map((s) => ({
      id: s.id,
      title: s.name,
      caption: `${dept.title} — ${s.bio}`,
      image: s.image,
    }));
    const idx = dept.servants.findIndex((s) => s.id === servant.id);
    onOpenLightbox(items, idx >= 0 ? idx : 0);
  };

  return (
    <section
      id="servants"
      className="py-16 sm:py-24 bg-[#F2EDE2]/70 dark:bg-[#0B1536] border-y border-[#0E2460]/10 dark:border-white/10 transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="فريق الخدمة والتعليم"
          title="خدام مدرسة ثيؤدور للشمامسة"
          description="نخبة من الخدام والخادمات المكرسين لتسليم الألحان القبطية، واللغة القبطية، والطقس الكنسي والمحفوظات."
        />

        {/* Interactive Department Filter Tabs */}
        <div className="mb-10 flex justify-center">
          <div
            role="tablist"
            aria-label="تصفية أقسام الخدام"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-[#0E2460]/12 dark:border-[#E6C24B]/20 bg-white dark:bg-[#101E4A] p-1.5 shadow-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedDept === 'all'}
              onClick={() => setSelectedDept('all')}
              className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                selectedDept === 'all'
                  ? 'bg-[#1B49C8] dark:bg-[#E6C24B] text-white dark:text-[#0E2460] shadow-xs'
                  : 'text-[#525A70] dark:text-slate-300 hover:text-[#0E2460] dark:hover:text-white hover:bg-[#FAF8F3] dark:hover:bg-[#091230] hover:-translate-y-0.5'
              }`}
            >
              جميع الأقسام
            </button>
            {SERVANT_DEPARTMENTS.map((dept) => (
              <button
                key={dept.id}
                type="button"
                role="tab"
                aria-selected={selectedDept === dept.id}
                onClick={() => setSelectedDept(dept.id)}
                className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                  selectedDept === dept.id
                    ? 'bg-[#1B49C8] dark:bg-[#E6C24B] text-white dark:text-[#0E2460] shadow-xs'
                    : 'text-[#525A70] dark:text-slate-300 hover:text-[#0E2460] dark:hover:text-white hover:bg-[#FAF8F3] dark:hover:bg-[#091230] hover:-translate-y-0.5'
                }`}
              >
                {dept.title}
              </button>
            ))}
          </div>
        </div>

        {/* Dedicated Interactive Carousel per Department */}
        <div className="space-y-10">
          {visibleDepartments.map((dept) => (
            <ServantCarousel
              key={dept.id}
              department={dept}
              onInspectServant={(servant) => handleInspectServant(servant, dept)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
