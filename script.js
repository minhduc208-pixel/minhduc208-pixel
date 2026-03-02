const data = {
  years: [2024, 2025, 2026, 2027],
  subjects: [
    {
      key: 'toan',
      label: 'Toán',
      strategy:
        'Nắm chắc nền tảng Hàm số - Mũ log - Xác suất - Hình Oxyz; ưu tiên kỹ thuật giải nhanh, kiểm soát sai số và tối ưu tốc độ làm 50 câu/90 phút.',
      actions: [
        'Ôn theo cụm chuyên đề và làm 30 câu mini-test mỗi ngày.',
        'Phân loại lỗi sai thành 3 nhóm: kiến thức, tư duy, cẩn thận.',
        'Mỗi tuần 1 đề full + 1 buổi chữa đề bằng nhật ký học tập.'
      ]
    },
    {
      key: 'van',
      label: 'Ngữ văn',
      strategy:
        'Luyện đọc hiểu theo ma trận nhận biết - thông hiểu - vận dụng; xây kho luận điểm xã hội và văn học theo chủ đề.',
      actions: [
        'Mỗi ngày viết 1 đoạn 200 chữ và 1 mở bài kết bài mẫu.',
        'Sơ đồ hóa tác phẩm theo trục nội dung - nghệ thuật - thông điệp.',
        'Luyện đề với đồng hồ, dành 15 phút cuối để rà logic và chính tả.'
      ]
    },
    {
      key: 'anh',
      label: 'Tiếng Anh',
      strategy:
        'Củng cố ngữ pháp trọng tâm + từ vựng học thuật, tăng năng lực đọc nhanh và suy luận ngữ cảnh trong câu dài.',
      actions: [
        'Mỗi ngày 25 từ theo bộ chủ điểm xét tuyển đại học.',
        'Luyện 2 bài reading có phân tích bẫy đáp án.',
        'Shadowing 15 phút để tăng phản xạ và nhớ cấu trúc.'
      ]
    },
    {
      key: 'khtn',
      label: 'Tổ hợp KHTN',
      strategy:
        'Định lượng kiến thức theo sơ đồ tư duy liên môn Lý - Hóa - Sinh; ưu tiên dạng câu ứng dụng thực tiễn.',
      actions: [
        'Xây công thức lõi và thẻ ghi nhớ phản ứng/định luật.',
        'Giải đề theo block 20 câu để giữ nhịp độ ổn định.',
        'Ghi âm lời giải 5 câu khó/tuần để tự phản biện.'
      ]
    }
  ],
  majors: {
    CNTT401: {
      name: 'Công nghệ thông tin',
      focus: ['Toán', 'Tiếng Anh', 'Tư duy logic HSA'],
      yearlyUpdates: {
        2024: ['Ưu tiên câu hỏi thuật toán cơ bản và đọc biểu đồ dữ liệu.', 'Bổ sung chuyên đề an toàn thông tin nền tảng.'],
        2025: ['Tăng tỷ trọng tư duy phân tích dữ liệu và xác suất.', 'Khuyến khích dự án nhỏ AI/IoT trong hồ sơ học tập.'],
        2026: ['Nhấn mạnh năng lực giải quyết vấn đề đa bước.', 'Đề tham chiếu thêm tình huống liên môn Toán - Tin.'],
        2027: ['Đánh giá sâu kỹ năng tự học công nghệ mới.', 'Khuyến nghị portfolio có sản phẩm số rõ ràng.']
      }
    },
    QTKD734: {
      name: 'Quản trị kinh doanh',
      focus: ['Toán ứng dụng', 'Ngữ văn', 'Tiếng Anh'],
      yearlyUpdates: {
        2024: ['Tập trung tư duy số liệu, biểu đồ và viết luận thuyết phục.', 'Mở rộng câu hỏi tình huống kinh doanh.'],
        2025: ['Gia tăng yêu cầu đọc hiểu tài liệu tiếng Anh học thuật.', 'Ưu tiên kỹ năng trình bày giải pháp thực tế.'],
        2026: ['Đề cao phân tích thị trường và hành vi khách hàng.', 'Khuyến khích mini-project theo nhóm.'],
        2027: ['Tích hợp năng lực số và tư duy đổi mới sáng tạo.', 'Tăng yếu tố đạo đức nghề nghiệp trong case study.']
      }
    },
    YKHO772: {
      name: 'Y khoa',
      focus: ['Sinh học', 'Hóa học', 'Ngữ văn/Anh (đọc hiểu khoa học)'],
      yearlyUpdates: {
        2024: ['Củng cố nền tảng di truyền, sinh lý, hóa hữu cơ cơ bản.', 'Tăng câu hỏi ứng dụng sức khỏe cộng đồng.'],
        2025: ['Nhấn mạnh đọc hiểu dữ liệu nghiên cứu khoa học.', 'Mở rộng câu hỏi đạo đức y khoa tình huống.'],
        2026: ['Tăng độ sâu phần cơ chế bệnh sinh và can thiệp.', 'Yêu cầu suy luận nhiều bước trong bài tập tổ hợp.'],
        2027: ['Đánh giá toàn diện năng lực học thuật + phẩm chất nghề nghiệp.', 'Khuyến nghị tham gia dự án nghiên cứu trẻ/KHKT.']
      }
    }
  }
};

