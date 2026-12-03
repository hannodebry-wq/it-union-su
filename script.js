/* =========================================================
   1. بيانات المكاتب والمدراء والأعضاء (بدون أماكن فارغة)
========================================================= */
const OFFICES_DATA = [
  {
    id: 'membership',
    title: 'مكتب العضوية',
    en: 'MEMBERSHIP OFFICE',
    icon: 'fa-regular fa-id-badge',
    shortDesc: 'تنظيم عضوية الاتحاد ومتابعة ما يتصل بها من خدمات وإجراءات.',
    fullDesc: 'تنظيم شؤون أعضاء الاتحاد، متابعة مشاركتهم، والعمل على تطوير بيئة العمل الداخلي.',
    leaderRole: 'المديرة',
    leaderName: 'غزل محفوظ عبد الجبار',
    members: [],
    tasks: [
      { title: 'تنظيم شؤون أعضاء الاتحاد وبياناتهم' },
      { title: 'متابعة الحضور والالتزام والمشاركة' },
      { title: 'استقبال طلبات الانضمام وفرز الأعضاء' },
      { title: 'متابعة احتياجات الأعضاء وتوزيعهم وفق الكفاءة والقدرات' },
      { title: 'المساهمة في تقييم الأداء وتطوير بيئة العمل الداخلي' }
    ]
  },
  {
    id: 'media',
    title: 'مكتب الإعلام',
    en: 'MEDIA OFFICE',
    icon: 'fa-solid fa-bullhorn',
    shortDesc: 'التغطية الإعلامية ونشر أخبار الاتحاد وأنشطته وإعلاناته.',
    fullDesc: 'التغطية الإعلامية ونشر أخبار الاتحاد وأنشطته وإعلاناته.',
    leaderRole: 'المدير',
    leaderName: 'احميد محمد سعيد',
    members: ['محمد عمر ضو', 'تقوى بوشناف عمر'],
    tasks: [
      { title: 'التغطية الإعلامية الفعالة' },
      { title: 'إعداد التصاميم والمنشورات والتقارير' },
      { title: 'توثيق أعمال الاتحاد وأبرز أنشطته' }
    ]
  },
  {
    id: 'students',
    title: 'مكتب شؤون الطلبة',
    en: 'STUDENT AFFAIRS OFFICE',
    icon: 'fa-solid fa-graduation-cap',
    shortDesc: 'متابعة شؤون الطلبة واستقبال ما يتعلق باحتياجاتهم وملاحظاتهم.',
    fullDesc: 'نعمل على متابعة شؤون الطلبة والاستماع إلى احتياجاتهم، والمساهمة في إيجاد الحلول المناسبة لمشكلاتهم الأكاديمية والخدمية.',
    leaderRole: 'المدير',
    leaderName: 'محمد امحمد ابوغالية',
    members: ['محمد معتوق الديغة'],
    tasks: [
      {
        title: 'استقبال المشكلات والاستفسارات',
        sub: 'استقبال مشكلات واستفسارات الطلاب والاستماع إلى احتياجاتهم والعمل على توجيهها للجهات المختصة.'
      },
      {
        title: 'متابعة القضايا الأكاديمية والخدمية',
        sub: 'متابعة القضايا التي تواجه الطلبة والمساهمة في الوصول إلى حلول مناسبة بالتنسيق مع الجهات المعنية.'
      },
      {
        title: 'التواصل مع الأقسام والإدارات',
        sub: 'التواصل مع الأقسام العلمية والإدارات المختصة لمتابعة شؤون الطلبة واحتياجاتهم.'
      },
      {
        title: 'نقل مطالب الطلاب ومتابعتها',
        sub: 'تمثيل مطالب الطلبة والعمل على إيصالها ومتابعتها مع الجهات المسؤولة.'
      }
    ],
    extraSection: 'students-contact'
  },
  {
    id: 'tech',
    title: 'مكتب التقنية والابتكار',
    en: 'TECHNOLOGY & INNOVATION OFFICE',
    icon: 'fa-solid fa-microchip',
    shortDesc: 'دعم الأفكار التقنية والمبادرات والأنشطة المرتبطة بالابتكار.',
    fullDesc: 'نعمل على تطوير الحلول والمنصات الرقمية للاتحاد، وإدارة المشاريع التقنية، وتقديم المبادرات والبرامج التقنية، ودعم التحول الرقمي وتوظيف التكنولوجيا في خدمة الطلبة.',
    leaderRole: 'المدير',
    leaderName: 'سالم خالد فتح الله',
    members: ['غفران عمر محمد', 'فرح سالم الحُسين'],
    tasks: [
      { title: 'تطوير الحلول والمنصات الرقمية للاتحاد' },
      { title: 'إدارة المشاريع التقنية' },
      { title: 'تقديم المبادرات والبرامج التقنية' },
      { title: 'دعم التحول الرقمي وتوظيف التكنولوجيا في خدمة الطلبة' }
    ],
    extraSection: 'tech-projects'
  },
  {
    id: 'activities',
    title: 'مكتب النشاط',
    en: 'ACTIVITIES OFFICE',
    icon: 'fa-solid fa-trophy',
    shortDesc: 'تنظيم الأنشطة والفعاليات الطلابية وتشجيع المواهب والمبادرات.',
    fullDesc: 'نعمل على تنظيم الأنشطة والفعاليات الطلابية، وتشجيع المواهب والمبادرات التي تثري الحياة الجامعية وتمنح الطلبة فرصة للمشاركة والإبداع.',
    leaderRole: 'المدير',
    leaderName: 'محمد سليمان خليفة',
    members: [
      'هناء بشير القماطي',
      'هند اذياب عمران',
      'سليمان حسن محمد',
      'علي احمد محمد',
      'طارق الفيتوري اطبيقه'
    ],
    tasks: [
      { title: 'الأنشطة الطلابية', sub: 'تنظيم الأنشطة الرياضية والثقافية والترفيهية.' },
      { title: 'البطولات والمسابقات', sub: 'الإشراف على البطولات والمسابقات الطلابية.' },
      { title: 'البرامج والفعاليات', sub: 'إعداد البرامج والفعاليات الطلابية.' },
      { title: 'اللجان المنظمة', sub: 'متابعة اللجان المنظمة للأنشطة والفعاليات.' }
    ],
    extraSection: 'activities-initiative'
  },
  {
    id: 'pr',
    title: 'مكتب العلاقات العامة',
    en: 'PUBLIC RELATIONS OFFICE',
    icon: 'fa-regular fa-handshake',
    shortDesc: 'تنظيم التواصل وبناء العلاقات والتنسيق مع الجهات المختلفة.',
    fullDesc: 'يعمل مكتب العلاقات العامة على تعزيز حضور الاتحاد وبناء جسور التواصل والتعاون مع المؤسسات والجهات المختلفة، بما يخدم الطلبة ويدعم أهداف الاتحاد.',
    leaderRole: 'المدير',
    leaderName: null,
    members: [],
    tasks: [
      { title: 'بناء العلاقات', sub: 'بناء علاقات مع المؤسسات والجهات المختلفة.' },
      { title: 'التنسيق الطلابي', sub: 'التنسيق مع الاتحادات والفرق الطلابية.' },
      { title: 'الرعايات والشراكات', sub: 'متابعة الرعايات والشراكات.' },
      { title: 'التواصل الخارجي', sub: 'تمثيل الاتحاد في التواصل الخارجي بالتنسيق مع الهيئة الإدارية.' }
    ]
  },
  {
    id: 'admin',
    title: 'مكتب الشؤون الإدارية',
    en: 'ADMINISTRATIVE AFFAIRS OFFICE',
    icon: 'fa-regular fa-folder-open',
    shortDesc: 'متابعة الأعمال الإدارية وتنظيم المراسلات والملفات ذات الصلة.',
    fullDesc: 'يتولى مكتب الشؤون الإدارية تنظيم الأعمال والوثائق الإدارية، ومتابعة المراسلات والقرارات بما يضمن حفظ المعلومات وسهولة الرجوع إليها.',
    leaderRole: 'المدير',
    leaderName: 'غيث فتحي زغمور',
    members: [],
    tasks: [
      { title: 'تنظيم الوثائق والمراسلات الإدارية' },
      { title: 'حفظ وأرشفة قرارات ومحاضر الاتحاد' }
    ]
  },
  {
    id: 'programs',
    title: 'مكتب البرامج والمشاريع',
    en: 'PROGRAMS & PROJECTS OFFICE',
    icon: 'fa-solid fa-diagram-project',
    shortDesc: 'تخطيط وإدارة البرامج النوعية والمشاريع الطلابية ومتابعة تنفيذها.',
    fullDesc: 'يتولى مكتب البرامج والمشاريع إعداد وتنفيذ البرامج التطويرية والمشاريع الطلابية ومتابعة مراحل إنجازها بما يخدم طلبة الكلية ويعزز أثر الاتحاد.',
    leaderRole: 'المدير',
    leaderName: 'محمد نجيب عبد المطلب',
    members: ['فرج جمال جبريل'],
    tasks: [
      { title: 'إعداد وتخطيط البرامج الطلابية', sub: 'تصميم البرامج النوعية وتحديد أهدافها وجداولها الزمنية.' },
      { title: 'إدارة ومتابعة المشاريع', sub: 'الإشراف على تنفيذ المشاريع ومتابعة سير العمل وتذليل العقبات.' },
      { title: 'التنسيق مع المكاتب والجهات المعنية', sub: 'التعاون مع مكاتب الاتحاد لضمان تكامل البرامج والمشاريع.' },
      { title: 'تقييم الأثر وتطوير المبادرات', sub: 'رصد نتائج المشاريع ورفع تقارير الأداء لتطوير العمل المستقبلي.' }
    ]
  }
];

