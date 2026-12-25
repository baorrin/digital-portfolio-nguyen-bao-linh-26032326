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

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function toDataUrl(src: string): Promise<string> {
  if (src.startsWith('data:')) return src;
  try {
    const res = await fetch(src);
    if (!res.ok) return src;
    const blob = await res.blob();
    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  } catch {
    return src;
  }
}

async function resolveImages(
  items: EvidenceImageItem[],
  overrides: Record<string, string | null>
): Promise<Array<EvidenceImageItem & { src: string }>> {
  const active = items
    .map((item) => {
      const hasOverride = Object.prototype.hasOwnProperty.call(overrides, item.fileName);
      const src = hasOverride ? overrides[item.fileName] : item.src;
      return src ? { ...item, src } : null;
    })
    .filter((item): item is EvidenceImageItem & { src: string } => item !== null);

  return Promise.all(
    active.map(async (item) => ({
      ...item,
      src: await toDataUrl(item.src),
    }))
  );
}

function renderFigures(items: Array<EvidenceImageItem & { src: string }>, single = false): string {
  if (!items.length) return '';
  return `<div class="gallery${single ? ' single' : ''}">
    ${items
      .map(
        (img) => `
      <figure>
        <img src="${img.src}" alt="${escapeHtml(img.alt)}" />
        <figcaption>
          <strong>${escapeHtml(img.title)}</strong>
          <span>${escapeHtml(img.caption)}</span>
        </figcaption>
      </figure>`
      )
      .join('')}
  </div>`;
}

