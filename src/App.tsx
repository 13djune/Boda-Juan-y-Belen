/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { AccessType } from './types/wedding';
import { AccessGate } from './components/AccessGate';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { WeddingNotebook, NotebookTabId } from './components/WeddingNotebook';
import { RsvpSection } from './components/RsvpSection';
import { FooterSection } from './components/FooterSection';
import { OceanBackdrop } from './components/OceanBackdrop';
import { WaveDivider } from './components/WaveDivider';
import { BubbleCursor } from './components/BubbleCursor';

const NOTEBOOK_TABS: NotebookTabId[] = ['cronograma', 'ubicacion', 'menu', 'recuerdos'];

export default function App() {
  const [accessType, setAccessType] = useState<AccessType>(() => {
    try {
      const stored = sessionStorage.getItem('juan_belen_access_type');
      return (stored as AccessType) || null;
    } catch {
      return null;
    }
  });

  const [accessCode, setAccessCode] = useState<string>(() => {
    try {
      return sessionStorage.getItem('juan_belen_access_code') || '';
    } catch {
      return '';
    }
  });

  const [activeTab, setActiveTab] = useState<NotebookTabId>('cronograma');
  const [activeSection, setActiveSection] = useState<string>('cronograma');
  const oceanDepthRef = useRef<HTMLDivElement | null>(null);

  const handleUnlock = (type: AccessType, codeUsed: string) => {
    setAccessType(type);
    setAccessCode(codeUsed);
    try {
      if (type) sessionStorage.setItem('juan_belen_access_type', type);
      sessionStorage.setItem('juan_belen_access_code', codeUsed);
    } catch {
      // ignore storage errors
    }
  };

  const handleResetCode = () => {
    setAccessType(null);
    setAccessCode('');
    try {
      sessionStorage.removeItem('juan_belen_access_type');
      sessionStorage.removeItem('juan_belen_access_code');
    } catch {
      // ignore storage errors
    }
  };

  const getScrollBehavior = (): ScrollBehavior => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'auto';
    }
    return 'smooth';
  };

  const handleNavigate = (targetId: string) => {
    const behavior = getScrollBehavior();

    if (targetId === 'inicio') {
      setActiveSection('inicio');
      window.scrollTo({ top: 0, behavior });
      return;
    }

    if (NOTEBOOK_TABS.includes(targetId as NotebookTabId)) {
      const nextTab = targetId as NotebookTabId;
      setActiveTab(nextTab);
      setActiveSection(nextTab);
      document.getElementById('cuaderno')?.scrollIntoView({ behavior, block: 'start' });
      return;
    }

    setActiveSection(targetId);
    document.getElementById(targetId)?.scrollIntoView({ behavior, block: 'start' });
  };

  const handleTabChange = (tab: NotebookTabId) => {
    setActiveTab(tab);
    setActiveSection(tab);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: getScrollBehavior() });
    setActiveSection('inicio');
  };

  // Subtle GPU-composited scroll parallax inside .ocean-depth-bg (zero React re-renders, zero opacity fades)
  useEffect(() => {
    if (!accessType) return;
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId: number | null = null;

    const updateParallax = () => {
      rafId = null;
      const container = oceanDepthRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;

      // Pixels scrolled past the top of .ocean-depth-bg, clamped for smooth ambient depth
      const oceanProgress = Math.max(-240, Math.min(rect.height, viewportH * 0.65 - rect.top));
      container.style.setProperty('--ocean-scroll', `${oceanProgress.toFixed(1)}px`);

      // Subtle buoyant parallax offset (+-14px max) per section inside .ocean-depth-bg
      const sections = container.querySelectorAll<HTMLElement>('[data-parallax-section]');
      sections.forEach((sec) => {
        const secRect = sec.getBoundingClientRect();
        const centerDelta = (secRect.top + secRect.height * 0.5 - viewportH * 0.5) / viewportH;
        const clamped = Math.max(-1, Math.min(1, centerDelta));
        const offsetPx = clamped * 14;
        sec.style.setProperty('--section-offset', `${offsetPx.toFixed(2)}px`);
      });
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [accessType, activeTab]);

  // Track active navigation state when scrolling between Inicio, Cuaderno, and Confirmación
  useEffect(() => {
    if (!accessType) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target.id === 'confirmacion') {
            setActiveSection('confirmacion');
          } else if (entry.target.id === 'cuaderno') {
            setActiveSection(activeTab);
          } else if (entry.target.id === 'inicio') {
            setActiveSection('inicio');
          }
        });
      },
      { rootMargin: '-25% 0px -50% 0px', threshold: 0.05 }
    );

    ['inicio', 'cuaderno', 'confirmacion'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [accessType, activeTab]);

  if (!accessType) {
    return (
      <>
        <BubbleCursor />
        <AccessGate onUnlock={handleUnlock} />
      </>
    );
  }

  return (
    <div className="min-h-screen font-sans text-white selection:bg-[#fbbf24] selection:text-[#02101e]">
      <BubbleCursor />
      <Navigation
        accessType={accessType}
        accessCode={accessCode}
        onResetCode={handleResetCode}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main id="contenido-principal">
        {/* Sunlit Tropical Turquoise Faro de Mazarrón Cover */}
        <HeroSection accessType={accessType} onNavigate={handleNavigate} />

        {/* Continuous Deep Ocean Gradient with Animated Waves & Scroll-Driven CSS Parallax */}
        <div
          ref={oceanDepthRef}
          className="ocean-depth-bg relative overflow-x-clip"
        >
          <WaveDivider fillColor="#194c75" />
          <OceanBackdrop />
          <div className="relative z-10">
            <WeddingNotebook
              accessType={accessType}
              activeTab={activeTab}
              onTabChange={handleTabChange}
            />
            <RsvpSection accessType={accessType} accessCode={accessCode} />
            <FooterSection onScrollToTop={handleScrollToTop} />
          </div>
        </div>
      </main>
    </div>
  );
}