const FEMALE_AFFAIRS_LEADER = 'رغد عبد السلام الصكلول';
const UNION_ACCESS_CODE = 'ITFSU-2026';

let isSignupMode = false;
let currentFilterType = 'all';
let selectedTransparencyIndex = 0;

function getPublishedPosts() {
  return JSON.parse(localStorage.getItem('itfsu_union_posts') || '[]');
}

function savePublishedPosts(posts) {
  localStorage.setItem('itfsu_union_posts', JSON.stringify(posts));
}

function getComplaintsStats() {
  return JSON.parse(localStorage.getItem('itfsu_complaints_stats') || '{"total":null,"resolved":null}');
}

function saveComplaintsStats(total, resolved) {
  localStorage.setItem('itfsu_complaints_stats', JSON.stringify({ total, resolved }));
}

function updateComplaintsKpiUI() {
  const stats = getComplaintsStats();
  const totalEl = document.getElementById('kpi-total-complaints');
  const rateEl = document.getElementById('kpi-resolved-rate');
  if (!totalEl || !rateEl) return;

  if (stats.total === null || stats.total === '' || Number(stats.total) <= 0) {
    totalEl.textContent = stats.total !== null && stats.total !== '' ? String(stats.total) : '—';
    rateEl.textContent = stats.total === 0 ? '0%' : '—';
    return;
  }

  const totalNum = Number(stats.total);
  const resolvedNum = Math.min(Math.max(Number(stats.resolved || 0), 0), totalNum);
  const pct = Math.round((resolvedNum / totalNum) * 100);

  totalEl.textContent = String(totalNum);
  rateEl.textContent = `${pct}%`;
}