export async function downloadCleanHtmlPortfolio(
  portraitSrc?: string | null,
  evidenceOverrides: Record<string, string | null> = {}
): Promise<void> {
  const [resolvedPortrait, bai1Imgs, bai2Imgs, bai3Imgs, bai4Imgs, bai5Imgs, bai6Imgs] =
    await Promise.all([
      portraitSrc ? toDataUrl(portraitSrc) : Promise.resolve(null),
      resolveImages(BAI1_DATA.evidenceImages, evidenceOverrides),
      resolveImages(BAI2_DATA.evidenceImages, {}),
      resolveImages(BAI3_DATA.evidenceImages, {}),
      resolveImages(BAI4_DATA.evidenceImages, evidenceOverrides),
      resolveImages(BAI5_DATA.evidenceImages, evidenceOverrides),
      resolveImages(BAI6_DATA.evidenceImages, evidenceOverrides),
    ]);

  const html = `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Digital Portfolio — ${escapeHtml(STUDENT_INFO.fullName)} (${escapeHtml(STUDENT_INFO.studentId)})</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { font-size: 16px; }
    body {
      font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #111111;
      background: #ffffff;
      line-height: 1.6;
      padding: 40px 24px 72px;
    }
    .container { max-width: 960px; margin: 0 auto; }
    .serif { font-family: 'Instrument Serif', Georgia, serif; font-weight: 400; }
    .cover {
      border-bottom: 2px solid #111111;
      padding-bottom: 28px;
      margin-bottom: 40px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 24px;
      flex-wrap: wrap;
    }
    .kicker { font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #555555; margin-bottom: 10px; }
    h1 { font-size: 46px; line-height: 1.05; margin-bottom: 14px; }
    h2 { font-size: 32px; line-height: 1.12; margin: 8px 0 12px; }
    h3 { font-size: 18px; font-weight: 600; margin: 22px 0 10px; }
    p { margin-bottom: 10px; color: #222222; }
    .meta { font-size: 14px; color: #444444; }
    section.chapter {
      padding-top: 32px;
      margin-top: 36px;
      border-top: 1px solid #d4d4d8;
    }
    ul, ol { margin: 8px 0 12px 22px; }
    li { margin-bottom: 6px; color: #222222; }
    pre {
      background: #f6f6f7;
      border: 1px solid #e4e4e7;
      padding: 16px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 13px;
      overflow-x: auto;
      margin: 12px 0;
      line-height: 1.55;
    }
    .callout {
      border: 1px solid #d4d4d8;
      background: #fafafa;
      padding: 14px 18px;
      margin: 14px 0;
    }
    .callout-label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #555555; margin-bottom: 4px; }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0 18px;
      font-size: 13.5px;
    }
    th, td {
      border: 1px solid #d4d4d8;
      padding: 9px 10px;
      text-align: left;
      vertical-align: top;
    }
    th { background: #f4f4f5; font-weight: 600; }
    .center { text-align: center; }
    .right { text-align: right; }
    .num { font-variant-numeric: tabular-nums; }
    .gallery {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px;
      margin-top: 14px;
    }
    .gallery.single { grid-template-columns: minmax(0, 1fr); }
    figure { break-inside: avoid; page-break-inside: avoid; }
    figure img {
      width: 100%;
      height: auto;
      object-fit: contain;
      display: block;
      border: 1px solid #d4d4d8;
      background: #ffffff;
    }
    figcaption { margin-top: 8px; font-size: 12.5px; line-height: 1.45; color: #444444; }
    figcaption strong { display: block; color: #111111; margin-bottom: 2px; }
    .toc {
      margin: 18px 0 0;
      padding: 14px 18px;
      border: 1px solid #e4e4e7;
      background: #fafafa;
      font-size: 13.5px;
    }
    .toc a { color: #111111; text-decoration: none; }
    .toc a:hover { text-decoration: underline; }
    footer {
      margin-top: 48px;
      padding-top: 18px;
      border-top: 1px solid #d4d4d8;
      font-size: 12.5px;
      color: #555555;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
    }
    @media (max-width: 680px) {
      .gallery { grid-template-columns: 1fr; }
      h1 { font-size: 36px; }
    }
    @media print {
      @page { size: A4; margin: 15mm 13mm; }
      body { padding: 0; }
      section.chapter { break-before: page; page-break-before: always; border-top: none; margin-top: 0; padding-top: 0; }
      .toc { display: none; }
      tr, figure, .callout { break-inside: avoid; page-break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="container">
    <header class="cover">
      <div style="flex:1;min-width:260px;">
        <div class="kicker">Digital Portfolio · ${escapeHtml(STUDENT_INFO.period)}</div>
        <h1 class="serif">${escapeHtml(STUDENT_INFO.fullName)}</h1>
        <p class="meta">
          Lớp ${escapeHtml(STUDENT_INFO.className)} · MSSV ${escapeHtml(STUDENT_INFO.studentId)} · ${escapeHtml(STUDENT_INFO.university)}<br />
          Học phần: ${escapeHtml(STUDENT_INFO.course)}
        </p>
        <nav class="toc">
          <strong>Mục lục:</strong>
          <a href="#home">Trang chủ</a> ·
          <a href="#bai-1">Bài 1</a> ·
          <a href="#bai-2">Bài 2</a> ·
          <a href="#bai-3">Bài 3</a> ·
          <a href="#bai-4">Bài 4</a> ·
          <a href="#bai-5">Bài 5</a> ·
          <a href="#bai-6">Bài 6</a> ·
          <a href="#tong-ket">3. Tổng kết</a>
        </nav>
      </div>
      ${
        resolvedPortrait
          ? `<img src="${resolvedPortrait}" alt="Ảnh thẻ chân dung ${escapeHtml(STUDENT_INFO.fullName)}, sinh viên lớp ${escapeHtml(STUDENT_INFO.className)}, MSSV ${escapeHtml(STUDENT_INFO.studentId)}, VNU-USSH" style="width:128px;height:164px;object-fit:cover;object-position:50% 15%;border:1px solid #d4d4d8;flex-shrink:0;" />`
          : ''
      }
    </header>

    <section id="home">
      <div class="kicker">Bước 1 · Trang chủ</div>
      <h2 class="serif">Giới thiệu trang chủ Portfolio</h2>
      <h3>1.1. Giới thiệu bản thân</h3>
      ${HOME_DATA.introParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
      <h3>1.2. Mục tiêu học tập</h3>
      <ol>
        ${HOME_DATA.learningGoals.map((g) => `<li>${escapeHtml(g)}</li>`).join('')}
      </ol>
      <h3>1.3. Mục tiêu của Digital Portfolio</h3>
      <p>${escapeHtml(HOME_DATA.portfolioPurpose)}</p>
    </section>

    <section id="bai-1" class="chapter">
      <div class="kicker">Bài 1 (${escapeHtml(BAI1_DATA.meta.section)}) · Ngày thực hiện: ${escapeHtml(BAI1_DATA.meta.date)}</div>
      <h2 class="serif">${escapeHtml(BAI1_DATA.meta.title)}</h2>
      <p><strong>Mục tiêu:</strong> ${escapeHtml(BAI1_DATA.meta.goal)}</p>
      <h3>1. Đánh giá tình trạng dữ liệu ban đầu</h3>
      <p>${escapeHtml(BAI1_DATA.initialStatus)}</p>
      <h3>2. Cấu trúc thư mục tối ưu và quy tắc đặt tên tệp</h3>
      <pre>${escapeHtml(BAI1_DATA.folderTree)}</pre>
      <p><strong>Quy tắc đặt tên tệp:</strong> <code>${escapeHtml(BAI1_DATA.namingPattern)}</code></p>
      <p><strong>Ví dụ:</strong> <code>${escapeHtml(BAI1_DATA.namingExample)}</code>. ${escapeHtml(BAI1_DATA.namingNote)}</p>
      <h3>3. Quy trình thực hiện và đánh giá</h3>
      <ul>
        ${BAI1_DATA.processSteps.map((s) => `<li><strong>${escapeHtml(s.step)}:</strong> ${escapeHtml(s.detail)}</li>`).join('')}
      </ul>
      <div class="callout">
        <div class="callout-label">Tiêu chí đánh giá</div>
        <p style="margin:0"><strong>${escapeHtml(BAI1_DATA.metricFormula)}</strong> — ${escapeHtml(BAI1_DATA.metricTarget)}</p>
      </div>
      <h3>4. Chiến lược và lịch sao lưu dữ liệu (2 phương pháp)</h3>
      <p>${escapeHtml(BAI1_DATA.backupStrategy)}</p>
      <table>
        <thead><tr><th style="width:28%">Thời điểm</th><th>Công việc sao lưu định kỳ</th></tr></thead>
        <tbody>
          ${BAI1_DATA.backupSchedule.map((r) => `<tr><td><strong>${escapeHtml(r.frequency)}</strong></td><td>${escapeHtml(r.task)}</td></tr>`).join('')}
        </tbody>
      </table>
      ${bai1Imgs.length ? `<h3>Hình ảnh minh chứng</h3>${renderFigures(bai1Imgs)}` : ''}
    </section>

    <section id="bai-2" class="chapter">
      <div class="kicker">Bài 2 (${escapeHtml(BAI2_DATA.meta.section)}) · Ngày thực hiện: ${escapeHtml(BAI2_DATA.meta.date)}</div>
      <h2 class="serif">${escapeHtml(BAI2_DATA.meta.title)}</h2>
      <p><strong>Chủ đề:</strong> ${escapeHtml(BAI2_DATA.meta.topic)}</p>
      <h3>1. Quy trình tìm kiếm và từ khóa/toán tử sử dụng</h3>
      <p>${escapeHtml(BAI2_DATA.searchProcess)}</p>
      <h3>2. Bảng đánh giá độ tin cậy của 12 nguồn tài liệu</h3>
      <p class="meta">${escapeHtml(BAI2_DATA.scaleNote)}</p>
      <table>
        <thead>
          <tr>
            <th class="center" style="width:48px">STT</th>
            <th>Tác giả, năm</th>
            <th>Loại nguồn</th>
            <th class="center">T</th>
            <th class="center">XB</th>
            <th class="center">PP</th>
            <th class="center">KT</th>
            <th class="center">CN</th>
            <th class="center">TB</th>
          </tr>
        </thead>
        <tbody>
          ${BAI2_DATA.sources
            .map(
              (r) => `<tr>
              <td class="center num">${r.stt}</td>
              <td><strong>${escapeHtml(r.authorYear)}</strong></td>
              <td>${escapeHtml(r.type)}</td>
              <td class="center num">${r.t}</td>
              <td class="center num">${r.xb}</td>
              <td class="center num">${r.pp}</td>
              <td class="center num">${r.kt}</td>
              <td class="center num">${r.cn}</td>
              <td class="center num"><strong>${r.tb.toFixed(1).replace('.', ',')}</strong></td>
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
      <div class="callout">
        <div class="callout-label">Nhận xét tổng hợp</div>
        <p style="margin:0">${escapeHtml(BAI2_DATA.summaryComment)}</p>
      </div>
      ${
        bai2Imgs.length
          ? `<h3>Hình ảnh minh chứng (Bảng 12 nguồn chuẩn Harvard)</h3>
      <figure style="margin-top:12px;">
        <div style="border:1px solid #d4d4d8;border-radius:8px;overflow:hidden;background:#ffffff;padding:8px;">
          ${bai2Imgs.map((img) => `<img src="${img.src}" alt="${escapeHtml(img.alt)}" style="width:100%;height:auto;display:block;border:none;" />`).join('')}
        </div>
        <figcaption>${escapeHtml(BAI2_DATA.evidenceCaption)}</figcaption>
      </figure>`
          : ''
      }
    </section>

    <section id="bai-3" class="chapter">
      <div class="kicker">Bài 3 (${escapeHtml(BAI3_DATA.meta.section)}) · Ngày thực hiện: ${escapeHtml(BAI3_DATA.meta.date)} · Công cụ: ${escapeHtml(BAI3_DATA.meta.tool)}</div>
      <h2 class="serif">${escapeHtml(BAI3_DATA.meta.title)}</h2>
      <p><strong>Chủ đề:</strong> ${escapeHtml(BAI3_DATA.meta.topic)}</p>
      <h3>1. So sánh 3 cấp độ Prompt qua 3 tác vụ học tập</h3>
      <table>
        <thead>
          <tr>
            <th style="width:18%">Tác vụ</th>
            <th style="width:23%">Prompt cơ bản</th>
            <th style="width:28%">Prompt cải tiến</th>
            <th style="width:31%">Prompt nâng cao</th>
          </tr>
        </thead>
        <tbody>
          ${BAI3_DATA.comparison
            .map(
              (r) => `<tr>
              <td><strong>${escapeHtml(r.task)}</strong></td>
              <td>${escapeHtml(r.basic)}</td>
              <td>${escapeHtml(r.improved)}</td>
              <td>${escapeHtml(r.advanced)}</td>
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
      <h3>2. Đánh giá định lượng (Thang điểm 1–5)</h3>
      <table>
        <thead>
          <tr>
            <th>Phiên bản Prompt</th>
            <th class="center">Chính xác</th>
            <th class="center">Đầy đủ</th>
            <th class="center">Rõ ràng</th>
            <th class="center">Cấu trúc</th>
            <th class="center">Phù hợp</th>
          </tr>
        </thead>
        <tbody>
          ${BAI3_DATA.quantitativeScores
            .map(
              (r) => `<tr>
              <td><strong>${escapeHtml(r.version)}</strong></td>
              <td class="center num">${r.accuracy}</td>
              <td class="center num">${r.completeness}</td>
              <td class="center num">${r.clarity}</td>
              <td class="center num">${r.structure}</td>
              <td class="center num">${r.relevance}</td>
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
      <div class="callout">
        <div class="callout-label">Công thức viết Prompt hiệu quả rút ra từ thực nghiệm</div>
        <p style="margin:0; font-family: ui-monospace, monospace;"><strong>PROMPT = ${escapeHtml(BAI3_DATA.formulaParts.join(' + '))}</strong></p>
      </div>
      ${
        bai3Imgs.length
          ? `<h3>Hình ảnh minh chứng (Bảng 3 cấp độ Prompt &amp; đánh giá định lượng)</h3>
      <figure style="margin-top:12px;">
        <div style="border:1px solid #d4d4d8;border-radius:8px;overflow:hidden;background:#ffffff;padding:12px;">
          ${bai3Imgs.map((img) => `<img src="${img.src}" alt="${escapeHtml(img.alt)}" style="width:100%;height:auto;display:block;border:none;" />`).join('')}
        </div>
        <figcaption>${escapeHtml(BAI3_DATA.evidenceCaption)}</figcaption>
      </figure>`
          : ''
      }
    </section>

    <section id="bai-4" class="chapter">
      <div class="kicker">Bài 4 (${escapeHtml(BAI4_DATA.meta.section)}) · Thời gian: ${escapeHtml(BAI4_DATA.meta.timeRange)}</div>
      <h2 class="serif">${escapeHtml(BAI4_DATA.meta.title)}</h2>
      <p><strong>Chủ đề dự án:</strong> ${escapeHtml(BAI4_DATA.meta.topic)}</p>
      <p>${escapeHtml(BAI4_DATA.intro)}</p>
      <table>
        <thead>
          <tr>
            <th style="width:17%">Công cụ</th>
            <th style="width:31%">Vai trò trong dự án</th>
            <th style="width:24%">Ưu điểm</th>
            <th style="width:28%">Hạn chế &amp; Cách khắc phục</th>
          </tr>
        </thead>
        <tbody>
          ${BAI4_DATA.tools
            .map(
              (r) => `<tr>
              <td><strong>${escapeHtml(r.tool)}</strong></td>
              <td>${escapeHtml(r.role)}</td>
              <td>${escapeHtml(r.pros)}</td>
              <td>${escapeHtml(r.consAndFix)}</td>
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
      ${bai4Imgs.length ? `<h3>Hình ảnh minh chứng</h3>${renderFigures(bai4Imgs)}` : ''}
    </section>

    <section id="bai-5" class="chapter">
      <div class="kicker">Bài 5 (${escapeHtml(BAI5_DATA.meta.section)}) · Đối tượng: ${escapeHtml(BAI5_DATA.meta.audience)}</div>
      <h2 class="serif">${escapeHtml(BAI5_DATA.meta.title)}</h2>
      <p><strong>Đề tài:</strong> ${escapeHtml(BAI5_DATA.meta.topic)}</p>
      <ul>
        ${BAI5_DATA.products.map((p) => `<li><strong>${escapeHtml(p.label)} – ${escapeHtml(p.title)}:</strong> ${escapeHtml(p.description)}</li>`).join('')}
      </ul>
      <h3>Bảng theo dõi tiến độ công việc (9 đầu mục)</h3>
      <table>
        <thead>
          <tr>
            <th class="center" style="width:48px">STT</th>
            <th>Công việc</th>
            <th>Công cụ</th>
            <th>Thời gian</th>
            <th>Trạng thái</th>
            <th class="right">Tiến độ</th>
          </tr>
        </thead>
        <tbody>
          ${BAI5_DATA.excelTasks
            .map(
              (r) => `<tr>
              <td class="center num">${r.stt}</td>
              <td><strong>${escapeHtml(r.task)}</strong></td>
              <td>${escapeHtml(r.tool)}</td>
              <td class="num">${escapeHtml(r.day)}</td>
              <td>${escapeHtml(r.status)}</td>
              <td class="right num">${escapeHtml(r.progress)}</td>
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
      ${bai5Imgs.length ? `<h3>Hình ảnh minh chứng</h3>${renderFigures(bai5Imgs)}` : ''}
    </section>

    <section id="bai-6" class="chapter">
      <div class="kicker">Bài 6 (${escapeHtml(BAI6_DATA.meta.section)})</div>
      <h2 class="serif">${escapeHtml(BAI6_DATA.meta.title)}</h2>
      <p><strong>Nhiệm vụ:</strong> ${escapeHtml(BAI6_DATA.meta.mission)}</p>
      <h3>1. Bối cảnh chính sách AI tại VNU-USSH</h3>
      <p>${escapeHtml(BAI6_DATA.policyContext)}</p>
      <h3>2. Bộ 7 nguyên tắc cá nhân khi sử dụng AI có trách nhiệm</h3>
      <ol>
        ${BAI6_DATA.principles.map((p) => `<li><strong>${escapeHtml(p.title)}:</strong> ${escapeHtml(p.detail)}</li>`).join('')}
      </ol>
      ${bai6Imgs.length ? `<h3>Hình ảnh minh chứng</h3>${renderFigures(bai6Imgs, true)}` : ''}
    </section>

    <section id="tong-ket" class="chapter">
      <div class="kicker">${escapeHtml(TONG_KET_DATA.meta.step)} · ${escapeHtml(STUDENT_INFO.fullName)} · ${escapeHtml(STUDENT_INFO.className)} · MSSV ${escapeHtml(STUDENT_INFO.studentId)}</div>
      <h2 class="serif">3. ${escapeHtml(TONG_KET_DATA.meta.title)}</h2>
      <p>${escapeHtml(TONG_KET_DATA.meta.lead)}</p>
      ${TONG_KET_DATA.reflections
        .map(
          (block) => `
      <h3>${escapeHtml(block.number)}. ${escapeHtml(block.title)}</h3>
      ${block.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}`
        )
        .join('')}
      <div class="callout">
        <div class="callout-label">Lời kết</div>
        <p style="margin:0;font-style:italic;">“${escapeHtml(TONG_KET_DATA.closingNote)}”</p>
      </div>
    </section>

    <footer>
      <span><strong>26032326</strong> · Digital Portfolio</span>
      <span>${escapeHtml(STUDENT_INFO.fullName)} · Lớp ${escapeHtml(STUDENT_INFO.className)} · MSSV ${escapeHtml(STUDENT_INFO.studentId)} · VNU-USSH · ${escapeHtml(STUDENT_INFO.period)}</span>
    </footer>
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'NguyenBaoLinh_DigitalPortfolio_QHX16_26032326.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