const yearSelect = document.getElementById('yearSelect');
const majorSelect = document.getElementById('majorSelect');
const hoursInput = document.getElementById('hoursInput');
const buildPlanBtn = document.getElementById('buildPlanBtn');
const subjectTabs = document.getElementById('subjectTabs');
const subjectContent = document.getElementById('subjectContent');
const majorMeta = document.getElementById('majorMeta');
const majorRoadmap = document.getElementById('majorRoadmap');
const checklist = document.getElementById('checklist');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');

let activeSubject = data.subjects[0].key;

function initSelectors() {
  yearSelect.innerHTML = data.years
    .map((year) => `<option value="${year}">${year}</option>`)
    .join('');

  majorSelect.innerHTML = Object.entries(data.majors)
    .map(([code, info]) => `<option value="${code}">${code} - ${info.name}</option>`)
    .join('');

  yearSelect.value = String(data.years[data.years.length - 1]);
}

function renderTabs() {
  subjectTabs.innerHTML = data.subjects
    .map(
      (subject) =>
        `<button class="tab ${subject.key === activeSubject ? 'active' : ''}" data-key="${subject.key}">${subject.label}</button>`
    )
    .join('');
}

function renderSubjectContent() {
  const subject = data.subjects.find((item) => item.key === activeSubject);
  if (!subject) return;

  subjectContent.innerHTML = `
    <h3>${subject.label}</h3>
    <p>${subject.strategy}</p>
    <ul>${subject.actions.map((act) => `<li>${act}</li>`).join('')}</ul>
  `;
}

function renderMajorRoadmap() {
  const selectedYear = Number(yearSelect.value);
  const selectedMajor = data.majors[majorSelect.value];
  if (!selectedMajor) return;

  const updates = selectedMajor.yearlyUpdates[selectedYear] || [];
  majorMeta.textContent = `Mã ngành ${majorSelect.value} · ${selectedMajor.name} · Trọng tâm: ${selectedMajor.focus.join(', ')}.`;
  majorRoadmap.innerHTML = updates
    .map(
      (item, index) => `
      <div class="roadmap-item">
        <strong>Chiến lược ${index + 1}</strong>
        <p>${item}</p>
      </div>
    `
    )
    .join('');
}

function buildChecklist() {
  const hours = Number(hoursInput.value);
  const weeklyBlocks = Math.max(3, Math.round(hours / 3));
  const items = [
    `Hoàn thành ${weeklyBlocks} block học sâu (90 phút/block).`,
    'Làm ít nhất 2 đề tổng hợp HSA hoặc THPT theo thời gian thật.',
    'Dành 1 buổi chữa lỗi sai và cập nhật sổ tay công thức/luận điểm.',
    'Thi thử 1 lần/tuần và đo điểm tăng trưởng theo từng môn.',
    'Rèn kỹ năng sức khỏe tinh thần: ngủ đủ, vận động nhẹ 20 phút/ngày.'
  ];

  checklist.innerHTML = items
    .map(
      (task, index) => `
      <li>
        <input type="checkbox" id="task-${index}" data-task />
        <label for="task-${index}">${task}</label>
      </li>
    `
    )
    .join('');

  updateProgress();
}

function updateProgress() {
  const allTasks = checklist.querySelectorAll('[data-task]');
  const doneTasks = checklist.querySelectorAll('[data-task]:checked');
  const percent = allTasks.length ? Math.round((doneTasks.length / allTasks.length) * 100) : 0;

  progressBar.style.width = `${percent}%`;
  progressText.textContent = `Tiến độ cá nhân: ${doneTasks.length}/${allTasks.length} nhiệm vụ (${percent}%).`;
}

subjectTabs.addEventListener('click', (event) => {
  const button = event.target.closest('.tab');
  if (!button) return;
  activeSubject = button.dataset.key;
  renderTabs();
  renderSubjectContent();
});

buildPlanBtn.addEventListener('click', () => {
  renderMajorRoadmap();
  buildChecklist();
});

yearSelect.addEventListener('change', renderMajorRoadmap);
majorSelect.addEventListener('change', renderMajorRoadmap);
checklist.addEventListener('change', updateProgress);

initSelectors();
renderTabs();
renderSubjectContent();
renderMajorRoadmap();
buildChecklist();
