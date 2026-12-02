const GITHUB_USERNAME = 'RF-Akira';
const PROFILE_DRIVE_ID = '1QzL9iLncni1UEVhb8IFa6SLs_IsHY2Sx';
const LOGO_DRIVE_ID = '16BWXvsJikBJ_bDrdivsc98CIG6aeFedd';

const PROFILE_IMAGE_SOURCES = [
  `https://lh3.googleusercontent.com/d/${PROFILE_DRIVE_ID}=w800`,
  `https://drive.google.com/thumbnail?id=${PROFILE_DRIVE_ID}&sz=w800`,
  'assets/profil.jpeg'
];

const LOGO_IMAGE_SOURCES = [
  `https://lh3.googleusercontent.com/d/${LOGO_DRIVE_ID}=w200`,
  `https://drive.google.com/thumbnail?id=${LOGO_DRIVE_ID}&sz=w200`
];

const ICONS = {
  briefcase:
    '<svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M2 12h20"/></svg>',
  portal:
    '<svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M8 15h4"/></svg>',
  groups:
    '<svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  bag:
    '<svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
  clinic:
    '<svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>'
};

const BASE_PROJECTS = [
  {
    id: 'hr-system',
    number: '01',
    title: 'HR System',
    category: 'desktop',
    categoryBadge: 'MANAJEMEN SDM',
    categoryLabel: 'Desktop',
    accent: 'blue',
    icon: 'briefcase',
    aliases: ['hrsystem', 'humanresourcemanagementsystem', 'hrmanagement'],
    summary:
      'Aplikasi desktop Windows untuk mencatat data karyawan, absensi, pengajuan cuti, kasbon, lembur, dan reimbursement.',
    highlights: [
      'Memisahkan tampilan Dashboard Admin dan Dashboard Pegawai di Windows WPF.',
      'Menyediakan formulir cuti, kasbon, lembur, reimbursement, dan penampil foto.',
      'Menyimpan data ke MySQL dengan hashing kata sandi BCrypt dan integrasi OpenCvSharp4.'
    ],
    technologies: ['C#', '.NET 10 WPF', 'MySQL', 'MaterialDesignThemes'],
    status: 'REPO GITHUB',
    repoUrl: 'https://github.com/RF-Akira/HRSystem',
    language: 'C#',
    stars: 0,
    forks: 0
  },
  {
    id: 'portal-magang',
    number: '02',
    title: 'Portal Magang',
    category: 'web',
    categoryBadge: 'PORTAL MAGANG',
    categoryLabel: 'Web',
    accent: 'mint',
    icon: 'portal',
    aliases: ['tugasportalmagangpengembanganweb', 'portalmagang', 'magang'],
    summary:
      'Website lowongan magang tempat mahasiswa mencari posisi, mengirim lamaran beserta berkas, dan memantau status lamaran.',
    highlights: [
      'Mendukung registrasi, login, reset kata sandi, dan pembaruan profil dengan unggah berkas.',
      'Menampilkan daftar lowongan, halaman detail magang, dan riwayat lamaran pelamar.',
      'Menyediakan panel admin untuk menambah lowongan dan meninjau pelamar masuk.'
    ],
    technologies: ['Node.js', 'Express', 'EJS', 'MySQL'],
    status: 'REPO GITHUB',
    repoUrl: 'https://github.com/RF-Akira/TugasPortalMagangPengembanganWeb',
    language: 'EJS',
    stars: 0,
    forks: 0
  },
  {
    id: 'uas-employee',
    number: '03',
    title: 'UAS Employee',
    category: 'web',
    categoryBadge: 'PENDATAAN CUTI',
    categoryLabel: 'Web',
    accent: 'violet',
    icon: 'groups',
    aliases: ['uasemployeesystem', 'uasemployee', 'employee'],
    summary:
      'Aplikasi web pengelolaan cuti karyawan berbasis Express dan MySQL dengan login JWT, hak akses per peran, audit trail, dan soft delete.',
    highlights: [
      'Membatasi akses fitur sesuai peran admin dan manajer menggunakan token JWT.',
      'Mencatat riwayat perubahan data (audit trail) dan memakai soft delete agar data tidak hilang permanen.',
      'Mengelola tambah, ubah, dan pantau pengajuan cuti melalui halaman EJS dan Sequelize.'
    ],
    technologies: ['Node.js', 'Express', 'Sequelize', 'JWT'],
    status: 'REPO GITHUB',
    repoUrl: 'https://github.com/RF-Akira/uas_employee_system',
    language: 'EJS',
    stars: 0,
    forks: 0
  },
  {
    id: 'klassy-marketplace',
    number: '04',
    title: 'Klassy Marketplace',
    category: 'web',
    categoryBadge: 'TOKO PRELOVED',
    categoryLabel: 'Web',
    accent: 'maroon',
    icon: 'bag',
    aliases: [],
    summary:
      'Prototipe web jual beli barang preloved dengan halaman masuk akun, katalog barang, keranjang belanja, dan alur checkout.',
    highlights: [
      'Menyimpan data akun sederhana dan isi keranjang belanja di LocalStorage browser.',
      'Menghitung ringkasan keranjang dan menampilkan tahapan checkout di sisi klien.',
      'Dibangun dengan komponen React dan Tailwind CSS agar tetap rapi di layar HP.'
    ],
    technologies: ['React', 'Tailwind CSS', 'LocalStorage'],
    status: 'PROYEK PRIBADI',
    repoUrl: '',
    language: 'JavaScript',
    stars: 0,
    forks: 0
  },
  {
    id: 'simklin-mednest',
    number: '05',
    title: 'SIMKLIN MedNest',
    category: 'desktop',
    categoryBadge: 'MANAJEMEN KLINIK',
    categoryLabel: 'Desktop',
    accent: 'blue',
    icon: 'clinic',
    aliases: [],
    summary:
      'Aplikasi desktop klinik untuk mencatat data pasien, rekam medis, dan arus kas harian dengan database lokal SQLite.',
    highlights: [
      'Menyimpan identitas pasien dan catatan pemeriksaan medis dalam satu aplikasi.',
      'Mencatat transaksi pemasukan dan pengeluaran harian klinik.',
      'Berjalan lokal tanpa server tambahan memakai JavaFX dan SQLite.'
    ],
    technologies: ['Java', 'JavaFX', 'SQLite'],
    status: 'PROYEK PRIBADI',
    repoUrl: '',
    language: 'Java',
    stars: 0,
    forks: 0
  }
];

