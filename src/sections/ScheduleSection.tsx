import {Calendar, Clock} from 'lucide-react';
import {SectionHeader} from '../components/SectionHeader';
import {STAGE_SCHEDULES, WEEKLY_SCHEDULE} from '../data/schedule';

export function ScheduleSection() {
  return (
    <section id="schedule" className="py-16 sm:py-24 bg-[#FAF8F3] dark:bg-[#070E24] transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="الانتظام والحضور الأسبوعي"
          title="مواعيد مدرسة ثيؤدور للشمامسة"
          description={WEEKLY_SCHEDULE.summary}
        />

        {/* Primary Schedule Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WEEKLY_SCHEDULE.items.map((item, index) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#0E2460]/12 dark:border-[#E6C24B]/20 bg-white dark:bg-[#101E4A] p-6 flex flex-col justify-between shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-[#8A1624] dark:text-[#E6C24B]">
                  <span>{item.label}</span>
                  <span className="tabular-nums text-[#C89B2B] dark:text-[#E6C24B]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-3 font-display-ar text-2xl sm:text-[1.65rem] font-bold text-[#0E2460] dark:text-white tabular-nums">
                  {item.value}
                </p>
              </div>
              <p className="mt-3 pt-3 border-t border-[#0E2460]/8 dark:border-white/10 text-xs sm:text-sm leading-relaxed text-[#525A70] dark:text-slate-300">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Stage Timeline Schedule */}
        <div className="mt-10 rounded-2xl border border-[#0E2460]/12 dark:border-[#E6C24B]/20 bg-white dark:bg-[#101E4A] overflow-hidden shadow-xs">
          <div className="bg-[#0E2460] dark:bg-[#0A1436] px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-white">
            <div className="flex items-center gap-2.5">
              <Calendar className="h-5 w-5 text-[#E6C24B]" />
              <h3 className="font-display-ar text-xl font-bold">
                جدول المواعيد حسب المراحل الدراسية
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#E6C24B] tabular-nums">
              <Clock className="h-4 w-4" />
              {WEEKLY_SCHEDULE.day} · {WEEKLY_SCHEDULE.startTime} — {WEEKLY_SCHEDULE.endTime}
            </span>
          </div>

          <div className="divide-y divide-[#0E2460]/10 dark:divide-white/10">
            {STAGE_SCHEDULES.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 px-6 py-5 items-center hover:bg-[#FAF8F3]/70 dark:hover:bg-[#091230] transition-colors"
              >
                <div className="md:col-span-4 font-display-ar text-lg font-bold text-[#0E2460] dark:text-white">
                  {row.stageName}
                </div>
                <div className="md:col-span-3 flex items-center gap-2 text-sm font-semibold text-[#1B49C8] dark:text-[#E6C24B] tabular-nums">
                  <span>{row.day}</span>
                  <span aria-hidden="true">·</span>
                  <span>{row.timeRange}</span>
                </div>
                <div className="md:col-span-5 text-sm text-[#525A70] dark:text-slate-300 leading-relaxed">
                  {row.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
