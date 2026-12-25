import { PORTFOLIO_SECTIONS, PortfolioSectionId } from '../data/portfolioData';

interface SectionSwitcherProps {
  activeSection: PortfolioSectionId;
  onSelectSection: (id: PortfolioSectionId) => void;
  onPrintPdf: () => void;
  onDownloadHtml: () => void;
  isExporting: boolean;
}

export function SectionSwitcher({
  activeSection,
  onSelectSection,
  onPrintPdf,
  onDownloadHtml,
  isExporting,
}: SectionSwitcherProps) {
  return (
    <div className="print:hidden relative md:sticky md:top-20 z-30 w-full bg-black/90 backdrop-blur-md border-y border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 flex flex-wrap md:flex-nowrap items-center justify-between gap-x-6">
        <nav
          aria-label="Thanh chuyển mục Digital Portfolio"
          className="flex items-center gap-6 md:gap-8 overflow-x-auto no-scrollbar min-w-0"
        >
          {PORTFOLIO_SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onSelectSection(section.id)}
                className={`relative py-4 text-sm whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-white font-medium'
                    : 'text-white/50 hover:text-white/85'
                }`}
              >
                {section.shortLabel}
                <span
                  className={`absolute left-0 right-0 bottom-0 h-[1px] bg-white transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 py-2.5 md:py-0 shrink-0">
          <button
            type="button"
            onClick={onPrintPdf}
            className="px-3.5 py-1.5 text-xs text-white/85 border border-white/20 hover:bg-white/10 transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            In / Lưu PDF
          </button>
          <button
            type="button"
            onClick={onDownloadHtml}
            disabled={isExporting}
            className="px-3.5 py-1.5 text-xs bg-white text-black font-medium hover:bg-white/90 disabled:opacity-60 transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            {isExporting ? 'Đang tạo...' : 'Tải bản HTML sạch'}
          </button>
        </div>
      </div>
    </div>
  );
}
