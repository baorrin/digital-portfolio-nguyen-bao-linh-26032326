import { useEffect, useState } from 'react';
import { Flower2 } from 'lucide-react';

interface NavbarProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onLogoClick: () => void;
}

const ENTRANCE_EASING = 'cubic-bezier(0.16, 1, 0.3, 1)';
const OVERLAY_EASING = 'cubic-bezier(0.76, 0, 0.24, 1)';

export function Navbar({ menuOpen, onToggleMenu, onLogoClick }: NavbarProps) {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setMounted(true), 100);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-500 ${
        scrolled && !menuOpen ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
        {/* Left — logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onLogoClick();
          }}
          style={{
            transitionTimingFunction: ENTRANCE_EASING,
            transitionDelay: mounted ? '0ms' : '0ms',
          }}
          className={`text-white text-xl md:text-2xl font-semibold tracking-tight tabular-nums z-50 whitespace-nowrap shrink-0 transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
        >
          26032326
        </a>

        {/* Center — desktop Navigate / Close pill */}
        <button
          type="button"
          onClick={onToggleMenu}
          aria-expanded={menuOpen}
          aria-controls="fullscreen-overlay-menu"
          style={{
            transitionTimingFunction: ENTRANCE_EASING,
            transitionDelay: mounted ? '200ms' : '0ms',
          }}
          className={`hidden md:flex items-center gap-2 px-5 py-2 rounded-full border border-white/20 text-white/90 text-sm hover:bg-white/10 transition-all duration-700 cursor-pointer whitespace-nowrap shrink-0 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
        >
          {menuOpen ? 'Close' : 'Navigate'}
        </button>

        {/* Right — desktop Flower2 icon */}
        <div
          style={{
            transitionTimingFunction: ENTRANCE_EASING,
            transitionDelay: mounted ? '400ms' : '0ms',
          }}
          className={`hidden md:flex items-center justify-center transition-all duration-700 shrink-0 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
        >
          <Flower2 className="w-7 h-7 text-white/90" aria-hidden="true" />
        </div>

        {/* Right — mobile hamburger */}
        <button
          type="button"
          onClick={onToggleMenu}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="fullscreen-overlay-menu"
          style={{
            transitionTimingFunction: ENTRANCE_EASING,
            transitionDelay: mounted ? '200ms' : '0ms',
          }}
          className={`flex md:hidden flex-col items-center justify-center gap-1.5 w-8 h-8 z-50 cursor-pointer transition-all duration-700 shrink-0 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
        >
          <span
            style={{ transitionTimingFunction: OVERLAY_EASING }}
            className={`block w-6 h-[2px] bg-white transition-transform duration-500 ${
              menuOpen ? 'rotate-45 translate-y-[4px]' : ''
            }`}
          />
          <span
            style={{ transitionTimingFunction: OVERLAY_EASING }}
            className={`block w-6 h-[2px] bg-white transition-transform duration-500 ${
              menuOpen ? '-rotate-45 -translate-y-[4px]' : ''
            }`}
          />
        </button>
      </div>
    </header>
  );
}
