
import {Menu, Moon, Sun, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {SCHOOL_INFO} from '../data/schoolInfo';

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  {id: 'hero', label: 'الرئيسية'},
  {id: 'about', label: 'عن المدرسة'},
  {id: 'subjects', label: 'المواد والمراحل'},
  {id: 'servants', label: 'الخدام'},
  {id: 'schedule', label: 'المواعيد والأنشطة'},
  {id: 'competitions', label: 'المبادرات والمسابقات'},
];

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({isDark, onToggleTheme}: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      'hero',
      'about',
      'subjects',
      'classes',
      'servants',
      'schedule',
      'events',
      'competitions',
      'closing',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;

          if (id === 'classes') {
            setActiveSection('subjects');
          } else if (id === 'events') {
            setActiveSection('schedule');
          } else if (id === 'closing') {
            setActiveSection('competitions');
          } else {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#FAF8F3]/95 dark:bg-[#070E24]/95 backdrop-blur-md border-b border-[#0E2460]/12 dark:border-[#E6C24B]/20 shadow-sm'
          : 'bg-[#FAF8F3]/90 dark:bg-[#070E24]/90 backdrop-blur-sm border-b border-[#0E2460]/8 dark:border-white/10'
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl min-w-0 items-center justify-between gap-2 sm:gap-4 lg:gap-8 px-3 sm:px-6 lg:px-8 h-16 sm:h-[4.5rem]">
        {/* Brand Title + Emblem */}
        <a
          href="#hero"
          onClick={() => handleLinkClick('hero')}
          className="group flex min-w-0 flex-1 items-center gap-2 sm:gap-3 lg:flex-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B49C8] rounded-md"
        >
          <img
            src={SCHOOL_INFO.logo}
            alt={SCHOOL_INFO.name}
            referrerPolicy="no-referrer"
            className="h-10 w-10 sm:h-11 sm:w-11 rounded-full object-cover border border-[#C89B2B]/70 shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:border-[#E6C24B]"
          />

          <span className="min-w-0 truncate font-display-ar text-sm sm:text-xl font-bold text-[#0E2460] dark:text-slate-100 group-hover:text-[#1B49C8] dark:group-hover:text-[#E6C24B] transition-colors">
            {SCHOOL_INFO.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleLinkClick(item.id)}
                className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B49C8] ${
                  isActive
                    ? 'text-[#1B49C8] dark:text-[#E6C24B]'
                    : 'text-[#161B2E]/80 dark:text-slate-300 hover:text-[#0E2460] dark:hover:text-white'
                }`}
              >
                {item.label}

                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#C89B2B] dark:bg-[#E6C24B] transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Theme Toggle + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              isDark ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'
            }
            className="inline-flex items-center gap-2 rounded-xl border border-[#0E2460]/15 dark:border-[#E6C24B]/35 bg-white dark:bg-[#101E4A] px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0E2460] dark:text-[#E6C24B] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1B49C8] hover:text-white hover:border-[#1B49C8] dark:hover:bg-[#E6C24B] dark:hover:text-[#0E2460] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1B49C8]"
          >
            {isDark ? (
              <Sun className="h-4 w-4 shrink-0" />
            ) : (
              <Moon className="h-4 w-4 shrink-0" />
            )}

            <span className="hidden sm:inline">
              {isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="inline-flex lg:hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0E2460]/15 dark:border-white/15 bg-white dark:bg-[#101E4A] text-[#0E2460] dark:text-slate-100 hover:bg-[#F2EDE2] dark:hover:bg-[#1B49C8] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1B49C8]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#0E2460]/10 dark:border-white/10 bg-[#FAF8F3] dark:bg-[#070E24] px-4 py-4 shadow-md">
          <nav
            aria-label="القائمة للموبايل"
            className="flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex items-center justify-between rounded-lg px-4 py-3 text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#1B49C8]/10 dark:bg-[#E6C24B]/15 text-[#1B49C8] dark:text-[#E6C24B]'
                      : 'text-[#161B2E] dark:text-slate-200 hover:bg-[#F2EDE2] dark:hover:bg-[#101E4A]'
                  }`}
                >
                  <span>{item.label}</span>

                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C89B2B]" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
