import { STUDENT_INFO, TONG_KET_DATA } from '../../data/portfolioData';

export function TongKetView() {
  return (
    <div className="space-y-16 md:space-y-20">
      <header className="space-y-5 pb-10 border-b border-white/10">
        <p className="text-xs md:text-sm text-white/50">
          {TONG_KET_DATA.meta.step} · {STUDENT_INFO.fullName} · {STUDENT_INFO.className} ·{' '}
          <span className="tabular-nums">{STUDENT_INFO.studentId}</span>
        </p>
        <h2 className="font-instrument text-4xl sm:text-5xl md:text-6xl text-white leading-[1.04] text-balance">
          3. {TONG_KET_DATA.meta.title}
        </h2>
        <p className="text-base md:text-lg text-white/75 leading-relaxed max-w-3xl">
          {TONG_KET_DATA.meta.lead}
        </p>
      </header>

      <section className="divide-y divide-white/10 border-y border-white/10">
        {TONG_KET_DATA.reflections.map((block) => (
          <article
            key={block.number}
            className="py-10 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10 items-baseline"
          >
            <div className="md:col-span-4 space-y-2">
              <p className="font-mono text-xs text-white/40 tabular-nums">
                {block.number}
              </p>
              <h3 className="font-instrument text-3xl text-white leading-tight">
                {block.title}
              </h3>
            </div>
            <div className="md:col-span-8 space-y-4 text-base md:text-lg text-white/80 leading-relaxed max-w-[68ch]">
              {block.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          </article>
        ))}
      </section>

      <div className="border border-white/15 bg-white/[0.02] p-6 md:p-8 space-y-3">
        <p className="text-xs text-white/45 uppercase tracking-[0.12em]">
          Lời kết
        </p>
        <p className="font-instrument text-2xl sm:text-3xl text-white/95 leading-snug max-w-3xl">
          “{TONG_KET_DATA.closingNote}”
        </p>
        <p className="text-xs text-white/50 pt-1">
          {STUDENT_INFO.fullName} · Lớp {STUDENT_INFO.className} · MSSV{' '}
          <span className="tabular-nums">{STUDENT_INFO.studentId}</span> · VNU-USSH ·{' '}
          {STUDENT_INFO.period}
        </p>
      </div>
    </div>
  );
}