const state = {
  projects: BASE_PROJECTS.map((item) => ({ ...item, technologies: [...item.technologies] })),
  filter: 'all',
  query: '',
  lastTrigger: null,
  githubSynced: false
};

function attachSmartImage(imgEl, fallbackEl, sources) {
  if (!imgEl || !fallbackEl) return;
  let index = 0;

  function tryNext() {
    index += 1;
    if (index < sources.length) {
      imgEl.src = sources[index];
    } else {
      imgEl.hidden = true;
      fallbackEl.hidden = false;
    }
  }

  imgEl.addEventListener('error', tryNext);
  if (imgEl.complete && imgEl.naturalWidth === 0) {
    tryNext();
  }
}

function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;
  const label = toggleBtn.querySelector('.theme-label');

  function syncThemeUI(theme) {
    const isLight = theme === 'light';
    document.documentElement.setAttribute('data-theme', theme);
    toggleBtn.setAttribute('aria-pressed', String(isLight));
    toggleBtn.setAttribute('aria-label', isLight ? 'Aktifkan tema gelap' : 'Aktifkan tema terang');
    if (label) {
      label.textContent = isLight ? 'Gelap' : 'Terang';
    }
  }

  const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  syncThemeUI(current);

  toggleBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    syncThemeUI(next);
    try {
      localStorage.setItem('rf-theme', next);
    } catch (err) {
      // Ignore storage errors in restricted browsing modes.
    }
  });
}

function initMobileMenu() {
  const menuBtn = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (!menuBtn || !mobileNav) return;

  function closeMenu(returnFocus) {
    menuBtn.setAttribute('aria-expanded', 'false');
    mobileNav.hidden = true;
    if (returnFocus) menuBtn.focus();
  }

  menuBtn.addEventListener('click', () => {
    const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!isOpen));
    mobileNav.hidden = isOpen;
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileNav.hidden) {
      closeMenu(true);
    }
  });
}

