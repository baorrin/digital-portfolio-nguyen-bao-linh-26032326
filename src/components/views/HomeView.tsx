import { useRef } from 'react';
import {
  HOME_DATA,
  PORTFOLIO_SECTIONS,
  PortfolioSectionId,
  STUDENT_INFO,
} from '../../data/portfolioData';

interface HomeViewProps {
  portraitSrc: string | null;
  isCustomPortrait: boolean;
  onChangePortrait: (dataUrl: string) => void;
  onRemovePortrait: () => void;
  onRestorePortrait: () => void;
  onSelectSection: (id: PortfolioSectionId) => void;
}

export function HomeView({
  portraitSrc,
  isCustomPortrait,
  onChangePortrait,
  onRemovePortrait,
  onRestorePortrait,
  onSelectSection,
}: HomeViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const lessons = PORTFOLIO_SECTIONS.filter((s) => s.id !== 'home' && s.id !== 'tong-ket');
  const summarySection = PORTFOLIO_SECTIONS.find((s) => s.id === 'tong-ket');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        onChangePortrait(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-16 md:space-y-24">
      {/* Header */}
      <header className="space-y-6 pb-12 border-b border-white/10">
        <p className="text-xs md:text-sm text-white/50 tracking-wide">
          Bước 1 · Digital Portfolio cá nhân · {STUDENT_INFO.period}
        </p>
        <h2 className="font-instrument text-4xl sm:text-5xl md:text-6xl text-white leading-[1.02] max-w-3xl text-balance">
          Giới thiệu trang chủ Portfolio
        </h2>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/65">
          <span>{STUDENT_INFO.fullName}</span>
          <span aria-hidden="true" className="text-white/25">·</span>
          <span>Lớp {STUDENT_INFO.className}</span>
          <span aria-hidden="true" className="text-white/25">·</span>
          <span className="tabular-nums">MSSV {STUDENT_INFO.studentId}</span>
          <span aria-hidden="true" className="text-white/25">·</span>
          <span>VNU-USSH</span>
        </div>
      </header>

      {/* 1.1 Giới thiệu bản thân + Ảnh chân dung cá nhân */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 pb-14 border-b border-white/10">
        <div className="md:col-span-4 space-y-5">
          <div>
            <p className="text-xs text-white/45 mb-2 tabular-nums">1.1</p>
            <h3 className="font-instrument text-3xl md:text-4xl text-white leading-tight">
              Giới thiệu bản thân
            </h3>
          </div>

          <figure className="space-y-3 max-w-[260px]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-white/20 bg-white/[0.03]">
              {portraitSrc ? (
                <img
                  src={portraitSrc}
                  alt={`Ảnh thẻ chân dung ${STUDENT_INFO.fullName}, sinh viên lớp ${STUDENT_INFO.className}, MSSV ${STUDENT_INFO.studentId}, VNU-USSH`}
                  className="w-full h-full object-cover object-[50%_15%]"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center border border-dashed border-white/25">
                  <svg
                    aria-hidden="true"
                    className="w-9 h-9 text-white/35 mb-3"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 20c0-3.87 3.13-7 7-7s7 3.13 7 7" />
                  </svg>
                  <p className="text-xs text-white/60">Chưa có ảnh chân dung</p>
                </div>
              )}
            </div>

            <div className="print:hidden flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-white/85 underline underline-offset-4 hover:text-white transition-colors cursor-pointer"
              >
                {portraitSrc ? 'Đổi ảnh' : 'Tải ảnh lên'}
              </button>
              {portraitSrc && (
                <button
                  type="button"
                  onClick={onRemovePortrait}
                  className="text-white/50 hover:text-white transition-colors cursor-pointer"
                >
                  Xóa ảnh
                </button>
              )}
              {(isCustomPortrait || !portraitSrc) && (
                <button
                  type="button"
                  onClick={onRestorePortrait}
                  className="text-white/50 hover:text-white transition-colors cursor-pointer"
                >
                  Khôi phục ảnh gốc
                </button>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              aria-label="Chọn ảnh chân dung cá nhân"
            />

            <figcaption className="text-xs text-white/50">
              {STUDENT_INFO.fullName} · {STUDENT_INFO.className} ·{' '}
              <span className="tabular-nums">{STUDENT_INFO.studentId}</span>
            </figcaption>
          </figure>
        </div>

        <div className="md:col-span-8 space-y-5 text-base md:text-lg text-white/80 leading-relaxed max-w-[68ch] md:pt-8">
          {HOME_DATA.introParagraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* 1.2 Mục tiêu học tập */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 pb-14 border-b border-white/10">
        <div className="md:col-span-4">
          <p className="text-xs text-white/45 mb-2 tabular-nums">1.2</p>
          <h3 className="font-instrument text-3xl md:text-4xl text-white leading-tight">
            Mục tiêu học tập
          </h3>
        </div>
        <ol className="md:col-span-8 divide-y divide-white/10">
          {HOME_DATA.learningGoals.map((goal, idx) => (
            <li
              key={idx}
              className="py-4 first:pt-0 last:pb-0 flex items-baseline gap-5 text-base text-white/80 leading-relaxed"
            >
              <span className="font-mono text-xs text-white/40 tabular-nums shrink-0">
                0{idx + 1}
              </span>
              <span>{goal}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* 1.3 Mục tiêu của Digital Portfolio */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 pb-14 border-b border-white/10">
        <div className="md:col-span-4">
          <p className="text-xs text-white/45 mb-2 tabular-nums">1.3</p>
          <h3 className="font-instrument text-3xl md:text-4xl text-white leading-tight">
            Mục tiêu của Digital Portfolio
          </h3>
        </div>
        <div className="md:col-span-8 space-y-6">
          <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-[68ch]">
            {HOME_DATA.portfolioPurpose}
          </p>
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-white/10 text-sm">
            <div>
              <p className="text-white/45 text-xs mb-1">Học phần</p>
              <p className="text-white/90">{STUDENT_INFO.course}</p>
            </div>
            <div>
              <p className="text-white/45 text-xs mb-1">Đơn vị đào tạo</p>
              <p className="text-white/90">{STUDENT_INFO.university}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Index of Bước 2: 6 bài tập thành phần */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs text-white/45 mb-2">Bước 2</p>
            <h3 className="font-instrument text-3xl md:text-4xl text-white">
              Hệ thống hóa và trình bày kết quả 6 bài tập thành phần
            </h3>
          </div>
          <p className="text-xs text-white/45 whitespace-nowrap">
            Chọn bài để xem chi tiết
          </p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {lessons.map((lesson, idx) => (
            <button
              key={lesson.id}
              type="button"
              onClick={() => onSelectSection(lesson.id)}
              className="group w-full py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left hover:bg-white/[0.02] transition-colors duration-200 cursor-pointer px-2 -mx-2"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-mono text-xs text-white/40 tabular-nums shrink-0">
                  0{idx + 1}
                </span>
                <div>
                  <span className="font-instrument text-2xl md:text-3xl text-white group-hover:opacity-75 transition-opacity">
                    {lesson.label}
                  </span>
                  <p className="text-sm text-white/60 mt-1">{lesson.subtitle}</p>
                </div>
              </div>
              <span className="text-xs text-white/45 group-hover:text-white transition-colors whitespace-nowrap self-end sm:self-center">
                Xem nội dung →
              </span>
            </button>
          ))}
        </div>

        {summarySection && (
          <div className="pt-4">
            <button
              type="button"
              onClick={() => onSelectSection(summarySection.id)}
              className="group w-full py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left border border-white/15 bg-white/[0.02] hover:border-white/40 transition-colors duration-200 cursor-pointer px-6"
            >
              <div>
                <p className="text-xs text-white/45 mb-1">Bước 3</p>
                <span className="font-instrument text-2xl md:text-3xl text-white group-hover:opacity-75 transition-opacity">
                  {summarySection.label}
                </span>
                <p className="text-sm text-white/60 mt-1">{summarySection.subtitle}</p>
              </div>
              <span className="text-xs text-white/55 group-hover:text-white transition-colors whitespace-nowrap self-end sm:self-center">
                Xem tổng kết →
              </span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
