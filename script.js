const DB = {
  years: [2024, 2025, 2026, 2027, 2028],
  graduationSubjects: ['Toán', 'Ngữ văn', 'Tiếng Anh', 'Vật lý', 'Hóa học', 'Sinh học', 'Lịch sử', 'Địa lý', 'GDCD', 'Tin học', 'Công nghệ'],
  hsaTracks: ['HSA Định lượng', 'HSA Định tính', 'HSA Khoa học', 'HSA Tổng hợp'],
  majors: {
    CNTT401: {
      name: 'Công nghệ thông tin',
      updates: {
        2024: ['Tăng cường Toán - Anh - tư duy logic.', 'Luyện đọc dữ liệu bảng/biểu đồ.'],
        2025: ['Ưu tiên phân tích dữ liệu và xác suất.', 'Bổ sung mini-project AI/IoT.'],
        2026: ['Đề cao giải quyết vấn đề đa bước.', 'Rèn thuật toán nền tảng theo chủ đề.'],
        2027: ['Nhấn mạnh portfolio có sản phẩm số.', 'Tích hợp câu hỏi liên môn Toán - Tin.'],
        2028: ['Đánh giá mạnh năng lực tự học công nghệ mới.', 'Khuyến nghị nghiên cứu nhỏ ứng dụng thực tiễn.']
      }
    },
    QTKD734: {
      name: 'Quản trị kinh doanh',
      updates: {
        2024: ['Rèn tư duy số liệu và lập luận văn bản.', 'Luyện case kinh doanh ngắn.'],
        2025: ['Tăng đọc hiểu Anh ngữ học thuật.', 'Huấn luyện trình bày giải pháp.'],
        2026: ['Bám sát phân tích thị trường.', 'Rèn kỹ năng tổng hợp dữ liệu quyết định.'],
        2027: ['Tích hợp năng lực số và đổi mới.', 'Nâng chất lượng dự án nhóm nhỏ.'],
        2028: ['Tập trung quản trị bền vững và đạo đức nghề.', 'Tăng yêu cầu phản biện case.']
      }
    },
    YKHO772: {
      name: 'Y khoa',
      updates: {
        2024: ['Củng cố Sinh - Hóa nền tảng.', 'Rèn đọc hiểu dữ liệu khoa học.'],
        2025: ['Mở rộng đạo đức y khoa tình huống.', 'Tăng bài tập tích hợp sinh lý - hóa sinh.'],
        2026: ['Đẩy mạnh suy luận cơ chế bệnh sinh.', 'Luyện câu hỏi vận dụng cao nhiều bước.'],
        2027: ['Đánh giá học thuật + phẩm chất nghề nghiệp.', 'Khuyến nghị tham gia nghiên cứu học sinh.'],
        2028: ['Tối ưu hồ sơ học thuật có dự án cộng đồng.', 'Tăng chuẩn đọc tài liệu khoa học tiếng Anh.']
      }
    }
  },
  subjectPlans: {
    Toán: ['60% thời gian cho chuyên đề trọng điểm + đề timed-test.', 'Mỗi tuần 1 buổi chữa lỗi sai có nhật ký.'],
    'Ngữ văn': ['Xây kho luận điểm theo chủ đề xã hội/văn học.', 'Luyện viết đoạn 200 chữ và bài nghị luận hoàn chỉnh.'],
    'Tiếng Anh': ['Rèn ngữ pháp - từ vựng học thuật theo bộ đề.', 'Luyện reading hằng ngày với phân tích bẫy đáp án.'],
    'Vật lý': ['Ôn công thức lõi theo chương.', 'Luyện nhóm câu vận dụng thực tiễn.'],
    'Hóa học': ['Học bản chất phản ứng trước khi thuộc mẹo.', 'Luyện bài tính nhanh theo dạng.'],
    'Sinh học': ['Sơ đồ hóa kiến thức di truyền/sinh thái.', 'Rèn kỹ năng đọc biểu đồ và bảng số liệu.'],
    'Lịch sử': ['Ôn theo trục thời gian - sự kiện - ý nghĩa.', 'Luyện câu phân tích nguyên nhân, hệ quả.'],
    'Địa lý': ['Thuần thục Atlat và biểu đồ.', 'Luyện nhận diện từ khóa câu hỏi nhanh.'],
    GDCD: ['Nắm chắc tình huống pháp luật thực tế.', 'Rèn câu phân loại đúng/sai theo khái niệm.'],
    'Tin học': ['Luyện tư duy thuật toán cơ bản.', 'Rèn xử lý dữ liệu và logic chương trình.'],
    'Công nghệ': ['Học theo hệ thống quy trình - ứng dụng.', 'Luyện câu vận dụng gắn thực tiễn sản xuất.']
  }
};