function initProfileParallax() {
  const card = document.getElementById('profile-visual');
  const orbit = document.getElementById('avatar-orbit');
  const dot = document.getElementById('visual-dot');
  if (!card || !orbit || !dot) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  card.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const rect = card.getBoundingClientRect();
    const x = Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5));
    const y = Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5));
    orbit.style.transform = `translate3d(${(x * 20).toFixed(1)}px, ${(y * 16).toFixed(1)}px, 0)`;
    dot.style.transform = `translate3d(${(x * 6).toFixed(1)}px, ${(y * 5).toFixed(1)}px, 0)`;
  });

  card.addEventListener('pointerleave', () => {
    orbit.style.transform = 'translate3d(0, 0, 0)';
    dot.style.transform = 'translate3d(0, 0, 0)';
  });
}

function initActiveNavObserver() {
  const navLinks = document.querySelectorAll('.nav-link[data-nav]');
  const sections = ['profil', 'keahlian', 'portofolio', 'tentang']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  if (navLinks.length === 0 || sections.length === 0 || typeof IntersectionObserver === 'undefined') return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.dataset.nav === activeId);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

function normalizeRepoName(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

async function syncGitHubProjects(showSpinner) {
  const loadingBox = document.getElementById('projects-loading');
  const errorBox = document.getElementById('projects-error');
  const errorReason = document.getElementById('error-reason');
  const syncBtn = document.getElementById('sync-github');

  if (showSpinner && loadingBox) loadingBox.hidden = false;
  if (errorBox) errorBox.hidden = true;
  if (syncBtn) syncBtn.disabled = true;

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
      { headers: { Accept: 'application/vnd.github+json' } }
    );

    if (!response.ok) {
      throw new Error(`GitHub API mengembalikan status ${response.status}.`);
    }

    const repos = await response.json();
    const publicRepos = Array.isArray(repos)
      ? repos.filter((repo) => !repo.fork && !repo.archived)
      : [];

    state.projects = BASE_PROJECTS.map((base) => {
      const match = publicRepos.find((repo) => {
        const normalized = normalizeRepoName(repo.name);
        return base.aliases.some((alias) => normalized === alias || normalized.includes(alias));
      });

      if (!match) {
        return { ...base, technologies: [...base.technologies] };
      }

      const topics = Array.isArray(match.topics)
        ? match.topics.filter(Boolean).slice(0, 2)
        : [];
      const mergedTech = Array.from(new Set([...base.technologies, ...topics]));

      return {
        ...base,
        technologies: mergedTech,
        status: 'REPO GITHUB',
        repoUrl: match.html_url || base.repoUrl,
        language: match.language || base.language,
        stars: Number(match.stargazers_count) || 0,
        forks: Number(match.forks_count) || 0
      };
    });

    state.githubSynced = true;
  } catch (err) {
    state.githubSynced = false;
    if (showSpinner && errorBox && errorReason) {
      errorReason.textContent =
        'Koneksi ke GitHub API sedang bermasalah, jadi halaman ini menampilkan data cadangan lokal.';
      errorBox.hidden = false;
    }
  } finally {
    if (loadingBox) loadingBox.hidden = true;
    if (syncBtn) syncBtn.disabled = false;
    renderProjects();
  }
}

function updateCategoryCounts() {
  const counts = {
    all: state.projects.length,
    web: state.projects.filter((item) => item.category === 'web').length,
    desktop: state.projects.filter((item) => item.category === 'desktop').length
  };

  Object.entries(counts).forEach(([key, value]) => {
    const el = document.querySelector(`[data-count="${key}"]`);
    if (el) el.textContent = String(value);
  });
}

