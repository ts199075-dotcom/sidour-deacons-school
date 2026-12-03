
import {Calendar, Clock, Facebook, Youtube, MapPin} from 'lucide-react';
import {CONTACT_INFO, SCHOOL_INFO} from '../data/schoolInfo';
import {WEEKLY_SCHEDULE} from '../data/schedule';

const FOOTER_LINKS = [
  {href: '#hero', label: 'الصفحة الرئيسية'},
  {href: '#about', label: 'عن المدرسة'},
  {href: '#subjects', label: 'المواد الدراسية'},
  {href: '#classes', label: 'المراحل الدراسية'},
  {href: '#servants', label: 'الخدام'},
  {href: '#schedule', label: 'مواعيد المدرسة'},
  {href: '#events', label: 'الحفلات والأنشطة'},
  {href: '#competitions', label: 'المبادرات والمسابقات'},
  {href: '#closing', label: 'رسالتنا وهدفنا'},
];

export function Footer() {
  return (
    <footer className="bg-[#0E2460] dark:bg-[#040919] text-slate-100 border-t-4 border-[#C89B2B]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">

          {/* Brand Summary */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src={SCHOOL_INFO.logo}
                alt={SCHOOL_INFO.name}
                referrerPolicy="no-referrer"
                className="h-16 w-16 rounded-full object-cover border-2 border-[#E6C24B] transition-transform duration-300 hover:scale-105 hover:shadow-lg"
              />
              <div>
                <h2 className="font-display-ar text-2xl font-bold text-white">
                  {SCHOOL_INFO.name}
                </h2>
                <p className="font-coptic text-sm text-[#E6C24B] mt-0.5">
                  {SCHOOL_INFO.copticName}
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-200 max-w-md">
              {SCHOOL_INFO.churchName} — {SCHOOL_INFO.heroShortNote}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#E6C24B] tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                تأسست في {SCHOOL_INFO.foundingDate}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {WEEKLY_SCHEDULE.day} · 2:00م – 4:00م
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display-ar text-lg font-bold text-[#E6C24B] mb-4">
              أقسام الموقع
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block text-slate-200 hover:text-[#E6C24B] hover:-translate-x-1 transition-all duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4">
            <h3 className="font-display-ar text-lg font-bold text-[#E6C24B] mb-4">
              بيانات التواصل والمقر
            </h3>

            <ul className="space-y-4 text-sm text-slate-200">

              {/* Church Location */}
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-1 shrink-0 text-[#E6C24B]" />
                <a
                  href={CONTACT_INFO.churchLocationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E6C24B] transition-colors"
                >
                  {CONTACT_INFO.churchAddress}
                  <span className="block text-xs text-[#E6C24B] mt-1">
                    عرض الموقع على الخريطة
                  </span>
                </a>
              </li>

              {/* Facebook */}
              <li className="flex items-start gap-3">
                <Facebook className="h-4 w-4 mt-1 shrink-0 text-[#E6C24B]" />
                <a
                  href={CONTACT_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E6C24B] transition-colors"
                >
                  {CONTACT_INFO.facebookLabel}
                </a>
              </li>

              {/* YouTube */}
              <li className="flex items-start gap-3">
                <Youtube className="h-4 w-4 mt-1 shrink-0 text-[#E6C24B]" />
                <a
                  href={CONTACT_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E6C24B] transition-colors"
                >
                  قناة المدرسة على يوتيوب
                </a>
              </li>

            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-300">
          <p>{CONTACT_INFO.copyright}</p>
          <p className="tabular-nums">
            جميع الحقوق محفوظة © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
