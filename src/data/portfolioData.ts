export type PortfolioSectionId =
  | 'home'
  | 'bai-1'
  | 'bai-2'
  | 'bai-3'
  | 'bai-4'
  | 'bai-5'
  | 'bai-6'
  | 'tong-ket';

export interface NavSection {
  id: PortfolioSectionId;
  label: string;
  shortLabel: string;
  subtitle: string;
}

export interface EvidenceImageItem {
  fileName: string;
  src: string | null;
  title: string;
  caption: string;
  alt: string;
  aspect?: '16:10' | '4:3' | '3:4' | 'auto';
}

export const PORTFOLIO_SECTIONS: NavSection[] = [
  {
    id: 'home',
    label: 'Trang chủ',
    shortLabel: 'Trang chủ',
    subtitle: '1.1 Giới thiệu · 1.2 Mục tiêu học tập · 1.3 Mục tiêu Portfolio',
  },
  {
    id: 'bai-1',
    label: 'Bài 1',
    shortLabel: 'Bài 1',
    subtitle: 'Mục 1.4 · Tổ chức và quản lý dữ liệu cá nhân',
  },
  {
    id: 'bai-2',
    label: 'Bài 2',
    shortLabel: 'Bài 2',
    subtitle: 'Mục 2.4 · Tìm kiếm và đánh giá thông tin học thuật',
  },
  {
    id: 'bai-3',
    label: 'Bài 3',
    shortLabel: 'Bài 3',
    subtitle: 'Mục 3.4 · Viết Prompt hiệu quả cho các tác vụ học tập',
  },
  {
    id: 'bai-4',
    label: 'Bài 4',
    shortLabel: 'Bài 4',
    subtitle: 'Mục 4.4 · Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
  },
  {
    id: 'bai-5',
    label: 'Bài 5',
    shortLabel: 'Bài 5',
    subtitle: 'Mục 5.4 · Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
  },
  {
    id: 'bai-6',
    label: 'Bài 6',
    shortLabel: 'Bài 6',
    subtitle: 'Mục 6.4 · Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
  },
  {
    id: 'tong-ket',
    label: '3. Tổng kết',
    shortLabel: '3. Tổng kết',
    subtitle: 'Bước 3 · Nhìn lại hành trình học tập tháng 10–12/2026',
  },
];

export const STUDENT_INFO = {
  fullName: 'Nguyễn Bảo Linh',
  className: 'QHX 16',
  studentId: '26032326',
  university: 'Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội (VNU-USSH)',
  course: 'Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo',
  period: 'Tháng 10 – tháng 12/2026',
  portraitSrc: '/assets/aistudio/_nh_th__a5175f38.jpg',
};

export const HOME_DATA = {
  introParagraphs: [
    'Xin chào! Tôi là Nguyễn Bảo Linh, sinh viên lớp QHX 16 (mã sinh viên: 26032326), hiện đang theo học tại Trường Đại học Khoa học Xã hội và Nhân văn – Đại học Quốc gia Hà Nội (VNU-USSH).',
    'Trong học kỳ này, tôi đã hoàn thành học phần Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo. Digital Portfolio này là nơi lưu trữ, hệ thống hóa và trình bày toàn bộ kết quả học tập, sản phẩm thực hành cũng như quá trình rèn luyện các kỹ năng số cốt lõi của tôi từ tháng 10 đến tháng 12/2026.',
  ],
  learningGoals: [
    'Làm chủ các thao tác quản lý tệp tin, thư mục và tổ chức dữ liệu khoa học trên máy tính cũng như nền tảng đám mây.',
    'Phát triển kỹ năng tìm kiếm, chọn lọc và đánh giá độ tin cậy của thông tin học thuật từ các nguồn uy tín.',
    'Thành thạo kỹ thuật viết câu lệnh (Prompt Engineering) để khai thác hiệu quả các mô hình ngôn ngữ lớn (LLMs) như ChatGPT.',
    'Vận dụng linh hoạt các công cụ hợp tác trực tuyến trong làm việc nhóm và quản lý dự án.',
    'Sáng tạo nội dung đa phương tiện có sự hỗ trợ của AI tạo sinh và tuân thủ các nguyên tắc đạo đức, liêm chính học thuật.',
  ],
  portfolioPurpose:
    'Portfolio này được xây dựng nhằm hệ thống hóa 6 bài tập thành phần trọng tâm của học phần, làm nổi bật cả sản phẩm cuối cùng lẫn quy trình thực hiện từng kỹ năng. Đây đồng thời là hồ sơ năng lực số cá nhân phục vụ cho việc học tập, nghiên cứu khoa học và phát triển nghề nghiệp trong tương lai.',
};

export interface BackupRow {
  frequency: string;
  task: string;
}

