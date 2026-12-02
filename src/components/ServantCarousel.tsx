import {ChevronLeft, ChevronRight, Expand} from 'lucide-react';
import {useEffect, useRef, useState, type PointerEvent} from 'react';
import type {Servant, ServantDepartment} from '../data/servants';

interface ServantCarouselProps {
  department: ServantDepartment;
  onInspectServant?: (servant: Servant, departmentTitle: string) => void;
}

export function ServantCarousel({department, onInspectServant}: ServantCarouselProps) {
  const {servants} = department;
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [dragOffsetPx, setDragOffsetPx] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const dragStartX = useRef<number | null>(null);
  const movedDuringDrag = useRef<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateVisibleCount = () => {
      const w = window.innerWidth;
      if (w < 640) setVisibleCount(1);
      else if (w < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount);
    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  const maxIndex = Math.max(0, servants.length - visibleCount);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragStartX.current = e.clientX;
    movedDuringDrag.current = false;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartX.current === null) return;
    const deltaX = e.clientX - dragStartX.current;
    if (Math.abs(deltaX) > 6) {
      movedDuringDrag.current = true;
    }
    setDragOffsetPx(deltaX);
  };

  const handlePointerEnd = () => {
    if (!isDragging || dragStartX.current === null) return;
    const deltaX = dragOffsetPx;
    const threshold = 48;
    if (deltaX > threshold) {
      if (currentIndex < maxIndex) setCurrentIndex((prev) => prev + 1);
      else setCurrentIndex(0);
    } else if (deltaX < -threshold) {
      if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
      else setCurrentIndex(maxIndex);
    }
    dragStartX.current = null;
    setIsDragging(false);
    setDragOffsetPx(0);
  };

  const totalPages = maxIndex + 1;

  return (
    <div className="rounded-2xl border border-[#0E2460]/12 dark:border-[#E6C24B]/20 bg-white dark:bg-[#101E4A] p-5 sm:p-8 shadow-xs transition-colors duration-200">
      {/* Department Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#0E2460]/10 dark:border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#8A1624] dark:text-[#E6C24B]">
            <span>{department.order}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums text-[#525A70] dark:text-slate-300">
              {servants.length} خدام
            </span>
          </div>
          <h3 className="mt-1 font-display-ar text-2xl sm:text-3xl font-bold text-[#0E2460] dark:text-white">
            {department.title}
          </h3>
          <p className="mt-1 text-sm text-[#525A70] dark:text-slate-300">{department.subtitle}</p>
        </div>

        {/* Arrow Controls */}
        <div className="flex items-center gap-2.5 self-end sm:self-auto shrink-0">
          <button
            type="button"
            onClick={goToPrev}
            aria-label={`الخادم السابق في ${department.title}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#0E2460]/15 dark:border-[#E6C24B]/30 bg-[#FAF8F3] dark:bg-[#091230] text-[#0E2460] dark:text-[#E6C24B] transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#1B49C8] hover:text-white hover:border-[#1B49C8] dark:hover:bg-[#E6C24B] dark:hover:text-[#0E2460] hover:shadow-md focus-visible:outline-2 focus-visible:outline-[#1B49C8] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label={`الخادم التالي في ${department.title}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#0E2460]/15 dark:border-[#E6C24B]/30 bg-[#FAF8F3] dark:bg-[#091230] text-[#0E2460] dark:text-[#E6C24B] transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#1B49C8] hover:text-white hover:border-[#1B49C8] dark:hover:bg-[#E6C24B] dark:hover:text-[#0E2460] hover:shadow-md focus-visible:outline-2 focus-visible:outline-[#1B49C8] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Slider Viewport */}
      <div className="relative mt-6">
        <div
          ref={containerRef}
          dir="rtl"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className="overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing"
        >
          <div
            className={`flex w-full ${
              isDragging ? '' : 'transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
            }`}
            style={{
              transform: `translate3d(calc(${(currentIndex * 100) / visibleCount}% + ${dragOffsetPx}px), 0, 0)`,
            }}
          >
            {servants.map((servant, idx) => (
              <div
                key={servant.id}
                className="shrink-0 px-2.5"
                style={{width: `${100 / visibleCount}%`}}
              >
                <article className="group h-full flex flex-col rounded-xl border border-[#0E2460]/10 dark:border-white/10 bg-[#FAF8F3] dark:bg-[#091230] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#C89B2B]/60">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#8A1624]/10 dark:bg-[#060C22]">
                    <img
                      src={servant.image}
                      alt={servant.name}
                      draggable={false}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onClick={() => {
                        if (!movedDuringDrag.current && onInspectServant) {
                          onInspectServant(servant, department.title);
                        }
                      }}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 cursor-pointer"
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0E2460]/75 via-[#0E2460]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      aria-hidden="true"
                    />
                    {onInspectServant && (
                      <button
                        type="button"
                        onClick={() => {
                          if (!movedDuringDrag.current) {
                            onInspectServant(servant, department.title);
                          }
                        }}
                        aria-label={`عرض صورة ${servant.name} بحجم أكبر`}
                        className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#0E2460] opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-all duration-200 hover:scale-110 hover:bg-[#1B49C8] hover:text-white shadow-md cursor-pointer"
                      >
                        <Expand className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 text-center">
                    <div>
                      <span className="text-xs font-medium text-[#8A1624] dark:text-[#E6C24B] tabular-nums">
                        {String(idx + 1).padStart(2, '0')} · {department.title}
                      </span>
                      <h4 className="mt-1.5 font-display-ar text-xl font-bold text-[#0E2460] dark:text-white group-hover:text-[#1B49C8] dark:group-hover:text-[#E6C24B] transition-colors">
                        {servant.name}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#525A70] dark:text-slate-300">
                        {servant.bio}
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="mt-6 flex items-center justify-between gap-4 px-2">
          <p className="text-xs text-[#525A70] dark:text-slate-400">
            يمكنك التنقل عبر الأسهم أو بالسحب يميناً ويساراً
          </p>
          <div className="flex items-center gap-1.5" role="tablist" aria-label={`مؤشر صفحات ${department.title}`}>
            {Array.from({length: totalPages}).map((_, pageIdx) => {
              const active = pageIdx === currentIndex;
              return (
                <button
                  key={pageIdx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`الانتقال إلى الشريحة ${pageIdx + 1}`}
                  onClick={() => setCurrentIndex(pageIdx)}
                  className={`h-2.5 rounded-full transition-all duration-200 hover:scale-110 cursor-pointer ${
                    active
                      ? 'w-7 bg-[#1B49C8] dark:bg-[#E6C24B]'
                      : 'w-2.5 bg-[#0E2460]/20 dark:bg-white/25 hover:bg-[#0E2460]/45 dark:hover:bg-white/50'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
