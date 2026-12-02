import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {useEffect} from 'react';

export interface LightboxImageItem {
  id: string;
  title: string;
  caption: string;
  image: string;
}

interface LightboxModalProps {
  items: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function LightboxModal({items, activeIndex, onClose, onSelectIndex}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onSelectIndex(activeIndex <= 0 ? items.length - 1 : activeIndex - 1);
      }
      if (e.key === 'ArrowLeft') {
        onSelectIndex(activeIndex >= items.length - 1 ? 0 : activeIndex + 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, items.length, onClose, onSelectIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;

  const current = items[activeIndex];
  const hasMultiple = items.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08122E]/90 backdrop-blur-sm p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl bg-[#0E2460] border border-white/15 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10">
          <div className="min-w-0">
            <h3 className="font-display-ar text-lg sm:text-xl font-bold text-white truncate">
              {current.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 truncate">{current.caption}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق العرض المكبر"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Image Viewer */}
        <div className="relative flex items-center justify-center bg-[#060E24] max-h-[72vh] min-h-[300px]">
          <img
            src={current.image}
            alt={current.title}
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-auto max-w-full object-contain"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() => onSelectIndex(activeIndex <= 0 ? items.length - 1 : activeIndex - 1)}
                aria-label="الصورة السابقة"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white hover:bg-[#1B49C8] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex(activeIndex >= items.length - 1 ? 0 : activeIndex + 1)}
                aria-label="الصورة التالية"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white hover:bg-[#1B49C8] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            </>
          )}
        </div>

        {hasMultiple && (
          <div className="flex items-center justify-between px-5 py-2.5 bg-[#0A1944] text-xs text-slate-300 tabular-nums">
            <span>يمكنك التنقل بالأسهم أو الضغط على Esc للإغلاق</span>
            <span>
              {activeIndex + 1} / {items.length}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