function getTransparencyItems() {
  return getPublishedPosts()
    .filter(p => p.section === 'transparency')
    .map(p => {
      const badgeMap = {
        'قيد التنفيذ': { cls: 'blue', step: 3 },
        'قيد المراجعة': { cls: 'gold', step: 2 },
        'جديد': { cls: 'gray', step: 1 },
        'منجز': { cls: 'green', step: 4 }
      };
      const meta = badgeMap[p.status] || { cls: 'blue', step: 3 };
      return {
        id: p.id,
        title: p.title,
        status: p.status || 'قيد التنفيذ',
        badgeClass: meta.cls,
        step: meta.step,
        desc: p.content,
        imageData: p.imageData || null,
        createdAt: p.createdAt || ''
      };
    });
}

/* =========================================================
   2. التهيئة وتفريغ الخانات وتسجيل الدخول
========================================================= */
function extractFirstName(fullName) {
  const cleaned = (fullName || '').trim();
  if (!cleaned) return 'بالطالب';
  return cleaned.split(/\s+/)[0];
}

function clearAuthInputs() {
  const ids = [
    'student-fullname',
    'student-username',
    'student-id',
    'student-email',
    'student-password',
    'union-member-name',
    'union-reg-number',
    'union-secret-code'
  ];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
}

function initAutoExpandTextareas() {
  document.querySelectorAll('.auto-expand-textarea').forEach(ta => {
    const resize = () => {
      ta.style.height = 'auto';
      ta.style.height = Math.max(ta.scrollHeight, 76) + 'px';
    };
    ta.addEventListener('input', resize);
    resize();
  });
}