export const BAI1_DATA = {
  meta: {
    section: 'Mục 1.4',
    title: 'Tổ chức và quản lý dữ liệu cá nhân',
    date: '25/10/2026',
    goal: 'Đánh giá, phân loại, tổ chức dữ liệu cá nhân trên máy tính; xây dựng quy tắc đặt tên tệp thống nhất và đề xuất chiến lược sao lưu nhằm hạn chế nguy cơ mất dữ liệu.',
  },
  initialStatus:
    'Trên ổ đĩa LUU (D:) ban đầu có 7 mục dữ liệu (gồm 6 thư mục giáo trình học tập và 1 tệp Word “Báo cáo thực hành bài 2”). Dù đã tách khỏi ổ hệ thống và phân loại sơ bộ theo môn học, các thư mục vẫn nằm rải rác ở thư mục gốc, chưa có cấu trúc phân nhóm tổng thể, tên tệp chưa chuẩn hóa theo thời gian/loại tài liệu và chưa có kế hoạch sao lưu định kỳ.',
  folderTree: `DU_LIEU_CA_NHAN/
├── 01_HOC_TAP           (Các thư mục theo từng môn học)
├── 02_TAI_LIEU_CA_NHAN  (Giấy tờ, hồ sơ cá nhân)
├── 03_HINH_ANH          (Hình ảnh học tập, cá nhân)
├── 04_VIDEO             (Bài giảng, video cá nhân)
├── 05_CONG_VIEC         (Bài tập, báo cáo)
├── 06_TAM_THOI          (Tệp đang chờ xử lý)
└── 07_SAO_LUU           (Các bản sao lưu cần quản lý)`,
  namingPattern: 'YYYY-MM-DD_MonHoc_LoaiTaiLieu_NoiDung_v01.ext',
  namingExample: '2026-10-25_CongNgheSo_BaoCao_QuanLyDuLieu_v01.docx',
  namingNote:
    'Quy tắc giúp dễ đọc, dễ tìm kiếm, tự động sắp xếp theo thời gian và không chứa mật khẩu/thông tin nhạy cảm.',
  processSteps: [
    {
      step: 'Bước 1 – Kiểm tra dữ liệu',
      detail: 'Kiểm tra loại tệp, dung lượng và tệp trùng lặp (không xóa tùy tiện các tệp chưa rõ nội dung).',
    },
    {
      step: 'Bước 2 – Tạo cấu trúc mới',
      detail: 'Tạo thư mục DU_LIEU_CA_NHAN cùng 7 thư mục con trên ổ D:.',
    },
    {
      step: 'Bước 3 – Di chuyển & phân loại',
      detail: 'Chuyển giáo trình, bài tập, hình ảnh, video và tài liệu cá nhân về đúng thư mục theo mục đích sử dụng.',
    },
    {
      step: 'Bước 4 – Chuẩn hóa tên tệp',
      detail: 'Đổi tên các tệp quan trọng theo quy tắc thống nhất, giữ nguyên phần mở rộng.',
    },
    {
      step: 'Bước 5 & 6 – Kiểm tra & minh chứng',
      detail: 'Mở thử tài liệu, đối chiếu số lượng tệp trước và sau khi di chuyển, đồng thời chụp ảnh minh chứng.',
    },
  ],
  metricFormula: 'Tỷ lệ tổ chức dữ liệu = (Số tệp đã tổ chức / Tổng số tệp cần tổ chức) × 100%',
  metricTarget: 'Mục tiêu đạt tối thiểu 80%.',
  backupStrategy:
    'Kết hợp sao lưu vật lý (ổ cứng ngoài/USB) giúp truy cập không cần Internet và sao lưu đám mây (Google Drive/OneDrive – thư mục DU_LIEU_CA_NHAN_BACKUP) có bảo mật mật khẩu mạnh và xác thực 2 yếu tố để dễ khôi phục từ nhiều thiết bị.',
  backupSchedule: [
    { frequency: 'Hằng ngày', task: 'Lưu và kiểm tra các tệp đang làm việc.' },
    { frequency: 'Hằng tuần', task: 'Sao lưu dữ liệu quan trọng lên đám mây.' },
    { frequency: 'Hằng tuần', task: 'Sao chép dữ liệu mới hoặc đã thay đổi sang thiết bị ngoài.' },
    { frequency: 'Hằng tháng', task: 'Kiểm tra khả năng khôi phục và loại bỏ bản sao không cần thiết.' },
  ] as BackupRow[],
  evidenceImages: [
    {
      fileName: 'bai1_hinh1_hien_trang_o_D.jpg',
      src: '/assets/evidence/bai1_hinh1_hien_trang_o_D.jpg',
      title: 'Hình 1. Hiện trạng ổ đĩa LUU (D:) trước khi sắp xếp',
      caption: 'Ảnh chụp màn hình 7 mục dữ liệu ban đầu gồm 6 thư mục giáo trình học tập và 1 tệp Word “Báo cáo thực hành bài 2”.',
      alt: 'Ảnh chụp màn hình ổ đĩa LUU (D:) ban đầu với 7 mục dữ liệu chưa được phân loại',
      aspect: '16:10',
    },
    {
      fileName: 'bai1_hinh2_sau_chuan_hoa.png',
      src: '/assets/evidence/bai1_hinh2_sau_chuan_hoa.png',
      title: 'Hình 2. Ổ đĩa LUU (D:) sau khi phân loại và chuẩn hóa tên tệp',
      caption: 'Ảnh chụp màn hình các mục đã đổi tên theo quy tắc YYYY-MM-DD_MonHoc_LoaiTaiLieu_NoiDung_v01.ext.',
      alt: 'Ảnh chụp màn hình ổ đĩa LUU (D:) sau khi chuẩn hóa tên tệp theo quy tắc YYYY-MM-DD_MonHoc_LoaiTaiLieu_NoiDung_v01',
      aspect: '16:10',
    },
  ] as EvidenceImageItem[],
};