function buildProjectCard(project) {
  const article = document.createElement('article');
  article.className = 'project-card';
  article.dataset.accent = project.accent;

  const topRow = document.createElement('div');
  topRow.className = 'card-top-row';

  const number = document.createElement('span');
  number.className = 'card-number';
  number.textContent = project.number;

  const arrow = document.createElement('span');
  arrow.className = 'card-arrow';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.innerHTML = '&#8599;';

  topRow.append(number, arrow);

  const visualBox = document.createElement('div');
  visualBox.className = 'card-visual-box';

  const iconWrap = document.createElement('span');
  iconWrap.className = 'card-visual-icon';
  iconWrap.innerHTML = ICONS[project.icon] || ICONS.portal;

  const statusChip = document.createElement('span');
  statusChip.className = 'card-status-chip';
  statusChip.textContent = project.status;

  visualBox.append(iconWrap, statusChip);

  const category = document.createElement('p');
  category.className = 'card-category';
  category.textContent = `${project.categoryBadge} / ${project.categoryLabel.toUpperCase()}`;

  const title = document.createElement('h3');
  title.className = 'card-title';
  title.textContent = project.title;

  const desc = document.createElement('p');
  desc.className = 'card-desc';
  desc.textContent = project.summary;

  const stats = document.createElement('div');
  stats.className = 'card-stats';
  stats.innerHTML = project.repoUrl
    ? `<span class="stat-item"><span class="stat-star" aria-hidden="true">&#9733;</span> ${project.stars} stars</span>` +
      `<span class="stat-item">${project.forks} forks</span>` +
      `<span class="stat-item">${project.language}</span>`
    : `<span class="stat-item">${project.language}</span><span class="stat-item">Proyek pribadi</span>`;

  const tags = document.createElement('ul');
  tags.className = 'tag-list';
  tags.setAttribute('aria-label', `Teknologi pada ${project.title}`);
  project.technologies.slice(0, 4).forEach((tech) => {
    const li = document.createElement('li');
    li.textContent = tech;
    tags.appendChild(li);
  });

  const actions = document.createElement('div');
  actions.className = 'card-actions';

  const detailBtn = document.createElement('button');
  detailBtn.type = 'button';
  detailBtn.className = 'btn btn-outline';
  detailBtn.textContent = 'Lihat detail';
  detailBtn.addEventListener('click', () => openProjectDialog(project, detailBtn));
  actions.appendChild(detailBtn);

  if (project.repoUrl) {
    const repoLink = document.createElement('a');
    repoLink.href = project.repoUrl;
    repoLink.className = 'card-repo-link';
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.innerHTML = 'Buka repo <span aria-hidden="true">&#8599;</span>';
    actions.appendChild(repoLink);
  } else {
    const label = document.createElement('span');
    label.className = 'card-private-label';
    label.textContent = 'Repositori pribadi';
    actions.appendChild(label);
  }

  article.append(topRow, visualBox, category, title, desc, stats, tags, actions);
  return article;
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  const statusEl = document.getElementById('projects-status');
  const emptyBox = document.getElementById('projects-empty');
  const emptyReason = document.getElementById('empty-reason');
  if (!grid || !statusEl || !emptyBox || !emptyReason) return;

  const query = state.query.trim().toLowerCase();
  const filtered = state.projects.filter((project) => {
    const matchesCat = state.filter === 'all' || project.category === state.filter;
    if (!matchesCat) return false;
    if (!query) return true;

    const haystack = [
      project.title,
      project.summary,
      project.categoryBadge,
      project.categoryLabel,
      project.language,
      project.technologies.join(' ')
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });

  grid.innerHTML = '';

  const names = { all: 'Semua', web: 'Web', desktop: 'Desktop' };

  if (filtered.length === 0) {
    emptyBox.hidden = false;
    emptyReason.textContent = query
      ? `Tidak ada proyek pada kategori ${names[state.filter]} yang cocok dengan "${state.query.trim()}".`
      : `Belum ada proyek pada kategori ${names[state.filter]}.`;
    statusEl.textContent = `Menampilkan 0 dari ${state.projects.length} proyek.`;
    return;
  }

  emptyBox.hidden = true;
  filtered.forEach((project) => grid.appendChild(buildProjectCard(project)));

  const queryNote = query ? ` untuk kata kunci "${state.query.trim()}"` : '';
  const syncNote = state.githubSynced ? ' (tersinkron dengan GitHub)' : '';
  statusEl.textContent = `Menampilkan ${filtered.length} dari ${state.projects.length} proyek (${names[state.filter]}${queryNote})${syncNote}.`;
}

function initProjectControls() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('project-search');
  const clearBtn = document.getElementById('clear-search');
  const resetBtn = document.getElementById('reset-filters');
  const syncBtn = document.getElementById('sync-github');
  const retryBtn = document.getElementById('retry-github');

  function syncButtons() {
    filterButtons.forEach((btn) => {
      const active = btn.dataset.filter === state.filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter || 'all';
      syncButtons();
      renderProjects();
    });
  });

  if (searchInput && clearBtn) {
    searchInput.addEventListener('input', () => {
      state.query = searchInput.value;
      clearBtn.hidden = state.query.length === 0;
      renderProjects();
    });

    clearBtn.addEventListener('click', () => {
      state.query = '';
      searchInput.value = '';
      clearBtn.hidden = true;
      renderProjects();
      searchInput.focus();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.filter = 'all';
      state.query = '';
      if (searchInput) searchInput.value = '';
      if (clearBtn) clearBtn.hidden = true;
      syncButtons();
      renderProjects();
    });
  }

  syncBtn?.addEventListener('click', () => syncGitHubProjects(true));
  retryBtn?.addEventListener('click', () => syncGitHubProjects(true));

  updateCategoryCounts();
  renderProjects();
  syncGitHubProjects(false);
}