function readFileAsDataUrl(fileInput) {
  return new Promise((resolve) => {
    const file = fileInput && fileInput.files && fileInput.files[0];
    if (!file) {
      resolve(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}

window.addEventListener('DOMContentLoaded', () => {
  init3DBackground();
  initAutoExpandTextareas();
  renderOfficesGrid();
  renderNewsAndEvents();
  updateComplaintsKpiUI();
  renderTransparencyList(0);
  renderUnionManagerList();
  clearAuthInputs();
  init3DTiltCards();
});

function switchPortalRole(role) {
  const isUnion = role === 'union';
  document.getElementById('tab-student').classList.toggle('active', !isUnion);
  document.getElementById('tab-union').classList.toggle('active', isUnion);
  document.getElementById('student-auth-box').classList.toggle('hidden', isUnion);
  document.getElementById('union-auth-box').classList.toggle('hidden', !isUnion);
  document.getElementById('auth-title').textContent = isUnion ? 'دخول أعضاء الاتحاد' : (isSignupMode ? 'إنشاء حساب جديد' : 'تسجيل الدخول');
  document.getElementById('auth-subtitle').textContent = isUnion
    ? 'أدخل بياناتك ورقم القيد والكود الخاص بطلبة الاتحاد للدخول إلى المنصة.'
    : 'أدخل بياناتك للوصول إلى بوابة الاتحاد.';
  clearAuthInputs();
}

function togglePassword(inputId, iconId) {
  const pwd = document.getElementById(inputId);
  const icon = document.getElementById(iconId);
  if (pwd.type === 'password') {
    pwd.type = 'text';
    icon.className = 'fa-regular fa-eye-slash';
  } else {
    pwd.type = 'password';
    icon.className = 'fa-regular fa-eye';
  }
}

function toggleAuthMode() {
  isSignupMode = !isSignupMode;
  document.getElementById('signup-username-group').classList.toggle('hidden', !isSignupMode);
  document.getElementById('student-username').required = isSignupMode;
  document.getElementById('auth-title').textContent = isSignupMode ? 'إنشاء حساب جديد' : 'تسجيل الدخول';
  document.getElementById('auth-submit-btn').textContent = isSignupMode ? 'إنشاء الحساب والدخول' : 'دخول';
  document.getElementById('switch-prompt').textContent = isSignupMode ? 'لديك حساب بالفعل؟' : 'ليس لديك حساب؟';
  document.getElementById('switch-mode-btn').textContent = isSignupMode ? 'تسجيل الدخول' : 'إنشاء حساب';
  clearAuthInputs();
}

document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const fullName = document.getElementById('student-fullname').value.trim();
  const firstName = extractFirstName(fullName);
  const studentId = document.getElementById('student-id').value.trim();
  const email = document.getElementById('student-email').value.trim();
  const password = document.getElementById('student-password').value;

  let username = document.getElementById('student-username').value.trim().toLowerCase();
  const registry = JSON.parse(localStorage.getItem('itfsu_users_registry') || '{}');

  if (isSignupMode) {
    if (!username) {
      showToast('أدخل اسم المستخدم أولاً');
      return;
    }
    if (registry[username]) {
      showToast('اسم المستخدم هذا مستخدم مسبقاً، أدخل اسماً آخر');
      return;
    }
    registry[username] = { fullName, studentId, email };
    localStorage.setItem('itfsu_users_registry', JSON.stringify(registry));
  } else if (!username) {
    username = email.split('@')[0] || firstName;
  }

  const session = { firstName, fullName, studentId, email, role: 'student', username };
  localStorage.setItem('itfsu_active_session', JSON.stringify(session));
  applySessionUI(session);
  playSplashAndEnter(firstName);
});

function handleUnionLogin(e) {
  e.preventDefault();
  const memberName = document.getElementById('union-member-name').value.trim();
  const regNumber = document.getElementById('union-reg-number').value.trim();
  const officeName = document.getElementById('union-office-select').value;
  const code = document.getElementById('union-secret-code').value.trim();

  if (code !== UNION_ACCESS_CODE) {
    showToast('الكود الخاص بطلبة الاتحاد غير صحيح');
    return;
  }

  const firstName = extractFirstName(memberName);
  const session = {
    firstName,
    fullName: memberName,
    regNumber,
    officeName,
    role: 'union'
  };

  localStorage.setItem('itfsu_active_session', JSON.stringify(session));
  applySessionUI(session);
  playSplashAndEnter(firstName);
}

function applySessionUI(session) {
  const isUnion = session.role === 'union';
  document.getElementById('union-panel-nav-link').classList.toggle('hidden', !isUnion);
  const homeStudioBtn = document.getElementById('home-union-studio-btn');
  if (homeStudioBtn) homeStudioBtn.classList.toggle('hidden', !isUnion);
  document.getElementById('role-pill-label').textContent = isUnion
    ? `عضو الاتحاد · ${session.officeName || 'هيئة الاتحاد'}`
    : 'البوابة الرسمية للطلبة';
}

function playSplashAndEnter(firstName) {
  const authScreen = document.getElementById('auth-screen');
  const splash = document.getElementById('splash-transition');
  const splashBox = document.getElementById('splash-logo-box');
  const appShell = document.getElementById('app-shell');

  document.getElementById('welcome-student-name').textContent = firstName;

  authScreen.classList.add('hidden');
  splash.classList.remove('hidden');
  splash.classList.remove('fade-out');
  splashBox.classList.remove('depart-smooth');

  setTimeout(() => {
    splashBox.classList.add('depart-smooth');
    splash.classList.add('fade-out');
  }, 1500);

  setTimeout(() => {
    splash.classList.add('hidden');
    appShell.classList.remove('hidden');
    initAutoExpandTextareas();
    navigateTo('home');
  }, 2150);
}

function logout() {
  localStorage.removeItem('itfsu_active_session');
  clearAuthInputs();
  document.getElementById('union-panel-nav-link').classList.add('hidden');
  const homeStudioBtn = document.getElementById('home-union-studio-btn');
  if (homeStudioBtn) homeStudioBtn.classList.add('hidden');
  document.getElementById('app-shell').classList.add('hidden');
  document.getElementById('auth-screen').classList.remove('hidden');
  showToast('تم تسجيل الخروج بنجاح');
}

/* =========================================================
   3. نشر وحفظ وإدارة محتوى أعضاء الاتحاد (سري بدون أسماء ناشرين)
========================================================= */
async function handleSectionPublish(e, studioType) {
  e.preventDefault();
  const session = JSON.parse(localStorage.getItem('itfsu_active_session') || '{}');
  if (session.role !== 'union') {
    showToast('هذه الواجهة مخصصة لأعضاء الاتحاد فقط');
    return;
  }

  let section = 'news';
  let title = '';
  let datePlace = '';
  let status = 'قيد التنفيذ';
  let content = '';
  let imageData = null;
  let toastMsg = 'تم حفظ ونشر المحتوى بنجاح!';

  if (studioType === 'news-studio') {
    section = document.getElementById('news-sub-type').value;
    title = document.getElementById('news-title').value.trim();
    content = document.getElementById('news-content').value.trim();
    imageData = await readFileAsDataUrl(document.getElementById('news-image'));
    toastMsg = 'تم حفظ ونشر الخبر/الإعلان بنجاح!';
  } else if (studioType === 'events-studio') {
    section = 'events';
    title = document.getElementById('event-title').value.trim();
    datePlace = document.getElementById('event-date-place').value.trim();
    content = document.getElementById('event-content').value.trim();
    imageData = await readFileAsDataUrl(document.getElementById('event-image'));
    toastMsg = 'تم حفظ ونشر النشاط/الفعالية بنجاح!';
  } else if (studioType === 'transparency-studio') {
    section = 'transparency';
    title = document.getElementById('trans-title').value.trim();
    status = document.getElementById('trans-status').value;
    content = document.getElementById('trans-content').value.trim();
    imageData = await readFileAsDataUrl(document.getElementById('trans-image'));
    toastMsg = 'تم حفظ ونشر العنصر في الشفافية والإنجاز بنجاح!';
  }

  const posts = getPublishedPosts();
  posts.unshift({
    id: 'post_' + Date.now(),
    section,
    title,
    datePlace,
    status,
    content,
    imageData,
    createdAt: new Date().toLocaleDateString('ar-LY')
  });

  savePublishedPosts(posts);
  e.target.reset();
  initAutoExpandTextareas();
  renderNewsAndEvents();
  renderTransparencyList(0);
  renderUnionManagerList();
  showToast(toastMsg);
}

function handleComplaintsStatsSubmit(e) {
  e.preventDefault();
  const session = JSON.parse(localStorage.getItem('itfsu_active_session') || '{}');
  if (session.role !== 'union') {
    showToast('هذه الواجهة مخصصة لأعضاء الاتحاد فقط');
    return;
  }

  const totalRaw = document.getElementById('complaints-total-input').value;
  const resolvedRaw = document.getElementById('complaints-resolved-input').value;
  const totalVal = Math.max(Number(totalRaw || 0), 0);
  const resolvedVal = Math.max(Number(resolvedRaw || 0), 0);

  saveComplaintsStats(totalVal, resolvedVal);
  updateComplaintsKpiUI();
  e.target.reset();
  showToast('تم تحديث عدد الشكاوى ونسبة المنجزة في واجهة الشفافية!');
}

function deleteUnionPost(postId) {
  const posts = getPublishedPosts().filter(p => p.id !== postId);
  savePublishedPosts(posts);
  renderNewsAndEvents();
  renderTransparencyList(0);
  renderUnionManagerList();
  showToast('تم حذف المنشور');
}

function renderUnionManagerList() {
  const container = document.getElementById('union-posts-manager-list');
  if (!container) return;
  const posts = getPublishedPosts();

  const sectionLabels = {
    news: 'الأخبار والإعلانات (خبر)',
    announcement: 'الأخبار والإعلانات (إعلان)',
    events: 'الأنشطة والفعاليات',
    transparency: 'الشفافية والإنجاز'
  };

  if (!posts.length) {
    container.innerHTML = `<p class="muted-text">لا توجد عناصر منشورة حالياً.</p>`;
    return;
  }

  container.innerHTML = posts.map(p => `
    <div class="task-row">
      <div class="task-row-main">
        ${p.imageData
          ? `<img src="${p.imageData}" alt="${p.title}" class="manager-thumb" />`
          : `<div class="task-num"><i class="fa-regular fa-file-lines"></i></div>`
        }
        <div>
          <strong>${p.title}</strong>
          <div class="published-meta">
            ${sectionLabels[p.section] || p.section} · ${p.createdAt}
          </div>
          <p class="muted-text" style="margin-top: 4px;">${p.content}</p>
        </div>
      </div>
      <button type="button" class="btn-icon-3d" onclick="deleteUnionPost('${p.id}')" title="حذف المنشور">
        <i class="fa-regular fa-trash-can"></i>
      </button>
    </div>
  `).join('');
}

function renderNewsAndEvents() {
  const posts = getPublishedPosts();
  const newsBox = document.getElementById('news-container');
  const eventsBox = document.getElementById('events-container');

  const newsItems = posts.filter(p => {
    if (currentFilterType === 'all') return p.section === 'news' || p.section === 'announcement';
    return p.section === currentFilterType;
  });

  if (!newsItems.length) {
    newsBox.innerHTML = `
      <div class="empty-state-box">
        <h3>لا توجد عناصر لعرضها حالياً</h3>
        <p class="muted-text">سيتم نشر الأخبار والإعلانات هنا عند إضافتها.</p>
      </div>
    `;
  } else {
    newsBox.innerHTML = `<div class="published-cards-stack">${newsItems.map(item => `
      <div class="glass-card tilt-card">
        <div class="published-card-top">
          <span class="status-badge ${item.section === 'announcement' ? 'gold' : 'blue'}">
            ${item.section === 'announcement' ? 'إعلان رسمي' : 'خبر'}
          </span>
          <span class="published-meta">${item.createdAt}</span>
        </div>
        <h3>${item.title}</h3>
        <p class="body-text" style="margin-top:10px;">${item.content}</p>
        ${item.imageData ? `<img src="${item.imageData}" alt="${item.title}" class="published-post-image" />` : ''}
      </div>
    `).join('')}</div>`;
  }

  const eventItems = posts.filter(p => p.section === 'events');
  if (!eventItems.length) {
    eventsBox.innerHTML = `
      <div class="empty-state-box">
        <h3>لا توجد أنشطة أو فعاليات حالياً</h3>
        <p class="muted-text">ستُنشر الأنشطة والفعاليات القادمة هنا عند إضافتها.</p>
      </div>
    `;
  } else {
    eventsBox.innerHTML = `<div class="published-cards-stack">${eventItems.map(item => `
      <div class="glass-card tilt-card">
        <div class="published-card-top">
          <span class="status-badge gold">نشاط / فعالية</span>
          <span class="published-meta">${item.datePlace || item.createdAt}</span>
        </div>
        <h3>${item.title}</h3>
        <p class="body-text" style="margin-top:10px;">${item.content}</p>
        ${item.imageData ? `<img src="${item.imageData}" alt="${item.title}" class="published-post-image" />` : ''}
      </div>
    `).join('')}</div>`;
  }

  init3DTiltCards();
}

function filterNews(type, btn) {
  currentFilterType = type;
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  renderNewsAndEvents();
}

/* =========================================================
   4. التنقل الموحد بين جميع الصفحات والروابط
========================================================= */
function navigateTo(pageId) {
  document.querySelectorAll('.page-view').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(link => {
    link.classList.remove('active');
    const linkPage = link.getAttribute('data-page');
    const insideDepartments = [
      'departments', 'offices', 'office-detail', 'office-members',
      'complaint-form', 'news', 'events', 'transparency'
    ].includes(pageId);

    if (linkPage === pageId || (linkPage === 'departments' && insideDepartments)) {
      link.classList.add('active');
    }
  });

  document.getElementById('nav-links').classList.remove('open');
  initAutoExpandTextareas();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileNav() {
  document.getElementById('nav-links').classList.toggle('open');
}

function toggleTheme() {
  const html = document.documentElement;
  const icon = document.getElementById('theme-icon');
  const current = html.getAttribute('data-theme');
  if (current === 'dark') {
    html.setAttribute('data-theme', 'light');
    icon.className = 'fa-solid fa-moon';
  } else {
    html.setAttribute('data-theme', 'dark');
    icon.className = 'fa-solid fa-sun';
  }
}

/* =========================================================
   5. توليد بطاقات المكاتب، التفاصيل، والأعضاء
========================================================= */
function renderOfficesGrid() {
  const grid = document.getElementById('offices-grid');
  grid.innerHTML = OFFICES_DATA.map(office => `
    <div class="glass-card office-card tilt-card clickable" onclick="openOfficeDetail('${office.id}')">
      <div>
        <div class="office-card-top">
          <div class="icon-box-gold"><i class="${office.icon}"></i></div>
          <span class="en-sub">${office.en}</span>
        </div>
        <h3>${office.title}</h3>
        <p class="muted-text" style="margin-top: 8px;">${office.shortDesc}</p>
      </div>
      <div class="discover-link">
        <span>اكتشف المكتب</span>
        <i class="fa-solid fa-arrow-left"></i>
      </div>
    </div>
  `).join('');
}

function openOfficeDetail(officeId) {
  const office = OFFICES_DATA.find(o => o.id === officeId);
  if (!office) return;

  const tasksHtml = office.tasks.map((task, idx) => `
    <div class="task-row">
      <div class="task-row-main">
        <div class="task-num">${idx + 1}</div>
        <div>
          <strong>${task.title}</strong>
          ${task.sub ? `<p class="muted-text" style="margin-top: 4px;">${task.sub}</p>` : ''}
        </div>
      </div>
    </div>
  `).join('');

  let extraHtml = '';

  if (office.extraSection === 'students-contact') {
    extraHtml = `
      <div style="margin-top: 24px;">
        <h3 class="mb-16">التواصل مع مكتب شؤون الطلبة</h3>
        <div class="two-col-grid">
          <div class="glass-card tilt-card">
            <h4>شؤون الطالبات</h4>
            <p class="muted-text mb-16">مساحة مخصصة للطالبات لإرسال الشكاوى والاستفسارات ومتابعة الموضوعات المتعلقة بهن.</p>
            <button class="btn-gold-3d full-width" onclick="openComplaintForm('female')">
              <i class="fa-regular fa-comment-dots"></i>
              <span>التواصل مع شؤون الطالبات</span>
            </button>
          </div>
          <div class="glass-card tilt-card">
            <h4>شؤون الطلاب</h4>
            <p class="muted-text mb-16">مساحة مخصصة للطلاب لإرسال الشكاوى والاستفسارات ومتابعة الموضوعات المتعلقة بهم.</p>
            <button class="btn-gold-3d full-width" onclick="openComplaintForm('male')">
              <i class="fa-regular fa-comment-dots"></i>
              <span>التواصل مع شؤون الطلاب</span>
            </button>
          </div>
        </div>
      </div>
    `;
  } else if (office.extraSection === 'tech-projects') {
    extraHtml = `
      <div class="glass-card tilt-card" style="margin-top: 22px;">
        <h3>مشاريع الطلبة</h3>
        <p class="muted-text mb-16">هل لديك مشروع تقني أو فكرة مبتكرة؟ شارك مشروعك مع مكتب التقنية والابتكار، وسيتولى المكتب مراجعة طلبك ومتابعة حالته.</p>
        <form onsubmit="handleSimpleFormSubmit(event, 'تم إرسال مشروعك بنجاح إلى مكتب التقنية والابتكار!')">
          <div class="input-group">
            <label>اسم المشروع</label>
            <div class="input-box"><input type="text" placeholder="أدخل اسم المشروع" required /></div>
          </div>
          <div class="input-group">
            <label>فكرة المشروع</label>
            <div class="input-box textarea-box"><textarea class="auto-expand-textarea" rows="3" placeholder="أدخل فكرة المشروع" required></textarea></div>
          </div>
          <div class="input-group">
            <label>رقم الهاتف أو اسم المستخدم على تيليجرام</label>
            <div class="input-box"><input type="text" placeholder="أدخل رقم الهاتف أو حساب تيليجرام" required /></div>
          </div>
          <button type="submit" class="btn-gold-3d">إرسال المشروع</button>
        </form>
        <div class="privacy-note-bar">
          بيانات المشروع خاصة، ولا تظهر للزوار أو الطلبة الآخرين. يتم الاطلاع عليها من قبل إدارة المكتب المختصة فقط.
        </div>
      </div>
    `;
  } else if (office.extraSection === 'activities-initiative') {
    extraHtml = `
      <div class="glass-card tilt-card" style="margin-top: 22px;">
        <h3>عندك مبادرة أو مسابقة تفيد الجامعة والكلية؟</h3>
        <p class="muted-text mb-16">شاركنا فكرتك، فقد تكون بداية نشاط جديد يضيف تجربة مميزة لطلبة الكلية.</p>
        <form onsubmit="handleSimpleFormSubmit(event, 'تم إرسال مبادرتك إلى مكتب النشاط بنجاح!')">
          <div class="input-group">
            <label>تفاصيل المبادرة أو الفكرة</label>
            <div class="input-box textarea-box"><textarea class="auto-expand-textarea" rows="3" placeholder="أدخل تفاصيل المبادرة أو الفكرة" required></textarea></div>
            <span class="muted-text" style="font-size: 0.8rem;">يرجى كتابة تفاصيل واضحة عن المبادرة حتى يتمكن مكتب النشاط من مراجعتها.</span>
          </div>
          <div class="input-group">
            <label>رقم الهاتف أو اسم المستخدم على تيليجرام</label>
            <div class="input-box"><input type="text" placeholder="أدخل رقم الهاتف أو حساب تيليجرام" required /></div>
          </div>
          <button type="submit" class="btn-gold-3d">إرسال المبادرة إلى مكتب النشاط</button>
        </form>
      </div>
    `;
  }

  document.getElementById('office-detail-container').innerHTML = `
    <div class="glass-card tilt-card mb-24">
      <div class="office-hero-box">
        <div class="icon-box-gold"><i class="${office.icon}"></i></div>
        <div>
          <h1>${office.title}</h1>
          <span class="en-sub">${office.en}</span>
          <div class="gold-underline"></div>
          <p class="body-text">${office.fullDesc}</p>
        </div>
      </div>
    </div>

    <div class="glass-card tilt-card">
      <h2>اختصاصات المكتب</h2>
      <p class="muted-text">المهام والمسؤوليات التي يتولاها ${office.title}</p>
      <div class="tasks-list">${tasksHtml}</div>
    </div>

    ${extraHtml}

    <div class="bottom-nav-buttons">
      <button class="btn-gold-3d" onclick="openOfficeMembers('${office.id}')">
        <i class="fa-solid fa-users"></i>
        <span>أعضاء هذا المكتب</span>
      </button>
      <button class="btn-outline-3d" onclick="navigateTo('offices')">
        <span>العودة إلى المكاتب والخدمات</span>
      </button>
    </div>
  `;

  navigateTo('office-detail');
  init3DTiltCards();
}

function openOfficeMembers(officeId) {
  const office = OFFICES_DATA.find(o => o.id === officeId);
  if (!office) return;

  document.getElementById('members-office-title').textContent = `أعضاء ${office.title}`;

  const leaderCardHtml = office.leaderName
    ? `
      <div class="member-slot-card director filled">
        <div class="avatar-placeholder"><i class="fa-solid fa-user-tie"></i></div>
        <div>
          <h4>${office.leaderName}</h4>
          <span class="gold-text" style="font-size: 0.85rem; font-weight: 700;">${office.leaderRole}</span>
        </div>
      </div>
    `
    : '';

  const filledMembersHtml = office.members.length
    ? `
      <div class="glass-card tilt-card">
        <h3 class="mb-16">أعضاء المكتب</h3>
        <div class="three-col-grid">
          ${office.members.map(name => `
            <div class="member-slot-card filled">
              <div class="avatar-placeholder"><i class="fa-solid fa-user-check"></i></div>
              <div>
                <h4>${name}</h4>
                <span class="gold-text" style="font-size: 0.82rem; font-weight: 700;">عضو مكتب</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `
    : '';

  const managementHtml = leaderCardHtml
    ? `
      <div class="glass-card tilt-card mb-24">
        <span class="pill-gold">إدارة المكتب</span>
        <h3 class="mb-16">${office.leaderRole}</h3>
        ${leaderCardHtml}
      </div>
    `
    : '';

  document.getElementById('members-content-area').innerHTML = `${managementHtml}${filledMembersHtml}`;

  document.getElementById('back-to-office-link').onclick = () => openOfficeDetail(officeId);
  document.getElementById('members-back-office-btn').onclick = () => openOfficeDetail(officeId);

  navigateTo('office-members');
  init3DTiltCards();
}

function openComplaintForm(gender) {
  const isFemale = gender === 'female';
  document.getElementById('complaint-page-title').textContent = isFemale ? 'شؤون الطالبات' : 'شؤون الطلاب';
  document.getElementById('complaint-page-desc').textContent = isFemale
    ? 'مساحة مخصصة لاستقبال شكاوى الطالبات واستفساراتهن، ومتابعة المطالب والقضايا الطلابية بسرية واهتمام.'
    : 'مساحة مخصصة لاستقبال شكاوى الطلاب واستفساراتهم، ومتابعة المطالب والقضايا الطلابية بسرية واهتمام.';

  document.getElementById('complaint-lead-box').innerHTML = isFemale
    ? `
      <span class="pill-gold">إدارة شؤون الطالبات</span>
      <div class="member-slot-card director filled">
        <div class="avatar-placeholder"><i class="fa-solid fa-user-tie"></i></div>
        <div>
          <h4>${FEMALE_AFFAIRS_LEADER}</h4>
          <span class="gold-text" style="font-size: 0.85rem; font-weight: 700;">مديرة شؤون الطالبات</span>
        </div>
      </div>
    `
    : `
      <span class="pill-gold">إدارة شؤون الطلاب</span>
      <div class="member-slot-card director filled">
        <div class="avatar-placeholder"><i class="fa-solid fa-user-tie"></i></div>
        <div>
          <h4>محمد امحمد ابوغالية</h4>
          <span class="gold-text" style="font-size: 0.85rem; font-weight: 700;">مدير مكتب شؤون الطلبة</span>
        </div>
      </div>
    `;

  navigateTo('complaint-form');
  init3DTiltCards();
}

function handleComplaintSubmit(e) {
  e.preventDefault();
  const stats = getComplaintsStats();
  const nextTotal = Number(stats.total || 0) + 1;
  const nextResolved = Number(stats.resolved || 0);
  saveComplaintsStats(nextTotal, nextResolved);
  updateComplaintsKpiUI();
  e.target.reset();
  initAutoExpandTextareas();
  showToast('تم إرسال الشكوى بنجاح إلى مكتب شؤون الطلبة.');
}

function handleSimpleFormSubmit(e, msg) {
  e.preventDefault();
  e.target.reset();
  initAutoExpandTextareas();
  showToast(msg);
}

/* =========================================================
   6. واجهة الشفافية والإنجاز (نظيفة وجاهزة للإضافة)
========================================================= */
function renderTransparencyList(activeIndex = 0) {
  updateComplaintsKpiUI();
  const items = getTransparencyItems();
  const listEl = document.getElementById('transparency-list');
  const detailCard = document.getElementById('transparency-detail-card');

  if (!items.length) {
    listEl.innerHTML = '';
    if (detailCard) {
      detailCard.innerHTML = `
        <div class="empty-state-box" style="border:none; padding:24px 8px;">
          <h3>واجهة الشفافية والإنجاز جاهزة</h3>
          <p class="muted-text">لا توجد مبادرات أو إنجازات مضافة بعد. يمكن إضافة العناصر من لوحة النشر.</p>
        </div>
      `;
    }
    return;
  }

  const safeIndex = Math.min(Math.max(activeIndex, 0), items.length - 1);
  selectedTransparencyIndex = safeIndex;

  listEl.innerHTML = items.map((item, idx) => `
    <div class="trans-item-card ${idx === safeIndex ? 'active' : ''}" onclick="selectTransparencyItem(${idx})">
      <strong>${item.title}</strong>
      <span class="status-badge ${item.badgeClass}">${item.status}</span>
    </div>
  `).join('');

  selectTransparencyItem(safeIndex, false);
}

function selectTransparencyItem(idx, rerenderList = true) {
  const items = getTransparencyItems();
  const item = items[idx];
  const detailCard = document.getElementById('transparency-detail-card');
  if (!item || !detailCard) return;

  selectedTransparencyIndex = idx;

  if (rerenderList) {
    document.querySelectorAll('.trans-item-card').forEach((card, i) => {
      card.classList.toggle('active', i === idx);
    });
  }

  const steps = ['الاستلام', 'المراجعة', 'قيد التنفيذ', 'الإنجاز'];
  const stepperHtml = steps.map((label, sIdx) => {
    const stepNum = sIdx + 1;
    const isDone = stepNum <= item.step;
    return `
      <div class="step-node ${isDone ? 'done' : ''}">
        <div class="step-circle">${isDone ? '<i class="fa-solid fa-check"></i>' : stepNum}</div>
        <span>${label}</span>
      </div>
    `;
  }).join('');

  detailCard.innerHTML = `
    <div class="trans-detail-head">
      <h2>${item.title}</h2>
      <span class="status-badge ${item.badgeClass}">${item.status}</span>
    </div>
    <div class="stepper-4">${stepperHtml}</div>
    ${item.imageData ? `<div style="margin-bottom:16px;"><img src="${item.imageData}" alt="${item.title}" class="published-post-image" /></div>` : ''}
    <div class="card-divider"></div>
    <p class="body-text">${item.desc}</p>
  `;
}

/* =========================================================
   7. خلفية النجوم والغبار الذهبي 3D + تحريك البطاقات
========================================================= */
function init3DBackground() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = Array.from({ length: 65 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    z: Math.random() * 2 + 0.5,
    size: Math.random() * 2.1 + 0.8,
    speedY: -(Math.random() * 0.35 + 0.1),
    speedX: (Math.random() - 0.5) * 0.25,
    isStar: Math.random() > 0.72,
    alpha: Math.random() * 0.65 + 0.2
  }));

  function drawStar(cx, cy, spikes, outerR, innerR, color) {
    let rot = (Math.PI / 2) * 3;
    let step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
      rot += step;
      ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
      rot += step;
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';

    particles.forEach(p => {
      p.y += p.speedY * p.z;
      p.x += p.speedX;
      if (p.y < -10) p.y = height + 10;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      const color = isLight
        ? `rgba(184, 131, 24, ${p.alpha})`
        : `rgba(245, 210, 110, ${p.alpha})`;

      if (p.isStar) {
        drawStar(p.x, p.y, 4, p.size * 2.2, p.size * 0.8, color);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
    });

    requestAnimationFrame(animate);
  }
  animate();
}

function init3DTiltCards() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.onmousemove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / rect.height) * -5;
      const rotateY = ((x - rect.width / 2) / rect.width) * 5;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    };
    card.onmouseleave = () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
    };
  });
}

function showToast(message) {
  const toast = document.getElementById('toast-box');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}