export interface AcademicSourceRow {
  stt: number;
  authorYear: string;
  type: string;
  t: number;
  xb: number;
  pp: number;
  kt: number;
  cn: number;
  tb: number;
}

export const BAI2_DATA = {
  meta: {
    section: 'Mục 2.4',
    title: 'Tìm kiếm và đánh giá thông tin học thuật',
    date: '24/10/2026',
    topic: 'Ảnh hưởng của áp lực học tập đến sức khỏe tâm thần của sinh viên đại học.',
  },
  searchProcess:
    'Tài liệu được thu thập từ Google Scholar, PubMed, các tạp chí khoa học, sách chuyên khảo và website tổ chức quốc tế (WHO). Các cụm từ khóa cốt lõi gồm: "academic stress", "university students", "mental health", "anxiety", "depression". Kết quả thu thập được 12 tài liệu chuẩn Harvard Style (gồm bài báo khoa học, bài tổng quan, tổng quan hệ thống, sách chuyên khảo và báo cáo quốc tế).',
  keywords: ['"academic stress"', '"university students"', '"mental health"', '"anxiety"', '"depression"'],
  scaleNote:
    'Thang điểm 1–5 gồm: Tác giả (T), Nhà xuất bản (XB), Phương pháp (PP), Khả năng kiểm chứng (KT), Tính cập nhật (CN) và Điểm trung bình (TB).',
  sources: [
    { stt: 1, authorYear: 'Beiter et al. (2015)', type: 'Bài báo', t: 4, xb: 5, pp: 4, kt: 5, cn: 4, tb: 4.4 },
    { stt: 2, authorYear: 'Eisenberg et al. (2007)', type: 'Bài báo', t: 5, xb: 5, pp: 5, kt: 5, cn: 3, tb: 4.6 },
    { stt: 3, authorYear: 'Bayram & Bilgel (2008)', type: 'Bài báo', t: 4, xb: 5, pp: 5, kt: 5, cn: 3, tb: 4.4 },
    { stt: 4, authorYear: 'Misra & McKean (2000)', type: 'Bài báo', t: 4, xb: 3, pp: 4, kt: 4, cn: 2, tb: 3.4 },
    { stt: 5, authorYear: 'Pascoe et al. (2020)', type: 'Bài tổng quan', t: 5, xb: 5, pp: 4, kt: 5, cn: 5, tb: 4.8 },
    { stt: 6, authorYear: 'Robotham & Julian (2006)', type: 'Bài tổng quan', t: 4, xb: 5, pp: 4, kt: 5, cn: 2, tb: 4.0 },
    { stt: 7, authorYear: 'Stallman (2010)', type: 'Bài báo', t: 5, xb: 5, pp: 5, kt: 5, cn: 3, tb: 4.6 },
    { stt: 8, authorYear: 'Cohen et al. (1983)', type: 'Bài báo', t: 5, xb: 5, pp: 5, kt: 5, cn: 2, tb: 4.4 },
    { stt: 9, authorYear: 'Dyrbye et al. (2006)', type: 'Tổng quan hệ thống', t: 5, xb: 5, pp: 5, kt: 5, cn: 3, tb: 4.6 },
    { stt: 10, authorYear: 'Bewick et al. (2010)', type: 'Bài báo', t: 4, xb: 5, pp: 4, kt: 5, cn: 3, tb: 4.2 },
    { stt: 11, authorYear: 'Lazarus & Folkman (1984)', type: 'Sách chuyên khảo', t: 5, xb: 5, pp: 4, kt: 5, cn: 2, tb: 4.2 },
    { stt: 12, authorYear: 'WHO (2022)', type: 'Báo cáo quốc tế', t: 5, xb: 5, pp: 4, kt: 5, cn: 5, tb: 4.8 },
  ] as AcademicSourceRow[],
  summaryComment:
    'Các nguồn có độ tin cậy và khả năng kiểm chứng cao (đặc biệt Pascoe et al., 2020 và WHO, 2022 đạt 4,8/5). Các tài liệu kinh điển (Lazarus & Folkman, 1984; Cohen et al., 1983) tuy điểm cập nhật thấp nhưng vẫn có giá trị nền tảng về lý thuyết và thang đo. Khi vận dụng vào bối cảnh Việt Nam cần lưu ý sự khác biệt về quốc gia và cỡ mẫu.',
  evidenceCaption:
    'Minh chứng danh mục 12 nguồn chuẩn Harvard (Phần 1 & Phần 2 — trích từ Báo cáo thực hành bài 2.docx)',
  evidenceImages: [
    {
      fileName: 'bai2_bang_12_nguon_harvard_1.jpg',
      src: '/images/bai2_bang_12_nguon_harvard_1.jpg',
      title: 'Danh mục 12 nguồn chuẩn Harvard — Phần 1',
      caption: 'Minh chứng danh mục 12 nguồn chuẩn Harvard (Phần 1 — trích từ Báo cáo thực hành bài 2.docx).',
      alt: 'Minh chứng danh mục tham khảo Harvard Style — Phần 1 (Bayram & Bilgel 2008 đến Eisenberg et al. 2007)',
      aspect: 'auto',
    },
    {
      fileName: 'bai2_bang_12_nguon_harvard_2.jpg',
      src: '/images/bai2_bang_12_nguon_harvard_2.jpg',
      title: 'Danh mục 12 nguồn chuẩn Harvard — Phần 2',
      caption: 'Minh chứng danh mục 12 nguồn chuẩn Harvard (Phần 2 — trích từ Báo cáo thực hành bài 2.docx).',
      alt: 'Minh chứng danh mục tham khảo Harvard Style — Phần 2 (Eisenberg et al. 2007 đến WHO 2022)',
      aspect: 'auto',
    },
  ] as EvidenceImageItem[],
};

