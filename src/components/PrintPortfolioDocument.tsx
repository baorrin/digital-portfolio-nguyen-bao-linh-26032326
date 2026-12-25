import {
  BAI1_DATA,
  BAI2_DATA,
  BAI3_DATA,
  BAI4_DATA,
  BAI5_DATA,
  BAI6_DATA,
  EvidenceImageItem,
  HOME_DATA,
  STUDENT_INFO,
  TONG_KET_DATA,
} from '../data/portfolioData';

interface PrintPortfolioDocumentProps {
  portraitSrc: string | null;
  evidenceOverrides: Record<string, string | null>;
}

function resolveImages(
  items: EvidenceImageItem[],
  overrides: Record<string, string | null>
): Array<EvidenceImageItem & { src: string }> {
  return items
    .map((item) => {
      const hasOverride = Object.prototype.hasOwnProperty.call(overrides, item.fileName);
      const src = hasOverride ? overrides[item.fileName] : item.src;
      return src ? { ...item, src } : null;
    })
    .filter((item): item is EvidenceImageItem & { src: string } => item !== null);
}

export function PrintPortfolioDocument({
  portraitSrc,
  evidenceOverrides,
}: PrintPortfolioDocumentProps) {
  const bai1Imgs = resolveImages(BAI1_DATA.evidenceImages, evidenceOverrides);
  const bai2Imgs = BAI2_DATA.evidenceImages.filter(
    (img): img is EvidenceImageItem & { src: string } => Boolean(img.src)
  );
  const bai3Imgs = BAI3_DATA.evidenceImages.filter(
    (img): img is EvidenceImageItem & { src: string } => Boolean(img.src)
  );
  const bai4Imgs = resolveImages(BAI4_DATA.evidenceImages, evidenceOverrides);
  const bai5Imgs = resolveImages(BAI5_DATA.evidenceImages, evidenceOverrides);
  const bai6Imgs = resolveImages(BAI6_DATA.evidenceImages, evidenceOverrides);

  return (
    <article className="hidden print:block bg-white text-black font-sans text-[13px] leading-relaxed">
      {/* Cover & Trang chủ */}
      <header className="border-b-2 border-black pb-6 mb-8 flex items-center justify-between gap-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.1em] text-neutral-600 mb-2">
            Digital Portfolio · {STUDENT_INFO.period}
          </p>
          <h1 className="font-instrument text-5xl text-black leading-tight mb-3">
            {STUDENT_INFO.fullName}
          </h1>
          <p className="text-sm text-neutral-700">
            Lớp {STUDENT_INFO.className} · MSSV {STUDENT_INFO.studentId} · {STUDENT_INFO.university}
          </p>
          <p className="text-sm text-neutral-700">
            Học phần: {STUDENT_INFO.course}
          </p>
        </div>
        {portraitSrc && (
          <img
            src={portraitSrc}
            alt={`Ảnh thẻ chân dung ${STUDENT_INFO.fullName}, sinh viên lớp ${STUDENT_INFO.className}, MSSV ${STUDENT_INFO.studentId}, VNU-USSH`}
            className="w-28 h-36 object-cover object-[50%_15%] border border-neutral-300 shrink-0"
          />
        )}
      </header>

      <section className="space-y-5">
        <div>
          <p className="text-[11px] uppercase tracking-[0.08em] text-neutral-500">Bước 1 · Trang chủ</p>
          <h2 className="font-instrument text-3xl text-black">Giới thiệu trang chủ Portfolio</h2>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-base text-black">1.1. Giới thiệu bản thân</h3>
          {HOME_DATA.introParagraphs.map((p, i) => (
            <p key={i} className="text-neutral-800">{p}</p>
          ))}
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-base text-black">1.2. Mục tiêu học tập</h3>
          <ol className="list-decimal pl-5 space-y-1 text-neutral-800">
            {HOME_DATA.learningGoals.map((g, i) => (
              <li key={i}>{g}</li>
            ))}
          </ol>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-base text-black">1.3. Mục tiêu của Digital Portfolio</h3>
          <p className="text-neutral-800">{HOME_DATA.portfolioPurpose}</p>
        </div>
      </section>

      {/* Bài 1 */}
      <section className="print-page-break space-y-4">
        <header className="border-b border-neutral-300 pb-3">
          <p className="text-[11px] text-neutral-500">
            Bài 1 ({BAI1_DATA.meta.section}) · Ngày thực hiện: {BAI1_DATA.meta.date}
          </p>
          <h2 className="font-instrument text-3xl text-black">{BAI1_DATA.meta.title}</h2>
          <p className="text-neutral-800 mt-1">
            <strong>Mục tiêu:</strong> {BAI1_DATA.meta.goal}
          </p>
        </header>

        <div>
          <h3 className="font-semibold text-sm mb-1">1. Đánh giá tình trạng dữ liệu ban đầu</h3>
          <p className="text-neutral-800">{BAI1_DATA.initialStatus}</p>
        </div>

        <div>
          <h3 className="font-semibold text-sm mb-1">2. Cấu trúc thư mục tối ưu và quy tắc đặt tên tệp</h3>
          <pre className="bg-neutral-100 border border-neutral-300 p-3 text-[11px] font-mono leading-snug">
            {BAI1_DATA.folderTree}
          </pre>
          <p className="mt-2 text-neutral-800">
            <strong>Quy tắc:</strong> <code className="font-mono text-[12px]">{BAI1_DATA.namingPattern}</code>
            {' · '}
            <strong>Ví dụ:</strong> <code className="font-mono text-[12px]">{BAI1_DATA.namingExample}</code>. {BAI1_DATA.namingNote}
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-sm mb-1">3. Quy trình thực hiện và đánh giá</h3>
          <ul className="list-disc pl-5 space-y-1 text-neutral-800">
            {BAI1_DATA.processSteps.map((s, i) => (
              <li key={i}>
                <strong>{s.step}:</strong> {s.detail}
              </li>
            ))}
          </ul>
          <p className="mt-2 p-2.5 border border-neutral-300 bg-neutral-50 text-neutral-900">
            <strong>Tiêu chí đánh giá:</strong> {BAI1_DATA.metricFormula} — {BAI1_DATA.metricTarget}
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-sm mb-1">4. Chiến lược và lịch sao lưu dữ liệu (2 phương pháp)</h3>
          <p className="text-neutral-800 mb-2">{BAI1_DATA.backupStrategy}</p>
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-neutral-100">
                <th className="border border-neutral-300 p-2 text-left w-1/4">Thời điểm</th>
                <th className="border border-neutral-300 p-2 text-left">Công việc sao lưu định kỳ</th>
              </tr>
            </thead>
            <tbody>
              {BAI1_DATA.backupSchedule.map((r, i) => (
                <tr key={i}>
                  <td className="border border-neutral-300 p-2 font-medium">{r.frequency}</td>
                  <td className="border border-neutral-300 p-2">{r.task}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {bai1Imgs.length > 0 && (
          <div>
            <h3 className="font-semibold text-sm mb-2">Hình ảnh minh chứng</h3>
            <div className="grid grid-cols-2 gap-4">
              {bai1Imgs.map((img) => (
                <figure key={img.fileName} className="print-avoid-break">
                  <img src={img.src} alt={img.alt} className="w-full object-contain border border-neutral-300" />
                  <figcaption className="mt-1 text-[11px] text-neutral-600">
                    <strong className="text-black block">{img.title}</strong>
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Bài 2 */}
      <section className="print-page-break space-y-4">
        <header className="border-b border-neutral-300 pb-3">
          <p className="text-[11px] text-neutral-500">
            Bài 2 ({BAI2_DATA.meta.section}) · Ngày thực hiện: {BAI2_DATA.meta.date}
          </p>
          <h2 className="font-instrument text-3xl text-black">{BAI2_DATA.meta.title}</h2>
          <p className="text-neutral-800 mt-1">
            <strong>Chủ đề:</strong> {BAI2_DATA.meta.topic}
          </p>
        </header>

        <div>
          <h3 className="font-semibold text-sm mb-1">1. Quy trình tìm kiếm và từ khóa/toán tử sử dụng</h3>
          <p className="text-neutral-800">{BAI2_DATA.searchProcess}</p>
        </div>

        <div>
          <h3 className="font-semibold text-sm mb-1">2. Bảng đánh giá độ tin cậy của 12 nguồn tài liệu</h3>
          <p className="text-[11px] text-neutral-600 mb-2">{BAI2_DATA.scaleNote}</p>
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-neutral-100">
                <th className="border border-neutral-300 p-1.5 text-center w-10">STT</th>
                <th className="border border-neutral-300 p-1.5 text-left">Tác giả, năm</th>
                <th className="border border-neutral-300 p-1.5 text-left">Loại nguồn</th>
                <th className="border border-neutral-300 p-1.5 text-center">T</th>
                <th className="border border-neutral-300 p-1.5 text-center">XB</th>
                <th className="border border-neutral-300 p-1.5 text-center">PP</th>
                <th className="border border-neutral-300 p-1.5 text-center">KT</th>
                <th className="border border-neutral-300 p-1.5 text-center">CN</th>
                <th className="border border-neutral-300 p-1.5 text-center">TB</th>
              </tr>
            </thead>
            <tbody>
              {BAI2_DATA.sources.map((r) => (
                <tr key={r.stt}>
                  <td className="border border-neutral-300 p-1.5 text-center tabular-nums">{r.stt}</td>
                  <td className="border border-neutral-300 p-1.5 font-medium">{r.authorYear}</td>
                  <td className="border border-neutral-300 p-1.5">{r.type}</td>
                  <td className="border border-neutral-300 p-1.5 text-center tabular-nums">{r.t}</td>
                  <td className="border border-neutral-300 p-1.5 text-center tabular-nums">{r.xb}</td>
                  <td className="border border-neutral-300 p-1.5 text-center tabular-nums">{r.pp}</td>
                  <td className="border border-neutral-300 p-1.5 text-center tabular-nums">{r.kt}</td>
                  <td className="border border-neutral-300 p-1.5 text-center tabular-nums">{r.cn}</td>
                  <td className="border border-neutral-300 p-1.5 text-center font-semibold tabular-nums">
                    {r.tb.toFixed(1).replace('.', ',')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 p-3 border border-neutral-300 bg-neutral-50 text-neutral-800">
            <strong>Nhận xét tổng hợp:</strong> {BAI2_DATA.summaryComment}
          </p>
        </div>

        {bai2Imgs.length > 0 && (
          <figure className="print-avoid-break space-y-2">
            <h3 className="font-semibold text-sm">Hình ảnh minh chứng (Bảng 12 nguồn chuẩn Harvard)</h3>
            <div className="flex flex-col border border-neutral-300 bg-white">
              {bai2Imgs.map((img) => (
                <img
                  key={img.fileName}
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto object-contain block"
                />
              ))}
            </div>
            <figcaption className="text-[11px] text-neutral-700">
              {BAI2_DATA.evidenceCaption}
            </figcaption>
          </figure>
        )}
      </section>

      {/* Bài 3 */}
      <section className="print-page-break space-y-4">
        <header className="border-b border-neutral-300 pb-3">
          <p className="text-[11px] text-neutral-500">
            Bài 3 ({BAI3_DATA.meta.section}) · Ngày thực hiện: {BAI3_DATA.meta.date} · Công cụ: {BAI3_DATA.meta.tool}
          </p>
          <h2 className="font-instrument text-3xl text-black">{BAI3_DATA.meta.title}</h2>
          <p className="text-neutral-800 mt-1">
            <strong>Chủ đề:</strong> {BAI3_DATA.meta.topic}
          </p>
        </header>

        <div>
          <h3 className="font-semibold text-sm mb-2">1. So sánh 3 cấp độ Prompt qua 3 tác vụ học tập</h3>
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-neutral-100">
                <th className="border border-neutral-300 p-2 text-left w-[18%]">Tác vụ</th>
                <th className="border border-neutral-300 p-2 text-left w-[23%]">Prompt cơ bản</th>
                <th className="border border-neutral-300 p-2 text-left w-[28%]">Prompt cải tiến</th>
                <th className="border border-neutral-300 p-2 text-left w-[31%]">Prompt nâng cao</th>
              </tr>
            </thead>
            <tbody>
              {BAI3_DATA.comparison.map((r, i) => (
                <tr key={i}>
                  <td className="border border-neutral-300 p-2 font-medium align-top">{r.task}</td>
                  <td className="border border-neutral-300 p-2 align-top">{r.basic}</td>
                  <td className="border border-neutral-300 p-2 align-top">{r.improved}</td>
                  <td className="border border-neutral-300 p-2 align-top">{r.advanced}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h3 className="font-semibold text-sm mb-2">2. Đánh giá định lượng (Thang điểm 1–5)</h3>
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-neutral-100">
                <th className="border border-neutral-300 p-2 text-left">Phiên bản Prompt</th>
                <th className="border border-neutral-300 p-2 text-center">Chính xác</th>
                <th className="border border-neutral-300 p-2 text-center">Đầy đủ</th>
                <th className="border border-neutral-300 p-2 text-center">Rõ ràng</th>
                <th className="border border-neutral-300 p-2 text-center">Cấu trúc</th>
                <th className="border border-neutral-300 p-2 text-center">Phù hợp</th>
              </tr>
            </thead>
            <tbody>
              {BAI3_DATA.quantitativeScores.map((r) => (
                <tr key={r.version}>
                  <td className="border border-neutral-300 p-2 font-medium">{r.version}</td>
                  <td className="border border-neutral-300 p-2 text-center tabular-nums">{r.accuracy}</td>
                  <td className="border border-neutral-300 p-2 text-center tabular-nums">{r.completeness}</td>
                  <td className="border border-neutral-300 p-2 text-center tabular-nums">{r.clarity}</td>
                  <td className="border border-neutral-300 p-2 text-center tabular-nums">{r.structure}</td>
                  <td className="border border-neutral-300 p-2 text-center tabular-nums">{r.relevance}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-3 p-3 border border-neutral-400 bg-neutral-50">
            <p className="text-[11px] uppercase tracking-[0.08em] text-neutral-600 mb-1">
              Công thức viết Prompt hiệu quả rút ra từ thực nghiệm
            </p>
            <p className="font-mono font-semibold text-black">
              PROMPT = {BAI3_DATA.formulaParts.join(' + ')}
            </p>
          </div>
        </div>

        {bai3Imgs.length > 0 && (
          <figure className="print-avoid-break space-y-2">
            <h3 className="font-semibold text-sm">
              Hình ảnh minh chứng (Bảng 3 cấp độ Prompt &amp; đánh giá định lượng)
            </h3>
            <div className="border border-neutral-300 bg-white p-2">
              {bai3Imgs.map((img) => (
                <img
                  key={img.fileName}
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto object-contain block"
                />
              ))}
            </div>
            <figcaption className="text-[11px] text-neutral-700">
              {BAI3_DATA.evidenceCaption}
            </figcaption>
          </figure>
        )}
      </section>

      {/* Bài 4 */}
      <section className="print-page-break space-y-4">
        <header className="border-b border-neutral-300 pb-3">
          <p className="text-[11px] text-neutral-500">
            Bài 4 ({BAI4_DATA.meta.section}) · Thời gian: {BAI4_DATA.meta.timeRange}
          </p>
          <h2 className="font-instrument text-3xl text-black">{BAI4_DATA.meta.title}</h2>
          <p className="text-neutral-800 mt-1">
            <strong>Chủ đề dự án:</strong> {BAI4_DATA.meta.topic}
          </p>
        </header>

        <p className="text-neutral-800">{BAI4_DATA.intro}</p>

        <table className="w-full border-collapse text-[12px]">
          <thead>
            <tr className="bg-neutral-100">
              <th className="border border-neutral-300 p-2 text-left w-[17%]">Công cụ</th>
              <th className="border border-neutral-300 p-2 text-left w-[31%]">Vai trò trong dự án</th>
              <th className="border border-neutral-300 p-2 text-left w-[24%]">Ưu điểm</th>
              <th className="border border-neutral-300 p-2 text-left w-[28%]">Hạn chế &amp; Cách khắc phục</th>
            </tr>
          </thead>
          <tbody>
            {BAI4_DATA.tools.map((r) => (
              <tr key={r.tool}>
                <td className="border border-neutral-300 p-2 font-medium align-top">{r.tool}</td>
                <td className="border border-neutral-300 p-2 align-top">{r.role}</td>
                <td className="border border-neutral-300 p-2 align-top">{r.pros}</td>
                <td className="border border-neutral-300 p-2 align-top">{r.consAndFix}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {bai4Imgs.length > 0 && (
          <div>
            <h3 className="font-semibold text-sm mb-2">Hình ảnh minh chứng</h3>
            <div className="grid grid-cols-2 gap-4 items-start">
              {bai4Imgs.map((img) => (
                <figure key={img.fileName} className="print-avoid-break">
                  <img src={img.src} alt={img.alt} className="w-full object-contain border border-neutral-300" />
                  <figcaption className="mt-1 text-[11px] text-neutral-600">
                    <strong className="text-black block">{img.title}</strong>
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Bài 5 */}
      <section className="print-page-break space-y-4">
        <header className="border-b border-neutral-300 pb-3">
          <p className="text-[11px] text-neutral-500">
            Bài 5 ({BAI5_DATA.meta.section}) · Đối tượng: {BAI5_DATA.meta.audience}
          </p>
          <h2 className="font-instrument text-3xl text-black">{BAI5_DATA.meta.title}</h2>
          <p className="text-neutral-800 mt-1">
            <strong>Đề tài:</strong> {BAI5_DATA.meta.topic}
          </p>
        </header>

        <ul className="list-disc pl-5 space-y-1.5 text-neutral-800">
          {BAI5_DATA.products.map((p) => (
            <li key={p.index}>
              <strong>{p.label} – {p.title}:</strong> {p.description}
            </li>
          ))}
        </ul>

        <div>
          <h3 className="font-semibold text-sm mb-1.5">Bảng theo dõi tiến độ công việc (9 đầu mục)</h3>
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-neutral-100">
                <th className="border border-neutral-300 p-1.5 text-center w-10">STT</th>
                <th className="border border-neutral-300 p-1.5 text-left">Công việc</th>
                <th className="border border-neutral-300 p-1.5 text-left">Công cụ</th>
                <th className="border border-neutral-300 p-1.5 text-left">Thời gian</th>
                <th className="border border-neutral-300 p-1.5 text-left">Trạng thái</th>
                <th className="border border-neutral-300 p-1.5 text-right">Tiến độ</th>
              </tr>
            </thead>
            <tbody>
              {BAI5_DATA.excelTasks.map((r) => (
                <tr key={r.stt}>
                  <td className="border border-neutral-300 p-1.5 text-center tabular-nums">{r.stt}</td>
                  <td className="border border-neutral-300 p-1.5 font-medium">{r.task}</td>
                  <td className="border border-neutral-300 p-1.5">{r.tool}</td>
                  <td className="border border-neutral-300 p-1.5 tabular-nums">{r.day}</td>
                  <td className="border border-neutral-300 p-1.5">{r.status}</td>
                  <td className="border border-neutral-300 p-1.5 text-right tabular-nums">{r.progress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {bai5Imgs.length > 0 && (
          <div>
            <h3 className="font-semibold text-sm mb-2">Hình ảnh minh chứng</h3>
            <div className="grid grid-cols-2 gap-4 items-start">
              {bai5Imgs.map((img) => (
                <figure key={img.fileName} className="print-avoid-break">
                  <img src={img.src} alt={img.alt} className="w-full object-contain border border-neutral-300" />
                  <figcaption className="mt-1 text-[11px] text-neutral-600">
                    <strong className="text-black block">{img.title}</strong>
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Bài 6 */}
      <section className="print-page-break space-y-4">
        <header className="border-b border-neutral-300 pb-3">
          <p className="text-[11px] text-neutral-500">
            Bài 6 ({BAI6_DATA.meta.section}) · Liêm chính học thuật &amp; Đạo đức AI
          </p>
          <h2 className="font-instrument text-3xl text-black">{BAI6_DATA.meta.title}</h2>
          <p className="text-neutral-800 mt-1">
            <strong>Nhiệm vụ:</strong> {BAI6_DATA.meta.mission}
          </p>
        </header>

        <div>
          <h3 className="font-semibold text-sm mb-1">1. Bối cảnh chính sách AI tại VNU-USSH</h3>
          <p className="text-neutral-800">{BAI6_DATA.policyContext}</p>
        </div>

        <div>
          <h3 className="font-semibold text-sm mb-1">2. Bộ 7 nguyên tắc cá nhân khi sử dụng AI có trách nhiệm</h3>
          <ol className="list-decimal pl-5 space-y-1 text-neutral-800">
            {BAI6_DATA.principles.map((p) => (
              <li key={p.number}>
                <strong>{p.title}:</strong> {p.detail}
              </li>
            ))}
          </ol>
        </div>

        {bai6Imgs.length > 0 && (
          <div>
            <h3 className="font-semibold text-sm mb-2">Hình ảnh minh chứng</h3>
            {bai6Imgs.map((img) => (
              <figure key={img.fileName} className="print-avoid-break max-w-2xl">
                <img src={img.src} alt={img.alt} className="w-full object-contain border border-neutral-300" />
                <figcaption className="mt-1 text-[11px] text-neutral-600">
                  <strong className="text-black block">{img.title}</strong>
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      {/* 3. Tổng kết */}
      <section className="print-page-break space-y-5">
        <header className="border-b border-neutral-300 pb-3">
          <p className="text-[11px] text-neutral-500">
            {TONG_KET_DATA.meta.step} · {STUDENT_INFO.fullName} · {STUDENT_INFO.className} · MSSV {STUDENT_INFO.studentId}
          </p>
          <h2 className="font-instrument text-3xl text-black">
            3. {TONG_KET_DATA.meta.title}
          </h2>
          <p className="text-neutral-700 mt-1">{TONG_KET_DATA.meta.lead}</p>
        </header>

        <div className="space-y-4">
          {TONG_KET_DATA.reflections.map((block) => (
            <div key={block.number} className="print-avoid-break">
              <h3 className="font-semibold text-sm text-black mb-1">
                {block.number}. {block.title}
              </h3>
              {block.paragraphs.map((text, idx) => (
                <p key={idx} className="text-neutral-800">{text}</p>
              ))}
            </div>
          ))}
        </div>

        <div className="p-3 border border-neutral-300 bg-neutral-50 print-avoid-break">
          <p className="text-[11px] uppercase tracking-[0.08em] text-neutral-500 mb-1">Lời kết</p>
          <p className="text-neutral-900 italic">“{TONG_KET_DATA.closingNote}”</p>
        </div>
      </section>

      <footer className="mt-10 pt-3 border-t border-neutral-300 flex items-center justify-between text-[11px] text-neutral-500">
        <span>26032326 · Digital Portfolio</span>
        <span>
          {STUDENT_INFO.fullName} · Lớp {STUDENT_INFO.className} · MSSV {STUDENT_INFO.studentId} · VNU-USSH
        </span>
      </footer>
    </article>
  );
}
