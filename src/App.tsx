/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {LightboxModal, type LightboxImageItem} from './components/LightboxModal';
import {Navbar} from './components/Navbar';
import {AboutSection} from './sections/AboutSection';
import {ClassesSection} from './sections/ClassesSection';
import {ClosingSection} from './sections/ClosingSection';
import {CompetitionsSection} from './sections/CompetitionsSection';
import {EventsSection} from './sections/EventsSection';
import {HeroSection} from './sections/HeroSection';
import {ScheduleSection} from './sections/ScheduleSection';
import {ServantsSection} from './sections/ServantsSection';
import {SubjectsSection} from './sections/SubjectsSection';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('theodoros-theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [lightboxItems, setLightboxItems] = useState<LightboxImageItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theodoros-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const openLightbox = (items: LightboxImageItem[], startIndex: number) => {
    setLightboxItems(items);
    setLightboxIndex(startIndex);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen flex flex-col bg-[#FAF8F3] dark:bg-[#070E24] text-[#161B2E] dark:text-slate-100 transition-colors duration-200"
    >
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />
      <main className="flex-1">
        <HeroSection onOpenLightbox={openLightbox} />
        <AboutSection />
        <SubjectsSection />
        <ClassesSection />
        <ServantsSection onOpenLightbox={openLightbox} />
        <ScheduleSection />
        <EventsSection onOpenLightbox={openLightbox} />
        <CompetitionsSection onOpenLightbox={openLightbox} />
        <ClosingSection onOpenLightbox={openLightbox} />
      </main>
      <Footer />

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={closeLightbox}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
}