export interface PromptComparisonRow {
  task: string;
  basic: string;
  improved: string;
  advanced: string;
}

export interface PromptScoreRow {
  version: string;
  accuracy: number;
  completeness: number;
  clarity: number;
  structure: number;
  relevance: number;
}

export const BAI3_DATA = {
  meta: {
    section: 'Mục 3.4',
    title: 'Viết Prompt hiệu quả cho các tác vụ học tập',
    date: '31/10/2026',
    tool: 'ChatGPT',
    topic: 'Biến đổi khí hậu và hiệu ứng nhà kính.',
  },
  comparison: [
    {
      task: '1. Tóm tắt tài liệu học thuật',
      basic: 'Nội dung khái quát, ngắn gọn nhưng có thể thiếu ý chính.',
      improved: 'Đầy đủ nội dung yêu cầu (khái niệm, nguyên nhân, tác động, kết luận), đúng độ dài 130–150 từ.',
      advanced: 'Có vai trò chuyên gia, phân tích 3 nhóm, kiểm soát phạm vi dữ liệu và không đánh đồng hiệu ứng nhà kính tự nhiên với nóng lên toàn cầu.',
    },
    {
      task: '2. Giải thích khái niệm phức tạp',
      basic: 'Định nghĩa đơn giản, chưa sâu sắc.',
      improved: 'Phù hợp sinh viên năm nhất, có cơ chế hoạt động và ví dụ thực tế.',
      advanced: 'Có vai trò giảng viên, trình tự logic, phép so sánh có giải thích giới hạn và kèm 3 câu hỏi + 1 tình huống vận dụng.',
    },
    {
      task: '3. Tạo bộ câu hỏi ôn tập',
      basic: 'Câu hỏi chung chung, chưa phân hóa mức độ.',
      improved: 'Đa dạng dạng thức (5 trắc nghiệm, 3 đúng/sai, 2 tự luận), phân chia mức độ và có đáp án.',
      advanced: 'Có vai trò chuyên gia ra đề, phương án nhiễu hợp lý, nêu mục tiêu đánh giá từng câu và yêu cầu tự kiểm tra trùng lặp.',
    },
  ] as PromptComparisonRow[],
  quantitativeScores: [
    { version: 'Cơ bản', accuracy: 3, completeness: 2, clarity: 3, structure: 2, relevance: 3 },
    { version: 'Cải tiến', accuracy: 4, completeness: 4, clarity: 4, structure: 4, relevance: 4 },
    { version: 'Nâng cao', accuracy: 5, completeness: 5, clarity: 5, structure: 5, relevance: 5 },
  ] as PromptScoreRow[],
  formulaParts: [
    'VAI TRÒ',
    'BỐI CẢNH',
    'NHIỆM VỤ',
    'YÊU CẦU',
    'ĐỊNH DẠNG',
    'TIÊU CHÍ ĐÁNH GIÁ',
  ],
  evidenceCaption:
    'Bảng so sánh kết quả 3 cấp độ Prompt & Bảng đánh giá định lượng (thang 1–5)',
  evidenceImages: [
    {
      fileName: 'bai3_bang_3_cap_do_prompt.jpg',
      src: '/images/bai3_bang_3_cap_do_prompt.jpg',
      title: 'Bảng so sánh kết quả 3 cấp độ Prompt & Bảng đánh giá định lượng',
      caption: 'Bảng so sánh kết quả 3 cấp độ Prompt & Bảng đánh giá định lượng (thang 1–5)',
      alt: 'Bảng so sánh kết quả 3 cấp độ Prompt (Cơ bản, Cải tiến, Nâng cao) và Bảng đánh giá định lượng thang điểm 1–5',
      aspect: 'auto',
    },
  ] as EvidenceImageItem[],
};