function openProjectDialog(project, triggerEl) {
  const dialog = document.getElementById('project-dialog');
  if (!dialog) return;

  state.lastTrigger = triggerEl;

  const accentVar =
    project.accent === 'mint'
      ? 'var(--mint)'
      : project.accent === 'violet'
      ? 'var(--violet)'
      : project.accent === 'maroon'
      ? 'var(--maroon)'
      : 'var(--blue)';

  const iconBox = document.getElementById('dialog-icon-box');
  iconBox.innerHTML = ICONS[project.icon] || ICONS.portal;
  iconBox.style.color = accentVar;
  iconBox.style.borderColor = accentVar;

  const statusEl = document.getElementById('dialog-status');
  statusEl.textContent = `${project.number} / ${project.status}`;
  statusEl.style.color = accentVar;

  document.getElementById('dialog-title').textContent = project.title;
  document.getElementById('dialog-summary').textContent = project.summary;

  const statsEl = document.getElementById('dialog-stats');
  statsEl.innerHTML = project.repoUrl
    ? `<span>&#9733; ${project.stars} stars</span><span>${project.forks} forks</span><span>Bahasa: ${project.language}</span>`
    : `<span>Bahasa: ${project.language}</span><span>Kategori: ${project.categoryLabel}</span>`;

  const highlightsEl = document.getElementById('dialog-highlights');
  highlightsEl.innerHTML = '';
  project.highlights.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    highlightsEl.appendChild(li);
  });

  const stackEl = document.getElementById('dialog-stack');
  stackEl.innerHTML = '';
  project.technologies.forEach((tech) => {
    const li = document.createElement('li');
    li.textContent = tech;
    stackEl.appendChild(li);
  });

  const repoNote = document.getElementById('dialog-repo-note');
  const repoLink = document.getElementById('dialog-repo-link');

  if (project.repoUrl) {
    repoNote.textContent =
      'Data repositori, bahasa pemrograman, jumlah bintang, dan fork ditarik dari akun GitHub RF-Akira.';
    repoLink.href = project.repoUrl;
    repoLink.hidden = false;
  } else {
    repoNote.textContent =
      'Kode sumber proyek ini belum saya buka ke publik di GitHub.';
    repoLink.removeAttribute('href');
    repoLink.hidden = true;
  }

  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
}

function initProjectDialog() {
  const dialog = document.getElementById('project-dialog');
  const closeTop = document.getElementById('dialog-close');
  const closeBottom = document.getElementById('dialog-close-bottom');
  if (!dialog) return;

  function closeDialog() {
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
      if (state.lastTrigger) state.lastTrigger.focus();
    }
  }

  closeTop?.addEventListener('click', closeDialog);
  closeBottom?.addEventListener('click', closeDialog);

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });

  dialog.addEventListener('close', () => {
    if (state.lastTrigger) state.lastTrigger.focus();
  });
}

