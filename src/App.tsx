/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OverlayMenu } from './components/OverlayMenu';
import { PrintPortfolioDocument } from './components/PrintPortfolioDocument';
import { SectionSwitcher } from './components/SectionSwitcher';
import { HomeView } from './components/views/HomeView';
import {
  Bai1View,
  Bai2View,
  Bai3View,
  Bai4View,
  Bai5View,
  Bai6View,
} from './components/views/LessonViews';
import { TongKetView } from './components/views/TongKetView';
import {
  PORTFOLIO_SECTIONS,
  PortfolioSectionId,
  STUDENT_INFO,
} from './data/portfolioData';
import { downloadCleanHtmlPortfolio } from './utils/exportCleanHtml';

const PORTRAIT_STORAGE_KEY = 'portfolio_portrait_26032326_v2';
const EVIDENCE_STORAGE_KEY = 'portfolio_evidence_26032326_v1';

function readInitialPortrait(): { src: string | null; isCustom: boolean } {
  try {
    const saved = window.localStorage.getItem(PORTRAIT_STORAGE_KEY);
    if (saved === '__REMOVED__') {
      return { src: null, isCustom: false };
    }
    if (saved && saved.startsWith('data:image/')) {
      return { src: saved, isCustom: true };
    }
  } catch {
    // Fallback to default bundled portrait if localStorage is unavailable
  }
  return { src: STUDENT_INFO.portraitSrc, isCustom: false };
}