export interface ToolRow {
  tool: string;
  role: string;
  pros: string;
  consAndFix: string;
}

export const BAI4_DATA = {
  meta: {
    section: 'Mục 4.4',
    title: 'Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
    timeRange: '09/11/2026 – 15/11/2026',
    topic: 'Tuyên truyền lối sống xanh – Sống xanh mỗi ngày.',
  },
  intro:
    'Trong dự án, tôi đảm nhận vai trò xây dựng nội dung và hỗ trợ quản lý tài liệu, phối hợp cùng thành viên nhóm thông qua 4 công cụ trực tuyến bổ trợ lẫn nhau:',
  tools: [
    {
      tool: 'Microsoft Excel',
      role: 'Quản lý và theo dõi 8 nhiệm vụ, người phụ trách, deadline (15/11/2026), màu sắc trạng thái và % tiến độ.',
      pros: 'Trực quan, dễ theo dõi tiến độ và thứ tự ưu tiên.',
      consAndFix: 'Không tự đồng bộ bản cài máy; cần chủ động lưu và chia sẻ bản mới.',
    },
    {
      tool: 'Google Docs',
      role: 'Soạn thảo tài liệu “Sống xanh mỗi ngày – Hành động nhỏ, ý nghĩa lớn” và dùng tính năng bình luận góp ý.',
      pros: 'Soạn thảo trực tuyến, lưu tự động, trao đổi chỉnh sửa thuận tiện.',
      consAndFix: 'Dễ trùng lặp ý tưởng; cần phân chia mục rõ ràng và trao đổi trước khi sửa.',
    },
    {
      tool: 'Google Drive',
      role: 'Lưu trữ tập trung trong thư mục “Nhóm Tuyên truyền sống Xanh” gồm kế hoạch, nội dung, bảng phân công.',
      pros: 'Giảm nguy cơ thất lạc tệp, phân quyền và chia sẻ link dễ dàng.',
      consAndFix: 'Cần quy tắc đặt tên tệp rõ ràng và kiểm soát quyền truy cập.',
    },
    {
      tool: 'Zalo',
      role: 'Giao tiếp nhanh, thảo luận ý tưởng, chia sẻ đường dẫn Google Docs/Drive và cập nhật tiến độ.',
      pros: 'Quen thuộc, phản hồi nhanh, thuận tiện gửi tài liệu.',
      consAndFix: 'Tin nhắn quan trọng dễ bị trôi; cần gửi lại link và tổng hợp nội dung cần lưu ý.',
    },
  ] as ToolRow[],
  evidenceImages: [
    {
      fileName: 'bai4_hinh1_excel_phan_cong_8_nhiem_vu.jpg',
      src: '/assets/evidence/bai4_hinh1_excel_phan_cong_8_nhiem_vu.jpg',
      title: 'Hình 1. Bảng Excel quản lý 8 nhiệm vụ (TSK-01 đến TSK-08)',
      caption: 'Minh chứng theo dõi người phụ trách, deadline 15/11/2026, màu sắc trạng thái và tiến độ tổng hợp 3/8 xong (63%).',
      alt: 'Ảnh chụp bảng tính Excel phân công 8 nhiệm vụ dự án Sống xanh của nhóm trong Bài 4',
      aspect: 'auto',
    },
    {
      fileName: 'bai4_hinh2_google_docs_song_xanh.jpg',
      src: '/assets/evidence/bai4_hinh2_google_docs_song_xanh.jpg',
      title: 'Hình 2. Tài liệu Google Docs “Sống xanh mỗi ngày – Hành động nhỏ, ý nghĩa lớn”',
      caption: 'Minh chứng soạn thảo trực tuyến, phân chia đề mục và góp ý chỉnh sửa nhóm.',
      alt: 'Ảnh chụp tài liệu Google Docs Sống xanh mỗi ngày – Hành động nhỏ, ý nghĩa lớn',
      aspect: '16:10',
    },
    {
      fileName: 'bai4_hinh3_google_drive_thu_muc_nhom.jpg',
      src: '/assets/evidence/bai4_hinh3_google_drive_thu_muc_nhom.jpg',
      title: 'Hình 3. Thư mục Google Drive “Nhóm Tuyên truyền sống Xanh”',
      caption: 'Minh chứng lưu trữ tập trung kế hoạch, nội dung và bảng phân công dự án.',
      alt: 'Ảnh chụp thư mục Google Drive Nhóm Tuyên truyền sống Xanh chứa tài liệu dự án',
      aspect: '16:10',
    },
    {
      fileName: 'bai4_hinh4_zalo_trao_doi_nhom.jpg',
      src: '/assets/evidence/bai4_hinh4_zalo_trao_doi_nhom.jpg',
      title: 'Hình 4. Nhóm Zalo trao đổi tiến độ và góp ý nội dung',
      caption: 'Minh chứng giao tiếp nhanh, chia sẻ đường dẫn Google Docs/Drive và phản hồi giữa các thành viên.',
      alt: 'Ảnh chụp nhóm chat Zalo trao đổi góp ý nội dung và chia sẻ link tài liệu dự án',
      aspect: 'auto',
    },
  ] as EvidenceImageItem[],
};

