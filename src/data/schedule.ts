/**
 * ملف مواعيد المدرسة والتقويم الدراسي
 * يمكن تعديل المواعيد أو إضافة مواعيد خاصة بأي مرحلة من هذا الملف.
 */
export interface ScheduleSlot {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface StageScheduleOverride {
  id: string;
  stageName: string;
  day: string;
  timeRange: string;
  note: string;
}

export const WEEKLY_SCHEDULE = {
  day: 'كل يوم جمعة',
  startTime: '2:00 ظهراً (م)',
  endTime: '4:00 عصراً (م)',
  summary: 'مواعيد الدراسة الأسبوعية الثابتة لجميع المراحل من الساعة 2:00م إلى الساعة 4:00م كل يوم جمعة.',
  items: [
    {
      id: 'study-day',
      label: 'يوم الدراسة الأسبوعي',
      value: 'كل يوم جمعة',
      detail: 'الحضور الأسبوعي المنتظم في مقر المدرسة بالكنيسة',
    },
    {
      id: 'start-time',
      label: 'موعد بداية الدراسة',
      value: '2:00 ظهراً',
      detail: 'بداية اليوم الدراسي بصلاة قصيرة وتوزيع الفصول',
    },
    {
      id: 'end-time',
      label: 'موعد انتهاء الدراسة',
      value: '4:00 عصراً',
      detail: 'انتهاء الحصص الدراسية للألحان والطقس والقبطي والمحفوظات',
    },
    {
      id: 'academic-year',
      label: 'نظام السنة الدراسية',
      value: '٣ ترمات / سنة',
      detail: 'مدة كل ترم ٤ شهور متواصلة تواكب مناسبات الكنيسة',
    },
  ] as ScheduleSlot[],
};

/**
 * إذا تم تخصيص مواعيد إضافية أو مختلفة لأي مرحلة مستقبلاً، يمكن تعديلها من هنا
 */
export const STAGE_SCHEDULES: StageScheduleOverride[] = [
  {
    id: 'all-primary',
    stageName: 'حضانة وحتى سادسة ابتدائي',
    day: 'الجمعة',
    timeRange: '2:00م — 4:00م',
    note: 'الحضور الكامل للمواد الأربع بنظام الكتابين المتبادلين على سنتين',
  },
  {
    id: 'prep-high-schedule',
    stageName: 'الإعدادي والثانوي معاً',
    day: 'الجمعة',
    timeRange: '2:00م — 4:00م',
    note: 'حصص متخصصة للمناهج السنوية المتجددة ومردات القداسات والمناسبات',
  },
  {
    id: 'adults-schedule',
    stageName: 'فصل الكبار',
    day: 'الجمعة',
    timeRange: '2:00م — 4:00م',
    note: 'لقاء تعليمي منظم للألحان واللغة القبطية والطقس الكنسي',
  },
];