const primarySubject = document.getElementById('primarySubject');
const admissionYear = document.getElementById('admissionYear');
const examDate = document.getElementById('examDate');
const studyHours = document.getElementById('studyHours');
const subjectPool = document.getElementById('subjectPool');
const hsaTrack = document.getElementById('hsaTrack');
const majorCode = document.getElementById('majorCode');
const buildPlan = document.getElementById('buildPlan');
const message = document.getElementById('message');
const resultPanel = document.getElementById('resultPanel');
const metaLine = document.getElementById('metaLine');
const strategyCards = document.getElementById('strategyCards');
const checklist = document.getElementById('checklist');

function setup() {
  primarySubject.innerHTML = DB.graduationSubjects.map((s) => `<option value="${s}">${s}</option>`).join('');
  admissionYear.innerHTML = DB.years.map((y) => `<option value="${y}">${y}</option>`).join('');
  hsaTrack.innerHTML = DB.hsaTracks.map((h) => `<option value="${h}">${h}</option>`).join('');
  majorCode.innerHTML = Object.entries(DB.majors)
    .map(([code, info]) => `<option value="${code}">${code} - ${info.name}</option>`)
    .join('');

  subjectPool.innerHTML = DB.graduationSubjects
    .map(
      (s) => `<label class="subject-item"><input type="checkbox" value="${s}" data-subject /> <span>${s}</span></label>`
    )
    .join('');

  const today = new Date();
  examDate.value = today.toISOString().slice(0, 10);
}

function selectedSubjects() {
  return [...document.querySelectorAll('[data-subject]:checked')].map((el) => el.value);
}

function calcDaysLeft(dateStr) {
  const current = new Date();
  const target = new Date(dateStr);
  const ms = target.getTime() - current.getTime();
  return Math.ceil(ms / (1000 * 60 * 60 * 24));
}

function buildStrategyBlocks(mainSubject, chosen4, hsa, year, major) {
  const cards = [];
  cards.push({
    title: 'Trục chính theo môn nhập trước',
    items: DB.subjectPlans[mainSubject] || ['Tập trung ôn nền tảng và luyện đề đều đặn.']
  });

  cards.push({
    title: 'Tổ hợp 4 môn đã chọn',
    items: chosen4.map((s, i) => `Môn ${i + 1} - ${s}: ${DB.subjectPlans[s]?.[0] || 'Ôn theo đề minh họa mới nhất.'}`)
  });

  cards.push({
    title: 'Mục HSA riêng',
    items: [`Định hướng: ${hsa}.`, 'Luyện 2 ca/tuần cho năng lực tư duy và đọc hiểu dữ liệu.']
  });

  cards.push({
    title: `Cập nhật mã ngành ${major}`,
    items: DB.majors[major].updates[year] || ['Theo dõi cập nhật tuyển sinh chính thức từng năm.']
  });

  return cards;
}

function buildChecklistItems(hours, daysLeft) {
  const blocks = Math.max(3, Math.round(hours / 3));
  return [
    `Hoàn thành ${blocks} block học sâu (90 phút/block) mỗi tuần.`,
    '2 đề tổng hợp/tuần: 1 đề THPT + 1 đề HSA.',
    '1 buổi chuyên phân tích lỗi sai và cập nhật sổ tay ôn tập.',
    daysLeft > 0
      ? `Còn khoảng ${daysLeft} ngày đến ngày thi: chia mục tiêu theo từng tuần.`
      : 'Ngày thi đã đến hoặc đã qua: chuyển sang chế độ đề tổng lực và ổn định tâm lý.',
    'Giữ sức khỏe học tập: ngủ đủ, vận động nhẹ, nghỉ chủ động.'
  ];
}

buildPlan.addEventListener('click', () => {
  const mainSubject = primarySubject.value;
  const chosen4 = selectedSubjects();
  const hsa = hsaTrack.value;
  const year = Number(admissionYear.value);
  const major = majorCode.value;
  const hours = Number(studyHours.value);

  if (chosen4.length !== 4) {
    message.textContent = 'Bạn cần chọn đúng 4 môn trong tổ hợp trước khi tạo kế hoạch.';
    resultPanel.hidden = true;
    return;
  }

  if (!examDate.value) {
    message.textContent = 'Bạn cần nhập ngày bắt đầu thi.';
    resultPanel.hidden = true;
    return;
  }

  const daysLeft = calcDaysLeft(examDate.value);
  const cards = buildStrategyBlocks(mainSubject, chosen4, hsa, year, major);
  const tasks = buildChecklistItems(hours, daysLeft);

  strategyCards.innerHTML = cards
    .map(
      (c) => `<article class="strategy-card"><strong>${c.title}</strong><ul>${c.items.map((it) => `<li>${it}</li>`).join('')}</ul></article>`
    )
    .join('');

  checklist.innerHTML = tasks.map((task) => `<li>${task}</li>`).join('');
  metaLine.textContent = `Môn nhập trước: ${mainSubject} · Thi từ: ${examDate.value} · Tổ hợp: ${chosen4.join(', ')} · HSA: ${hsa}.`;

  message.textContent = 'Đã tạo phương án học cá nhân theo đúng trình tự nhập liệu.';
  resultPanel.hidden = false;
});

setup();
