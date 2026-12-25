import { PORTFOLIO_SECTIONS, PortfolioSectionId, STUDENT_INFO } from '../data/portfolioData';

interface OverlayMenuProps {
  open: boolean;
  activeSection: PortfolioSectionId;
  onSelectSection: (id: PortfolioSectionId) => void;
}

const OVERLAY_EASING = 'cubic-bezier(0.76, 0, 0.24, 1)';

export function OverlayMenu({ open, activeSection, onSelectSection }: OverlayMenuProps) {
  return (
    <div
      id="fullscreen-overlay-menu"
      aria-hidden={!open}
      style={{ transitionTimingFunction: OVERLAY_EASING }}
      className={`fixed inset-0 z-40 bg-black flex flex-col items-center justify-center transition-all duration-700 px-6 ${
        open ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
      }`}
    >
      <nav
        aria-label="Điều hướng Portfolio"
        className="flex flex-col items-center justify-center gap-3 md:gap-4 max-h-[82vh] overflow-y-auto no-scrollbar py-4"
      >
        {PORTFOLIO_SECTIONS.map((section, index) => {
          const isActive = activeSection === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectSection(section.id);
              }}
              style={{
                transitionTimingFunction: OVERLAY_EASING,
                transitionDelay: open ? `${150 + index * 80}ms` : '0ms',
              }}
              className={`group flex flex-col items-center text-center transition-all duration-600 ${
                open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <span
                className={`font-instrument text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] leading-tight transition-opacity duration-300 ${
                  isActive ? 'text-white underline underline-offset-8 decoration-white/40' : 'text-white group-hover:opacity-60'
                }`}
              >
                {section.label}
              </span>
              <span className="text-[11px] text-white/45 mt-0.5 max-w-md group-hover:text-white/70 transition-colors duration-300">
                {section.subtitle}
              </span>
            </a>
          );
        })}
      </nav>

      <div
        style={{
          transitionTimingFunction: OVERLAY_EASING,
          transitionDelay: open ? `${150 + PORTFOLIO_SECTIONS.length * 80}ms` : '0ms',
        }}
        className={`mt-6 text-center text-xs text-white/40 tracking-wide transition-all duration-600 ${
          open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        {STUDENT_INFO.fullName} · {STUDENT_INFO.className} · MSSV {STUDENT_INFO.studentId}
      </div>
    </div>
  );
}
