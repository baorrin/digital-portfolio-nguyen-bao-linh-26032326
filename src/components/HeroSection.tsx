import { useEffect, useState } from 'react';
import { STUDENT_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  portraitSrc: string | null;
  onExploreClick: () => void;
}

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260819_212700_3bb9329b-5c50-4257-a09b-ca85cf3654a3.mp4';
const ENTRANCE_EASING = 'cubic-bezier(0.16, 1, 0.3, 1)';

export function HeroSection({ portraitSrc, onExploreClick }: HeroSectionProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setMounted(true), 300);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      id="top"
      className="relative w-full h-screen overflow-hidden flex items-end justify-center bg-black"
    >
      {/* Background video wrapper — no overlay gradient, no controls, no poster */}
      <div
        style={{ transitionTimingFunction: ENTRANCE_EASING }}
        className={`absolute inset-0 transition-all duration-[1400ms] ${
          mounted ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
        }`}
      >
        <video
          src={VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />
      </div>

      {/* Foreground bottom-centered content */}
      <div className="relative z-10 text-center px-6 pb-14 md:pb-20 max-w-4xl mx-auto flex flex-col items-center">
        {/* Compact personal portrait neatly positioned above H1 without obscuring text/CTA */}
        {portraitSrc && (
          <div
            style={{
              transitionTimingFunction: ENTRANCE_EASING,
              transitionDelay: mounted ? '260ms' : '0ms',
            }}
            className={`mb-5 md:mb-6 transition-all duration-[900ms] ${
              mounted ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'
            }`}
          >
            <img
              src={portraitSrc}
              alt={`Ảnh thẻ chân dung ${STUDENT_INFO.fullName}, sinh viên lớp ${STUDENT_INFO.className}, MSSV ${STUDENT_INFO.studentId}, VNU-USSH`}
              className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full object-cover object-[50%_18%] border border-white/30 bg-black shadow-2xl"
            />
          </div>
        )}

        <h1
          style={{
            transitionTimingFunction: ENTRANCE_EASING,
            transitionDelay: mounted ? '400ms' : '0ms',
          }}
          className={`font-instrument text-white text-[2.5rem] leading-[0.98] sm:text-5xl md:text-6xl lg:text-7xl mb-5 md:mb-6 transition-all duration-[900ms] ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {STUDENT_INFO.fullName}
          <br className="hidden sm:block" /> Digital Portfolio
        </h1>

        <p
          style={{
            transitionTimingFunction: ENTRANCE_EASING,
            transitionDelay: mounted ? '600ms' : '0ms',
          }}
          className={`text-white/80 text-sm sm:text-base md:text-lg mb-8 md:mb-9 max-w-2xl mx-auto leading-relaxed transition-all duration-[900ms] ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Sinh viên lớp {STUDENT_INFO.className} · MSSV: {STUDENT_INFO.studentId} · VNU-USSH · {STUDENT_INFO.course}
        </p>

        <div
          style={{
            transitionTimingFunction: ENTRANCE_EASING,
            transitionDelay: mounted ? '800ms' : '0ms',
          }}
          className={`transition-all duration-[900ms] ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href="#portfolio"
            onClick={(e) => {
              e.preventDefault();
              onExploreClick();
            }}
            className="inline-block px-8 py-3.5 bg-white text-black text-sm md:text-base font-medium rounded-full hover:bg-white/90 transition-colors duration-200"
          >
            Khám phá 6 bài tập
          </a>
        </div>
      </div>
    </section>
  );
}