export interface ProjectTaskRow {
  stt: number;
  task: string;
  tool: string;
  day: string;
  status: string;
  progress: string;
}

export const BAI5_DATA = {
  meta: {
    section: 'Mục 5.4',
    title: 'Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
    topic: 'Ảnh hưởng của mạng xã hội đến tâm lý giới trẻ',
    audience: 'Học sinh, sinh viên và người trẻ (18–25 tuổi).',
  },
  products: [
    {
      index: '01',
      label: 'Sản phẩm 1',
      title: 'Bài viết Blog (ChatGPT)',
      description:
        'Sử dụng ChatGPT hỗ trợ lên dàn ý, phát triển nội dung và biên tập bài viết “Ảnh hưởng của mạng xã hội đến tâm lý giới trẻ: Kết nối hay áp lực?”. Bài viết phân tích các hiện tượng tâm lý như FOMO, so sánh xã hội, áp lực ngoại hình, lo âu và đề xuất 5 giải pháp sử dụng mạng xã hội lành mạnh. Toàn bộ nội dung và tài liệu tham khảo (Festinger, 1954; Keles et al., 2020; WHO; U.S. Surgeon General, 2023) đều được kiểm chứng lại.',
    },
    {
      index: '02',
      label: 'Sản phẩm 2',
      title: 'Poster truyền thông (Google Flow)',
      description:
        'Sử dụng Google Flow thiết kế poster khổ A4 theo phong cách hiện đại, màu xanh pastel, tím lavender và trắng. Poster tóm gọn 4 ảnh hưởng tiêu cực và 5 cách sử dụng mạng xã hội lành mạnh với thông điệp: “Đừng để mạng xã hội định nghĩa giá trị của bạn!”.',
    },
    {
      index: '03',
      label: 'Quản lý dự án',
      title: 'Bảng theo dõi tiến độ (Microsoft Excel)',
      description:
        'Lập bảng theo dõi tiến độ 9 đầu mục công việc trên Microsoft Excel (từ chọn chủ đề, tìm tài liệu, viết blog, thiết kế poster đến hoàn thiện báo cáo).',
    },
  ],
  excelTasks: [
    { stt: 1, task: 'Lựa chọn chủ đề', tool: 'Excel', day: 'Ngày 1', status: 'Hoàn thành', progress: '100%' },
    { stt: 2, task: 'Xác định mục tiêu, đối tượng', tool: 'Excel', day: 'Ngày 1', status: 'Hoàn thành', progress: '100%' },
    { stt: 3, task: 'Tìm kiếm tài liệu tâm lý học', tool: 'Google, WHO', day: 'Ngày 2', status: 'Hoàn thành', progress: '100%' },
    { stt: 4, task: 'Viết bài blog', tool: 'ChatGPT', day: 'Ngày 3', status: 'Hoàn thành', progress: '100%' },
    { stt: 5, task: 'Biên tập bài blog', tool: 'ChatGPT', day: 'Ngày 3', status: 'Hoàn thành', progress: '100%' },
    { stt: 6, task: 'Thiết kế poster', tool: 'Google Flow', day: 'Ngày 4', status: 'Đang thực hiện', progress: '50%' },
    { stt: 7, task: 'Kiểm tra sản phẩm', tool: 'Word', day: 'Ngày 5', status: 'Chưa thực hiện', progress: '0%' },
    { stt: 8, task: 'Chụp ảnh minh chứng', tool: 'Máy tính', day: 'Ngày 6', status: 'Chưa thực hiện', progress: '0%' },
    { stt: 9, task: 'Hoàn thiện báo cáo PDF', tool: 'Word', day: 'Ngày 7', status: 'Chưa thực hiện', progress: '0%' },
  ] as ProjectTaskRow[],
  evidenceImages: [
    {
      fileName: 'bai5_hinh1_chatgpt_dan_y_blog.jpg',
      src: '/assets/evidence/bai5_hinh1_chatgpt_dan_y_blog.jpg',
      title: 'Hình 1. ChatGPT hỗ trợ lên dàn ý và viết bài blog',
      caption: 'Ảnh chụp giao diện ChatGPT khi xây dựng nội dung bài “Ảnh hưởng của mạng xã hội đến tâm lý giới trẻ: Kết nối hay áp lực?”.',
      alt: 'Ảnh chụp màn hình ChatGPT hỗ trợ lên dàn ý và biên tập bài viết blog tâm lý giới trẻ',
      aspect: 'auto',
    },
    {
      fileName: 'bai5_hinh4_excel_tien_do_9_dau_muc.jpg',
      src: '/assets/evidence/bai5_hinh4_excel_tien_do_9_dau_muc.jpg',
      title: 'Hình 2. Bảng Excel theo dõi tiến độ 9 đầu mục công việc',
      caption: 'Ảnh chụp bảng tính Excel quản lý tiến độ dự án từ Ngày 1 đến Ngày 7.',
      alt: 'Ảnh chụp bảng Excel theo dõi tiến độ 9 đầu mục công việc từ Ngày 1 đến Ngày 7 trong Bài 5',
      aspect: 'auto',
    },
    {
      fileName: 'bai5_hinh2_bai_blog_hoan_chinh.jpg',
      src: '/assets/evidence/bai5_hinh2_bai_blog_hoan_chinh.jpg',
      title: 'Hình 3. Bài đăng Facebook chia sẻ nội dung blog hoàn chỉnh',
      caption: 'Ảnh chụp bài đăng trên Facebook trình bày phân tích FOMO, so sánh xã hội, áp lực ngoại hình, lo âu và 5 giải pháp lành mạnh.',
      alt: 'Ảnh chụp bài đăng Facebook chia sẻ bài viết Ảnh hưởng của mạng xã hội đến tâm lý giới trẻ',
      aspect: 'auto',
    },
    {
      fileName: 'bai5_hinh3_poster_google_flow_A4.jpg',
      src: '/assets/evidence/bai5_hinh3_poster_google_flow_A4.jpg',
      title: 'Hình 4. Poster truyền thông khổ A4 (Google Flow)',
      caption: 'Poster tông xanh pastel, tím lavender và trắng với thông điệp “Đừng để mạng xã hội định nghĩa giá trị của bạn!”.',
      alt: 'Poster truyền thông khổ A4 thiết kế bằng Google Flow về mạng xã hội và tâm lý giới trẻ',
      aspect: 'auto',
    },
  ] as EvidenceImageItem[],
};