function initCopyGithub() {
  const btn = document.getElementById('copy-github');
  const feedback = document.getElementById('copy-feedback');
  if (!btn || !feedback) return;

  const url = `https://github.com/${GITHUB_USERNAME}`;

  btn.addEventListener('click', async () => {
    feedback.textContent = '';
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const temp = document.createElement('textarea');
        temp.value = url;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      feedback.textContent = 'Tautan GitHub tersalin.';
    } catch (err) {
      feedback.textContent = `Salin manual: github.com/${GITHUB_USERNAME}`;
    }
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const topicSelect = document.getElementById('sender-topic');
  const errorSummary = document.getElementById('form-error-summary');
  const successSummary = document.getElementById('form-success-summary');
  if (!form || !errorSummary || !successSummary) return;

  const fields = [
    {
      input: document.getElementById('sender-name'),
      error: document.getElementById('sender-name-error'),
      validate(val) {
        if (!val) return 'Isi nama Anda terlebih dahulu.';
        if (val.length < 2) return 'Nama minimal 2 huruf.';
        return '';
      }
    },
    {
      input: document.getElementById('sender-message'),
      error: document.getElementById('sender-message-error'),
      validate(val) {
        if (!val) return 'Tulis pesan Anda dulu.';
        if (val.length < 10) return 'Tulis minimal 10 karakter supaya maksud pesannya jelas.';
        return '';
      }
    }
  ];

  function clearErrors() {
    fields.forEach(({ input, error }) => {
      input.removeAttribute('aria-invalid');
      error.textContent = '';
      error.hidden = true;
    });
    errorSummary.hidden = true;
    errorSummary.textContent = '';
  }

  fields.forEach(({ input, error, validate }) => {
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') !== 'true') return;
      if (!validate(input.value.trim())) {
        input.removeAttribute('aria-invalid');
        error.textContent = '';
        error.hidden = true;
      }
    });
  });

  form.addEventListener('reset', () => {
    clearErrors();
    successSummary.hidden = true;
    successSummary.textContent = '';
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();
    successSummary.hidden = true;
    successSummary.textContent = '';

    const invalid = [];
    fields.forEach(({ input, error, validate }) => {
      const msg = validate(input.value.trim());
      if (msg) {
        input.setAttribute('aria-invalid', 'true');
        error.textContent = msg;
        error.hidden = false;
        invalid.push(input);
      }
    });

    if (invalid.length > 0) {
      errorSummary.textContent = `Ada ${invalid.length} kolom yang belum lengkap atau formatnya keliru.`;
      errorSummary.hidden = false;
      invalid[0].focus();
      return;
    }

    const name = fields[0].input.value.trim();
    const topic = topicSelect ? topicSelect.value : 'Diskusi proyek';
    const message = fields[1].input.value.trim();
    const draftText = `[${topic}] Halo Rifki, saya ${name}. ${message}`;

    successSummary.innerHTML = '';

    const note = document.createElement('p');
    note.textContent = 'Draf pesan berhasil disusun:';

    const preview = document.createElement('p');
    preview.className = 'draft-preview';
    preview.textContent = draftText;

    const actions = document.createElement('div');
    actions.className = 'draft-actions';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn btn-outline';
    copyBtn.textContent = 'Salin draf pesan';
    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(draftText);
        }
        copyBtn.textContent = 'Draf tersalin';
      } catch (err) {
        copyBtn.textContent = 'Salin teks di atas secara manual';
      }
    });

    const ghLink = document.createElement('a');
    ghLink.href = `https://github.com/${GITHUB_USERNAME}`;
    ghLink.className = 'card-repo-link';
    ghLink.target = '_blank';
    ghLink.rel = 'noopener noreferrer';
    ghLink.innerHTML = 'Buka profil GitHub <span aria-hidden="true">&#8599;</span>';

    actions.append(copyBtn, ghLink);
    successSummary.append(note, preview, actions);
    successSummary.hidden = false;
  });
}

function initScrollReveal() {
  const sections = document.querySelectorAll('.reveal');
  if (sections.length === 0) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || typeof IntersectionObserver === 'undefined') {
    sections.forEach((section) => section.classList.add('is-visible'));
    return;
  }

  sections.forEach((section) => section.classList.add('is-pending'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove('is-pending');
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1 }
  );

  sections.forEach((section) => observer.observe(section));
}

document.addEventListener('DOMContentLoaded', () => {
  attachSmartImage(
    document.getElementById('profile-photo'),
    document.getElementById('photo-fallback'),
    PROFILE_IMAGE_SOURCES
  );
  attachSmartImage(
    document.getElementById('brand-logo'),
    document.getElementById('brand-logo-fallback'),
    LOGO_IMAGE_SOURCES
  );
  initThemeToggle();
  initMobileMenu();
  initProfileParallax();
  initActiveNavObserver();
  initProjectControls();
  initProjectDialog();
  initCopyGithub();
  initContactForm();
  initScrollReveal();
});