function readInitialEvidenceOverrides(): Record<string, string | null> {
  try {
    const raw = window.localStorage.getItem(EVIDENCE_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, string | null>;
    }
  } catch {
    // Ignore invalid storage payload
  }
  return {};
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<PortfolioSectionId>('home');
  const [isExporting, setIsExporting] = useState(false);
  const [portraitState, setPortraitState] = useState<{
    src: string | null;
    isCustom: boolean;
  }>(() => readInitialPortrait());
  const [evidenceOverrides, setEvidenceOverrides] = useState<Record<string, string | null>>(
    () => readInitialEvidenceOverrides()
  );

  // Lock body scroll when overlay menu is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  // Close overlay on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const persistEvidenceOverrides = (next: Record<string, string | null>) => {
    try {
      window.localStorage.setItem(EVIDENCE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Keep overrides in memory if quota is exceeded
    }
  };

  const handleChangePortrait = (dataUrl: string) => {
    setPortraitState({ src: dataUrl, isCustom: true });
    try {
      window.localStorage.setItem(PORTRAIT_STORAGE_KEY, dataUrl);
    } catch {
      // Keep portrait in memory if quota is exceeded
    }
  };

  const handleRemovePortrait = () => {
    setPortraitState({ src: null, isCustom: false });
    try {
      window.localStorage.setItem(PORTRAIT_STORAGE_KEY, '__REMOVED__');
    } catch {
      // Ignore storage error
    }
  };

  const handleRestorePortrait = () => {
    setPortraitState({ src: STUDENT_INFO.portraitSrc, isCustom: false });
    try {
      window.localStorage.removeItem(PORTRAIT_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const handleChangeEvidence = (fileName: string, dataUrl: string) => {
    setEvidenceOverrides((prev) => {
      const next = { ...prev, [fileName]: dataUrl };
      persistEvidenceOverrides(next);
      return next;
    });
  };

  const handleRemoveEvidence = (fileName: string) => {
    setEvidenceOverrides((prev) => {
      const next = { ...prev, [fileName]: null };
      persistEvidenceOverrides(next);
      return next;
    });
  };

  const handleRestoreEvidence = (fileName: string) => {
    setEvidenceOverrides((prev) => {
      const next = { ...prev };
      delete next[fileName];
      persistEvidenceOverrides(next);
      return next;
    });
  };

  const scrollToPortfolio = () => {
    const el = document.getElementById('portfolio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectSection = (id: PortfolioSectionId) => {
    setActiveSection(id);
    setMenuOpen(false);
    window.requestAnimationFrame(() => {
      scrollToPortfolio();
    });
  };

  const handleLogoClick = () => {
    setMenuOpen(false);
    setActiveSection('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadHtml = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      await downloadCleanHtmlPortfolio(portraitState.src, evidenceOverrides);
    } finally {
      setIsExporting(false);
    }
  };

  const currentIndex = PORTFOLIO_SECTIONS.findIndex((s) => s.id === activeSection);
  const prevSection = currentIndex > 0 ? PORTFOLIO_SECTIONS[currentIndex - 1] : null;
  const nextSection =
    currentIndex < PORTFOLIO_SECTIONS.length - 1
      ? PORTFOLIO_SECTIONS[currentIndex + 1]
      : null;

  const evidenceControls = {
    overrides: evidenceOverrides,
    onChangeImage: handleChangeEvidence,
    onRemoveImage: handleRemoveEvidence,
    onRestoreImage: handleRestoreEvidence,
  };

  const renderView = () => {
    switch (activeSection) {
      case 'bai-1':
        return <Bai1View {...evidenceControls} />;
      case 'bai-2':
        return <Bai2View {...evidenceControls} />;
      case 'bai-3':
        return <Bai3View {...evidenceControls} />;
      case 'bai-4':
        return <Bai4View {...evidenceControls} />;
      case 'bai-5':
        return <Bai5View {...evidenceControls} />;
      case 'bai-6':
        return <Bai6View {...evidenceControls} />;
      case 'tong-ket':
        return <TongKetView />;
      case 'home':
      default:
        return (
          <HomeView
            portraitSrc={portraitState.src}
            isCustomPortrait={portraitState.isCustom}
            onChangePortrait={handleChangePortrait}
            onRemovePortrait={handleRemovePortrait}
            onRestorePortrait={handleRestorePortrait}
            onSelectSection={handleSelectSection}
          />
        );
    }
  };

  return (
    <div className="bg-black text-white min-h-screen print:bg-white print:text-black">
      {/* Interactive screen experience */}
      <div className="print:hidden">
        <Navbar
          menuOpen={menuOpen}
          onToggleMenu={() => setMenuOpen((prev) => !prev)}
          onLogoClick={handleLogoClick}
        />

        <OverlayMenu
          open={menuOpen}
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
        />

        <main>
          <HeroSection
            portraitSrc={portraitState.src}
            onExploreClick={scrollToPortfolio}
          />

          {/* Expanded Digital Portfolio Workspace */}
          <section id="portfolio" className="bg-black scroll-mt-16 md:scroll-mt-20">
            <SectionSwitcher
              activeSection={activeSection}
              onSelectSection={handleSelectSection}
              onPrintPdf={handlePrintPdf}
              onDownloadHtml={handleDownloadHtml}
              isExporting={isExporting}
            />

            <div className="max-w-[1160px] mx-auto px-6 md:px-10 py-16 md:py-24">
              <div key={activeSection} className="animate-portfolio-in">
                {renderView()}
              </div>

              {/* Editorial Previous / Next Pagination */}
              <nav
                aria-label="Chuyển trang trước và sau"
                className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6"
              >
                {prevSection ? (
                  <button
                    type="button"
                    onClick={() => handleSelectSection(prevSection.id)}
                    className="text-left group cursor-pointer"
                  >
                    <span className="block text-xs text-white/40 mb-1">← Mục trước</span>
                    <span className="font-instrument text-2xl text-white group-hover:opacity-70 transition-opacity">
                      {prevSection.label}
                    </span>
                  </button>
                ) : (
                  <div />
                )}

                {nextSection ? (
                  <button
                    type="button"
                    onClick={() => handleSelectSection(nextSection.id)}
                    className="text-left sm:text-right group cursor-pointer"
                  >
                    <span className="block text-xs text-white/40 mb-1">Mục tiếp theo →</span>
                    <span className="font-instrument text-2xl text-white group-hover:opacity-70 transition-opacity">
                      {nextSection.label}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSelectSection('home')}
                    className="text-left sm:text-right group cursor-pointer"
                  >
                    <span className="block text-xs text-white/40 mb-1">Quay về đầu →</span>
                    <span className="font-instrument text-2xl text-white group-hover:opacity-70 transition-opacity">
                      Trang chủ
                    </span>
                  </button>
                )}
              </nav>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/10 bg-black">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/45">
            <p className="font-medium text-white/75 tracking-tight tabular-nums text-sm">
              26032326
            </p>
            <p>
              {STUDENT_INFO.fullName} · Lớp {STUDENT_INFO.className} · MSSV{' '}
              <span className="tabular-nums">{STUDENT_INFO.studentId}</span> · VNU-USSH ·{' '}
              {STUDENT_INFO.period}
            </p>
          </div>
        </footer>
      </div>

      {/* Dedicated clean printable document (shown only when printing / saving PDF) */}
      <PrintPortfolioDocument
        portraitSrc={portraitState.src}
        evidenceOverrides={evidenceOverrides}
      />
    </div>
  );
}