export interface PrincipleItem {
  number: string;
  title: string;
  detail: string;
}

export const BAI6_DATA = {
  meta: {
    section: 'Mục 6.4',
    title: 'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
    mission:
      'Nghiên cứu chính sách sử dụng AI của nhà trường và thực hành viết bài luận “Ảnh hưởng của mạng xã hội đến thói quen tiếp nhận thông tin của sinh viên đại học hiện nay” với sự hỗ trợ của ChatGPT.',
  },
  policyContext:
    'Ngày 01/10/2025, Trường ĐHKHXH&NV – ĐHQGHN (VNU-USSH) công bố Khung năng lực AI dành cho sinh viên (hợp tác cùng Meta) gồm 6 nội dung: hiểu biết về AI và dữ liệu; tư duy phản biện; đạo đức và trách nhiệm; tư duy lấy con người làm trung tâm; ứng dụng AI trong nghề nghiệp; thiết kế và phát triển hệ thống AI. Bên cạnh đó, chương trình AI and UR (2024) cũng định hướng sinh viên sử dụng AI thông minh, đúng pháp luật và có đạo đức.',
  competencyPillars: [
    'Hiểu biết về AI và dữ liệu',
    'Tư duy phản biện',
    'Đạo đức và trách nhiệm',
    'Tư duy lấy con người làm trung tâm',
    'Ứng dụng AI trong nghề nghiệp',
    'Thiết kế và phát triển hệ thống AI',
  ],
  principles: [
    {
      number: '01',
      title: 'AI chỉ hỗ trợ, không thay thế tư duy',
      detail: 'Chủ động xây dựng quan điểm và lập luận của bản thân.',
    },
    {
      number: '02',
      title: 'Luôn kiểm chứng thông tin',
      detail: 'Đối chiếu nội dung AI với các nguồn đáng tin cậy.',
    },
    {
      number: '03',
      title: 'Trung thực học thuật',
      detail: 'Không nhận toàn bộ sản phẩm AI là thành quả của mình.',
    },
    {
      number: '04',
      title: 'Minh bạch sử dụng',
      detail: 'Khai báo công cụ và phạm vi sử dụng AI khi được yêu cầu.',
    },
    {
      number: '05',
      title: 'Tôn trọng bản quyền',
      detail: 'Không sao chép nội dung của người khác mà không trích dẫn.',
    },
    {
      number: '06',
      title: 'Phát triển tư duy độc lập',
      detail: 'Chủ động đọc, nghiên cứu và phân tích trước khi hỏi AI.',
    },
    {
      number: '07',
      title: 'Bảo vệ thông tin cá nhân',
      detail: 'Không cung cấp dữ liệu nhạy cảm hoặc tài liệu mật cho AI.',
    },
  ] as PrincipleItem[],
  evidenceImages: [
    {
      fileName: 'bai6_hinh1_infographic_nguyen_tac_ai.jpg',
      src: '/assets/evidence/bai6_hinh1_infographic_nguyen_tac_ai.jpg',
      title: 'Hình 1. Infographic “Guidelines for Responsible Use”',
      caption: 'Minh chứng trực quan hóa nguyên tắc sử dụng AI và thông tin có đạo đức, an toàn (Use AI Appropriately, Verify Information, Respect Copyright, Maintain Academic Transparency, Avoid Fraud, Protect Personal Data).',
      alt: 'Infographic Guidelines for Responsible Use trình bày 6 nguyên tắc sử dụng AI có trách nhiệm và đạo đức',
      aspect: 'auto',
    },
  ] as EvidenceImageItem[],
};

