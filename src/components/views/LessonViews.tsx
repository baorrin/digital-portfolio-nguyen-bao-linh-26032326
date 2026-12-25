import { useMemo, useState } from 'react';
import {
  BAI1_DATA,
  BAI2_DATA,
  BAI3_DATA,
  BAI4_DATA,
  BAI5_DATA,
  BAI6_DATA,
  EvidenceImageItem,
} from '../../data/portfolioData';
import { EvidenceSlot } from '../EvidenceSlot';
import { StaticEvidenceFigure } from '../StaticEvidenceFigure';

export interface EvidenceControlProps {
  overrides: Record<string, string | null>;
  onChangeImage: (fileName: string, dataUrl: string) => void;
  onRemoveImage: (fileName: string) => void;
  onRestoreImage: (fileName: string) => void;
}

function renderEvidenceSlot(item: EvidenceImageItem, props: EvidenceControlProps) {
  const hasOverride = Object.prototype.hasOwnProperty.call(props.overrides, item.fileName);
  const currentSrc = hasOverride ? props.overrides[item.fileName] : item.src;
  const isCustom = hasOverride && props.overrides[item.fileName] !== null;

  return (
    <EvidenceSlot
      key={item.fileName}
      item={item}
      currentSrc={currentSrc}
      isCustom={isCustom}
      onChangeImage={props.onChangeImage}
      onRemoveImage={props.onRemoveImage}
      onRestoreImage={props.onRestoreImage}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*                                    BÀI 1                                   */
/* -------------------------------------------------------------------------- */
export function Bai1View(props: EvidenceControlProps) {
  return (
    <div className="space-y-16 md:space-y-20">
      <header className="space-y-5 pb-10 border-b border-white/10">
        <p className="text-xs md:text-sm text-white/50">
          Bài 1 ({BAI1_DATA.meta.section}) · Ngày thực hiện: {BAI1_DATA.meta.date}
        </p>
        <h2 className="font-instrument text-4xl sm:text-5xl md:text-6xl text-white leading-[1.04] text-balance">
          {BAI1_DATA.meta.title}
        </h2>
        <p className="text-base md:text-lg text-white/75 leading-relaxed max-w-3xl">
          <span className="text-white/95 font-medium">Mục tiêu: </span>
          {BAI1_DATA.meta.goal}
        </p>
      </header>

      {/* 1. Đánh giá tình trạng dữ liệu ban đầu */}
      <section className="space-y-4">
        <h3 className="font-instrument text-3xl text-white">
          1. Đánh giá tình trạng dữ liệu ban đầu
        </h3>
        <p className="text-base text-white/75 leading-relaxed max-w-[70ch]">
          {BAI1_DATA.initialStatus}
        </p>
      </section>

      {/* 2. Cấu trúc thư mục tối ưu và quy tắc đặt tên tệp */}
      <section className="space-y-8 pt-10 border-t border-white/10">
        <h3 className="font-instrument text-3xl text-white">
          2. Cấu trúc thư mục tối ưu và quy tắc đặt tên tệp
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 border border-white/15 bg-white/[0.02] p-6 md:p-8 space-y-4">
            <p className="text-xs text-white/50 uppercase tracking-[0.12em]">
              Cấu trúc thư mục đề xuất (trên ổ D:)
            </p>
            <pre className="font-mono text-xs sm:text-sm text-white/90 leading-relaxed overflow-x-auto">
              {BAI1_DATA.folderTree}
            </pre>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="border-t border-white/15 pt-5 space-y-2">
              <p className="text-xs text-white/50 uppercase tracking-[0.12em]">
                Quy tắc đặt tên tệp
              </p>
              <p className="font-mono text-sm text-white break-all">
                {BAI1_DATA.namingPattern}
              </p>
            </div>
            <div className="border-t border-white/10 pt-5 space-y-2">
              <p className="text-xs text-white/50 uppercase tracking-[0.12em]">
                Ví dụ áp dụng
              </p>
              <p className="font-mono text-xs sm:text-sm text-white/85 break-all">
                {BAI1_DATA.namingExample}
              </p>
            </div>
            <p className="text-sm text-white/70 leading-relaxed pt-2">
              {BAI1_DATA.namingNote}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Quy trình thực hiện và đánh giá */}
      <section className="space-y-6 pt-10 border-t border-white/10">
        <h3 className="font-instrument text-3xl text-white">
          3. Quy trình thực hiện và đánh giá
        </h3>
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {BAI1_DATA.processSteps.map((item, idx) => (
            <li
              key={idx}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
            >
              <span className="md:col-span-4 text-sm font-medium text-white">
                {item.step}
              </span>
              <span className="md:col-span-8 text-sm md:text-base text-white/75 leading-relaxed">
                {item.detail}
              </span>
            </li>
          ))}
        </ul>

        <div className="border border-white/15 bg-white/[0.02] p-6 space-y-2">
          <p className="text-xs text-white/50 uppercase tracking-[0.12em]">
            Tiêu chí đánh giá
          </p>
          <p className="text-sm md:text-base text-white/90 font-medium">
            {BAI1_DATA.metricFormula}
          </p>
          <p className="text-sm text-white/65">{BAI1_DATA.metricTarget}</p>
        </div>
      </section>

      {/* 4. Chiến lược và lịch sao lưu dữ liệu */}
      <section className="space-y-6 pt-10 border-t border-white/10">
        <h3 className="font-instrument text-3xl text-white">
          4. Chiến lược và lịch sao lưu dữ liệu (2 phương pháp)
        </h3>
        <p className="text-base text-white/75 leading-relaxed max-w-[70ch]">
          {BAI1_DATA.backupStrategy}
        </p>

        <div className="overflow-x-auto border border-white/15">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/15 bg-white/[0.04]">
                <th className="py-3.5 px-5 text-xs font-medium uppercase tracking-[0.1em] text-white/70 w-1/3">
                  Thời điểm
                </th>
                <th className="py-3.5 px-5 text-xs font-medium uppercase tracking-[0.1em] text-white/70">
                  Công việc sao lưu định kỳ
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {BAI1_DATA.backupSchedule.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-5 text-sm font-medium text-white align-top">
                    {row.frequency}
                  </td>
                  <td className="py-4 px-5 text-sm text-white/75 leading-relaxed">
                    {row.task}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Minh chứng */}
      <section className="space-y-6 pt-10 border-t border-white/10">
        <h3 className="font-instrument text-3xl text-white">
          Hình ảnh minh chứng (2 ảnh ổ đĩa LUU (D:))
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {BAI1_DATA.evidenceImages.map((img) => renderEvidenceSlot(img, props))}
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    BÀI 2                                   */
/* -------------------------------------------------------------------------- */
export function Bai2View() {
  const [selectedType, setSelectedType] = useState<string>('Tất cả');
  const [sortBy, setSortBy] = useState<'stt' | 'tb-desc' | 'tb-asc'>('stt');

  const sourceTypes = useMemo(
    () => ['Tất cả', ...Array.from(new Set(BAI2_DATA.sources.map((s) => s.type)))],
    []
  );

  const filteredSources = useMemo(() => {
    const base =
      selectedType === 'Tất cả'
        ? BAI2_DATA.sources
        : BAI2_DATA.sources.filter((s) => s.type === selectedType);
    return [...base].sort((a, b) => {
      if (sortBy === 'tb-desc') return b.tb - a.tb || a.stt - b.stt;
      if (sortBy === 'tb-asc') return a.tb - b.tb || a.stt - b.stt;
      return a.stt - b.stt;
    });
  }, [selectedType, sortBy]);

  const formatScore = (num: number) => num.toFixed(1).replace('.', ',');

  return (
    <div className="space-y-16 md:space-y-20">
      <header className="space-y-5 pb-10 border-b border-white/10">
        <p className="text-xs md:text-sm text-white/50">
          Bài 2 ({BAI2_DATA.meta.section}) · Ngày thực hiện: {BAI2_DATA.meta.date}
        </p>
        <h2 className="font-instrument text-4xl sm:text-5xl md:text-6xl text-white leading-[1.04] text-balance">
          {BAI2_DATA.meta.title}
        </h2>
        <p className="text-base md:text-lg text-white/75 leading-relaxed max-w-3xl">
          <span className="text-white/95 font-medium">Chủ đề: </span>
          {BAI2_DATA.meta.topic}
        </p>
      </header>

      {/* 1. Quy trình tìm kiếm */}
      <section className="space-y-6">
        <h3 className="font-instrument text-3xl text-white">
          1. Quy trình tìm kiếm và từ khóa/toán tử sử dụng
        </h3>
        <p className="text-base text-white/75 leading-relaxed max-w-[72ch]">
          {BAI2_DATA.searchProcess}
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-xs sm:text-sm font-mono text-white/85">
          {BAI2_DATA.keywords.map((kw, i) => (
            <span key={kw} className="flex items-center gap-4">
              <span>{kw}</span>
              {i < BAI2_DATA.keywords.length - 1 && (
                <span aria-hidden="true" className="text-white/30">·</span>
              )}
            </span>
          ))}
        </div>
      </section>

      {/* 2. Bảng đánh giá độ tin cậy của 12 nguồn tài liệu */}
      <section className="space-y-6 pt-10 border-t border-white/10">
        <div className="space-y-2">
          <h3 className="font-instrument text-3xl text-white">
            2. Bảng đánh giá độ tin cậy của 12 nguồn tài liệu
          </h3>
          <p className="text-sm text-white/65 leading-relaxed">
            {BAI2_DATA.scaleNote}
          </p>
        </div>

        {/* Interactive filter & sort toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2">
          <div className="flex flex-wrap items-center gap-2">
            {sourceTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1.5 text-xs transition-colors duration-200 cursor-pointer border whitespace-nowrap ${
                  selectedType === type
                    ? 'bg-white text-black border-white font-medium'
                    : 'bg-transparent text-white/65 border-white/15 hover:border-white/40 hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-white/55 shrink-0">
            <span>Sắp xếp:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'stt' | 'tb-desc' | 'tb-asc')}
              aria-label="Sắp xếp bảng điểm Bài 2"
              className="bg-black text-white border border-white/20 px-3 py-1.5 text-xs focus:outline-none focus:border-white cursor-pointer"
            >
              <option value="stt">Thứ tự gốc (STT 1–12)</option>
              <option value="tb-desc">Điểm TB cao → thấp</option>
              <option value="tb-asc">Điểm TB thấp → cao</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto border border-white/15">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-white/15 bg-white/[0.04]">
                <th className="py-3.5 px-4 text-xs font-medium text-white/75 text-center w-14">STT</th>
                <th className="py-3.5 px-4 text-xs font-medium text-white/75">Tác giả, năm</th>
                <th className="py-3.5 px-4 text-xs font-medium text-white/75">Loại nguồn</th>
                <th className="py-3.5 px-3 text-xs font-medium text-white/75 text-center">T</th>
                <th className="py-3.5 px-3 text-xs font-medium text-white/75 text-center">XB</th>
                <th className="py-3.5 px-3 text-xs font-medium text-white/75 text-center">PP</th>
                <th className="py-3.5 px-3 text-xs font-medium text-white/75 text-center">KT</th>
                <th className="py-3.5 px-3 text-xs font-medium text-white/75 text-center">CN</th>
                <th className="py-3.5 px-4 text-xs font-medium text-white text-center">TB</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredSources.map((row) => (
                <tr key={row.stt} className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-3.5 px-4 text-sm text-white/60 text-center tabular-nums">
                    {row.stt}
                  </td>
                  <td className="py-3.5 px-4 text-sm font-medium text-white">
                    {row.authorYear}
                  </td>
                  <td className="py-3.5 px-4 text-sm text-white/75">{row.type}</td>
                  <td className="py-3.5 px-3 text-sm text-white/80 text-center tabular-nums">{row.t}</td>
                  <td className="py-3.5 px-3 text-sm text-white/80 text-center tabular-nums">{row.xb}</td>
                  <td className="py-3.5 px-3 text-sm text-white/80 text-center tabular-nums">{row.pp}</td>
                  <td className="py-3.5 px-3 text-sm text-white/80 text-center tabular-nums">{row.kt}</td>
                  <td className="py-3.5 px-3 text-sm text-white/80 text-center tabular-nums">{row.cn}</td>
                  <td
                    className={`py-3.5 px-4 text-sm text-center tabular-nums font-medium ${
                      row.tb >= 4.8 ? 'text-white' : 'text-white/90'
                    }`}
                  >
                    {formatScore(row.tb)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border border-white/15 bg-white/[0.02] p-6 space-y-2">
          <p className="text-xs text-white/50 uppercase tracking-[0.12em]">
            Nhận xét tổng hợp
          </p>
          <p className="text-sm md:text-base text-white/80 leading-relaxed max-w-[75ch]">
            {BAI2_DATA.summaryComment}
          </p>
        </div>
      </section>

      {/* Minh chứng danh mục 12 nguồn chuẩn Harvard (cố định) */}
      <section className="space-y-6 pt-10 border-t border-white/10">
        <h3 className="font-instrument text-3xl text-white">
          Hình ảnh minh chứng (Bảng 12 nguồn chuẩn Harvard)
        </h3>
        <StaticEvidenceFigure
          images={BAI2_DATA.evidenceImages.map((img) => ({
            src: img.src ?? '',
            alt: img.alt,
          }))}
          caption={BAI2_DATA.evidenceCaption}
          lightCard
          stackedSeamless
          maxWidthClass="max-w-4xl"
        />
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    BÀI 3                                   */
/* -------------------------------------------------------------------------- */
export function Bai3View() {
  return (
    <div className="space-y-16 md:space-y-20">
      <header className="space-y-5 pb-10 border-b border-white/10">
        <p className="text-xs md:text-sm text-white/50">
          Bài 3 ({BAI3_DATA.meta.section}) · Ngày thực hiện: {BAI3_DATA.meta.date} · Công cụ: {BAI3_DATA.meta.tool}
        </p>
        <h2 className="font-instrument text-4xl sm:text-5xl md:text-6xl text-white leading-[1.04] text-balance">
          {BAI3_DATA.meta.title}
        </h2>
        <p className="text-base md:text-lg text-white/75 leading-relaxed max-w-3xl">
          <span className="text-white/95 font-medium">Chủ đề: </span>
          {BAI3_DATA.meta.topic}
        </p>
      </header>

      {/* 1. So sánh 3 cấp độ Prompt */}
      <section className="space-y-6">
        <h3 className="font-instrument text-3xl text-white">
          1. So sánh 3 cấp độ Prompt qua 3 tác vụ học tập
        </h3>

        <div className="overflow-x-auto border border-white/15">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-white/15 bg-white/[0.04]">
                <th className="py-3.5 px-5 text-xs font-medium text-white/80 w-[18%]">Tác vụ</th>
                <th className="py-3.5 px-5 text-xs font-medium text-white/80 w-[23%]">Prompt cơ bản</th>
                <th className="py-3.5 px-5 text-xs font-medium text-white/80 w-[28%]">Prompt cải tiến</th>
                <th className="py-3.5 px-5 text-xs font-medium text-white w-[31%]">Prompt nâng cao</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {BAI3_DATA.comparison.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-5 px-5 text-sm font-medium text-white align-top">
                    {row.task}
                  </td>
                  <td className="py-5 px-5 text-sm text-white/65 leading-relaxed align-top">
                    {row.basic}
                  </td>
                  <td className="py-5 px-5 text-sm text-white/80 leading-relaxed align-top">
                    {row.improved}
                  </td>
                  <td className="py-5 px-5 text-sm text-white/95 leading-relaxed align-top">
                    {row.advanced}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. Đánh giá định lượng */}
      <section className="space-y-6 pt-10 border-t border-white/10">
        <h3 className="font-instrument text-3xl text-white">
          2. Đánh giá định lượng (Thang điểm 1–5)
        </h3>

        <div className="overflow-x-auto border border-white/15">
          <table className="w-full text-left border-collapse min-w-[540px]">
            <thead>
              <tr className="border-b border-white/15 bg-white/[0.04]">
                <th className="py-3.5 px-5 text-xs font-medium text-white/80">Phiên bản Prompt</th>
                <th className="py-3.5 px-4 text-xs font-medium text-white/80 text-center">Chính xác</th>
                <th className="py-3.5 px-4 text-xs font-medium text-white/80 text-center">Đầy đủ</th>
                <th className="py-3.5 px-4 text-xs font-medium text-white/80 text-center">Rõ ràng</th>
                <th className="py-3.5 px-4 text-xs font-medium text-white/80 text-center">Cấu trúc</th>
                <th className="py-3.5 px-4 text-xs font-medium text-white/80 text-center">Phù hợp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {BAI3_DATA.quantitativeScores.map((row) => (
                <tr key={row.version} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-5 text-sm font-medium text-white">
                    {row.version}
                  </td>
                  <td className="py-4 px-4 text-sm text-white/85 text-center tabular-nums">
                    {row.accuracy}
                  </td>
                  <td className="py-4 px-4 text-sm text-white/85 text-center tabular-nums">
                    {row.completeness}
                  </td>
                  <td className="py-4 px-4 text-sm text-white/85 text-center tabular-nums">
                    {row.clarity}
                  </td>
                  <td className="py-4 px-4 text-sm text-white/85 text-center tabular-nums">
                    {row.structure}
                  </td>
                  <td className="py-4 px-4 text-sm text-white/85 text-center tabular-nums">
                    {row.relevance}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Formula */}
        <div className="border border-white/20 bg-white/[0.03] p-6 md:p-8 space-y-3">
          <p className="text-xs text-white/50 uppercase tracking-[0.14em]">
            Công thức viết Prompt hiệu quả rút ra từ thực nghiệm
          </p>
          <p className="font-mono text-sm sm:text-base md:text-lg text-white leading-relaxed">
            PROMPT = {BAI3_DATA.formulaParts.join(' + ')}
          </p>
        </div>
      </section>

      {/* Minh chứng Bảng 3 cấp độ Prompt & đánh giá định lượng (cố định) */}
      <section className="space-y-6 pt-10 border-t border-white/10">
        <h3 className="font-instrument text-3xl text-white">
          Hình ảnh minh chứng (Bảng 3 cấp độ Prompt &amp; đánh giá định lượng)
        </h3>
        <StaticEvidenceFigure
          images={BAI3_DATA.evidenceImages.map((img) => ({
            src: img.src ?? '',
            alt: img.alt,
          }))}
          caption={BAI3_DATA.evidenceCaption}
          lightCard
          maxWidthClass="max-w-4xl"
        />
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    BÀI 4                                   */
/* -------------------------------------------------------------------------- */
export function Bai4View(props: EvidenceControlProps) {
  return (
    <div className="space-y-16 md:space-y-20">
      <header className="space-y-5 pb-10 border-b border-white/10">
        <p className="text-xs md:text-sm text-white/50">
          Bài 4 ({BAI4_DATA.meta.section}) · Thời gian: {BAI4_DATA.meta.timeRange}
        </p>
        <h2 className="font-instrument text-4xl sm:text-5xl md:text-6xl text-white leading-[1.04] text-balance">
          {BAI4_DATA.meta.title}
        </h2>
        <p className="text-base md:text-lg text-white/75 leading-relaxed max-w-3xl">
          <span className="text-white/95 font-medium">Chủ đề dự án: </span>
          {BAI4_DATA.meta.topic}
        </p>
      </header>

      <section className="space-y-6">
        <p className="text-base text-white/80 leading-relaxed max-w-[72ch]">
          {BAI4_DATA.intro}
        </p>

        <div className="overflow-x-auto border border-white/15">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-white/15 bg-white/[0.04]">
                <th className="py-3.5 px-5 text-xs font-medium text-white/80 w-[18%]">Công cụ</th>
                <th className="py-3.5 px-5 text-xs font-medium text-white/80 w-[30%]">Vai trò trong dự án</th>
                <th className="py-3.5 px-5 text-xs font-medium text-white/80 w-[24%]">Ưu điểm</th>
                <th className="py-3.5 px-5 text-xs font-medium text-white/80 w-[28%]">Hạn chế &amp; Cách khắc phục</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {BAI4_DATA.tools.map((row) => (
                <tr key={row.tool} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-5 px-5 text-sm font-medium text-white align-top">
                    {row.tool}
                  </td>
                  <td className="py-5 px-5 text-sm text-white/80 leading-relaxed align-top">
                    {row.role}
                  </td>
                  <td className="py-5 px-5 text-sm text-white/75 leading-relaxed align-top">
                    {row.pros}
                  </td>
                  <td className="py-5 px-5 text-sm text-white/75 leading-relaxed align-top">
                    {row.consAndFix}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Minh chứng */}
      <section className="space-y-6 pt-10 border-t border-white/10">
        <h3 className="font-instrument text-3xl text-white">
          Hình ảnh minh chứng (4 ảnh Excel, Google Docs, Google Drive, Zalo)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {BAI4_DATA.evidenceImages.map((img) => renderEvidenceSlot(img, props))}
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    BÀI 5                                   */
/* -------------------------------------------------------------------------- */
export function Bai5View(props: EvidenceControlProps) {
  return (
    <div className="space-y-16 md:space-y-20">
      <header className="space-y-5 pb-10 border-b border-white/10">
        <p className="text-xs md:text-sm text-white/50">
          Bài 5 ({BAI5_DATA.meta.section}) · Đối tượng: {BAI5_DATA.meta.audience}
        </p>
        <h2 className="font-instrument text-4xl sm:text-5xl md:text-6xl text-white leading-[1.04] text-balance">
          {BAI5_DATA.meta.title}
        </h2>
        <p className="text-base md:text-lg text-white/75 leading-relaxed max-w-3xl">
          <span className="text-white/95 font-medium">Đề tài: </span>
          {BAI5_DATA.meta.topic}
        </p>
      </header>

      {/* Sản phẩm & quản lý dự án */}
      <section className="divide-y divide-white/10 border-y border-white/10">
        {BAI5_DATA.products.map((product) => (
          <div
            key={product.index}
            className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
          >
            <div className="md:col-span-4 space-y-1">
              <p className="text-xs text-white/45 font-mono tabular-nums">
                {product.index} · {product.label}
              </p>
              <h3 className="font-instrument text-2xl sm:text-3xl text-white">
                {product.title}
              </h3>
            </div>
            <p className="md:col-span-8 text-base text-white/80 leading-relaxed max-w-[68ch]">
              {product.description}
            </p>
          </div>
        ))}
      </section>

      {/* Bảng theo dõi tiến độ 9 đầu mục (Excel) */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h3 className="font-instrument text-3xl text-white">
            Bảng theo dõi tiến độ công việc (9 đầu mục)
          </h3>
          <p className="text-sm text-white/55">
            Tổng hợp trực tiếp từ minh chứng bảng Excel trong báo cáo Bài 5.
          </p>
        </div>

        <div className="overflow-x-auto border border-white/15">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-white/15 bg-white/[0.04]">
                <th className="py-3.5 px-4 text-xs font-medium text-white/75 text-center w-14">STT</th>
                <th className="py-3.5 px-4 text-xs font-medium text-white/75">Công việc</th>
                <th className="py-3.5 px-4 text-xs font-medium text-white/75">Công cụ</th>
                <th className="py-3.5 px-4 text-xs font-medium text-white/75">Thời gian</th>
                <th className="py-3.5 px-4 text-xs font-medium text-white/75">Trạng thái</th>
                <th className="py-3.5 px-4 text-xs font-medium text-white/75 text-right">Tiến độ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {BAI5_DATA.excelTasks.map((row) => (
                <tr key={row.stt} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-4 text-sm text-white/55 text-center tabular-nums">
                    {row.stt}
                  </td>
                  <td className="py-3.5 px-4 text-sm font-medium text-white">{row.task}</td>
                  <td className="py-3.5 px-4 text-sm text-white/75">{row.tool}</td>
                  <td className="py-3.5 px-4 text-sm text-white/75 tabular-nums">{row.day}</td>
                  <td className="py-3.5 px-4 text-sm text-white/80">{row.status}</td>
                  <td className="py-3.5 px-4 text-sm text-white/90 text-right tabular-nums">
                    {row.progress}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Minh chứng */}
      <section className="space-y-6 pt-10 border-t border-white/10">
        <h3 className="font-instrument text-3xl text-white">
          Hình ảnh minh chứng (4 ảnh ChatGPT Blog, poster Google Flow, bài đăng Facebook, bảng tiến độ Excel)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {BAI5_DATA.evidenceImages.map((img) => renderEvidenceSlot(img, props))}
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    BÀI 6                                   */
/* -------------------------------------------------------------------------- */
export function Bai6View(props: EvidenceControlProps) {
  return (
    <div className="space-y-16 md:space-y-20">
      <header className="space-y-5 pb-10 border-b border-white/10">
        <p className="text-xs md:text-sm text-white/50">
          Bài 6 ({BAI6_DATA.meta.section}) · Liêm chính học thuật &amp; Đạo đức AI
        </p>
        <h2 className="font-instrument text-4xl sm:text-5xl md:text-6xl text-white leading-[1.04] text-balance">
          {BAI6_DATA.meta.title}
        </h2>
        <p className="text-base md:text-lg text-white/75 leading-relaxed max-w-3xl">
          <span className="text-white/95 font-medium">Nhiệm vụ: </span>
          {BAI6_DATA.meta.mission}
        </p>
      </header>

      {/* 1. Bối cảnh chính sách AI tại VNU-USSH */}
      <section className="space-y-8">
        <h3 className="font-instrument text-3xl text-white">
          1. Bối cảnh chính sách AI tại VNU-USSH
        </h3>
        <p className="text-base text-white/80 leading-relaxed max-w-[74ch]">
          {BAI6_DATA.policyContext}
        </p>

        <div className="border-t border-white/10 pt-6">
          <p className="text-xs text-white/45 uppercase tracking-[0.12em] mb-4">
            6 nội dung Khung năng lực AI (VNU-USSH &amp; Meta · 01/10/2025)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
            {BAI6_DATA.competencyPillars.map((pillar, idx) => (
              <div
                key={pillar}
                className="flex items-baseline gap-3 py-3 border-b border-white/10 text-sm text-white/85"
              >
                <span className="font-mono text-xs text-white/40 tabular-nums">
                  0{idx + 1}
                </span>
                <span>{pillar}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Bộ 7 nguyên tắc cá nhân */}
      <section className="space-y-6 pt-10 border-t border-white/10">
        <h3 className="font-instrument text-3xl text-white">
          2. Bộ 7 nguyên tắc cá nhân khi sử dụng AI có trách nhiệm
        </h3>

        <ol className="divide-y divide-white/10 border-y border-white/10">
          {BAI6_DATA.principles.map((item) => (
            <li
              key={item.number}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
            >
              <div className="md:col-span-5 flex items-baseline gap-4">
                <span className="font-mono text-xs text-white/40 tabular-nums shrink-0">
                  {item.number}
                </span>
                <span className="text-base font-medium text-white">
                  {item.title}
                </span>
              </div>
              <p className="md:col-span-7 text-sm md:text-base text-white/75 leading-relaxed pl-8 md:pl-0">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Minh chứng */}
      <section className="space-y-6 pt-10 border-t border-white/10">
        <h3 className="font-instrument text-3xl text-white">
          Hình ảnh minh chứng (Infographic nguyên tắc sử dụng AI có trách nhiệm)
        </h3>
        <div className="max-w-3xl">
          {BAI6_DATA.evidenceImages.map((img) => renderEvidenceSlot(img, props))}
        </div>
      </section>
    </div>
  );
}