export interface ReflectionBlock {
  number: string;
  title: string;
  paragraphs: string[];
}

export const TONG_KET_DATA = {
  meta: {
    step: 'Bước 3',
    title: 'Tổng kết',
    lead: 'Nhìn lại trọn vẹn chặng đường từ tháng 10 đến tháng 12/2026 cùng học phần Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo tại VNU-USSH.',
  },
  reflections: [
    {
      number: '01',
      title: 'Trải nghiệm & cảm nhận',
      paragraphs: [
        'Khi bắt tay vào tự tổng hợp lại cả 6 bài tập từ tháng 10 đến tháng 12/2026 và chuyển sang dựng thành một trang web thực tế, mình mới thật sự nhìn rõ sự tiến bộ của bản thân qua từng tuần học. Thay vì để bài làm nằm rời rạc trên các tệp Word hay thư mục Drive riêng lẻ, việc sắp xếp tất cả vào một không gian thống nhất giúp mình cảm nhận rõ mỗi kỹ năng đều liên kết và bồi đắp cho nhau — giống như cách mình học quan sát và hệ thống hóa vấn đề trong ngành Tâm lý học.',
      ],
    },
    {
      number: '02',
      title: 'Kiến thức & kỹ năng quan trọng nhất',
      paragraphs: [
        'Điều đọng lại rõ nhất với mình sau học phần là 5 nhóm năng lực thiết thực: tổ chức và quản lý dữ liệu khoa học; tìm kiếm và đánh giá độ tin cậy của nguồn tin học thuật; viết prompt có cấu trúc rõ ràng khi làm việc với AI; phối hợp nhịp nhàng bằng các công cụ số trực tuyến trong nhóm; và đặc biệt là tinh thần áp dụng AI có trách nhiệm, trung thực và luôn giữ quyền chủ động tư duy của người học.',
      ],
    },
    {
      number: '03',
      title: 'Điểm tâm đắc',
      paragraphs: [
        'Mình tâm đắc nhất ở việc trang Portfolio giữ được mạch kể chuyện nhất quán từ trang giới thiệu, mục tiêu học tập đến 6 bài thực hành thành phần. Các phần nội dung khó hay nhiều số liệu đều được trình bày trực quan bằng bảng đối chiếu rõ ràng, khung minh chứng gốc đi kèm và cuối cùng mình có thể tự tay hoàn thiện bản dựng đưa lên đường link công khai.',
      ],
    },
    {
      number: '04',
      title: 'Thách thức & cách xử lý',
      paragraphs: [
        'Khó khăn lớn nhất ban đầu là khi mình thử nhúng toàn bộ nội dung lên Google Sites và gắn các ảnh minh chứng cố định sao cho không bị vỡ bố cục hay mất ảnh. Thay vì loay hoay chắp vá, mình chủ động chuyển hướng sang AI Studio để đồng bộ lại giao diện, gắn trực tiếp từng ảnh minh chứng gốc từ báo cáo và rà soát kỹ từng mục, từng bảng điểm cũng như câu chữ trước khi nộp lên LMS.',
      ],
    },
  ] as ReflectionBlock[],
  closingNote:
    'Với mình, Digital Portfolio này không chỉ là bài nộp cuối kỳ mà còn là một điểm tựa nhỏ để tiếp tục rèn luyện năng lực số và thái độ học thuật cẩn trọng trong các năm học Tâm lý học phía trước.',
};
