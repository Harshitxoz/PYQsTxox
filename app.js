/* ========== KUMAUN UNIVERSITY — COURSE MASTER LIST ========== */

const KU_COURSES = [
  // UG - Main Campus
  { code: '001', name: 'B.A.', department: 'Main Campus', type: 'UG' },
  { code: '003', name: 'B.COM.', department: 'Main Campus', type: 'UG' },
  { code: '02A', name: 'B.SC. (Maths Group)', department: 'Main Campus', type: 'UG' },
  { code: '02B', name: 'B.SC. (Biology Group)', department: 'Main Campus', type: 'UG' },
  { code: '525', name: 'Bachelor in Business Administration (BBA)', department: 'Main Campus', type: 'UG' },
  { code: '526', name: 'Bachelor of Hospitality Management', department: 'Main Campus', type: 'UG' },
  { code: '531', name: 'B.SC. Forestry', department: 'Main Campus', type: 'UG' },
  { code: '533', name: 'Bachelor in Computer Application (BCA)', department: 'Main Campus', type: 'UG' },
  { code: '534', name: 'B.Lib & I.Sc.', department: 'Main Campus', type: 'UG' },
  { code: '538', name: 'Bachelor of Fine Art', department: 'Main Campus', type: 'UG' },
  { code: '586', name: 'B.COM. (Honours)', department: 'Main Campus', type: 'UG' },
  { code: '618', name: 'B.SC. Agriculture (Four Year)', department: 'Main Campus', type: 'UG' },
  { code: '630', name: 'Bachelor in Naturopathy and Yogic Sciences (BNYS)', department: 'Main Campus', type: 'UG' },
  { code: '631', name: 'Bachelor in Physical Education & Sports Sciences (B.PES)', department: 'Main Campus', type: 'UG' },
  // PG - Main Campus Arts
  { code: '021', name: 'MA (English)', department: 'Main Campus', type: 'PG' },
  { code: '023', name: 'MA (Sanskrit)', department: 'Main Campus', type: 'PG' },
  { code: '024', name: 'MA (Hindi)', department: 'Main Campus', type: 'PG' },
  { code: '029', name: 'MA (Economics)', department: 'Main Campus', type: 'PG' },
  { code: '030', name: 'MA (History)', department: 'Main Campus', type: 'PG' },
  { code: '031', name: 'MA (Political Science)', department: 'Main Campus', type: 'PG' },
  { code: '032', name: 'MA (Geography)', department: 'Main Campus', type: 'PG' },
  { code: '033', name: 'MA (Sociology)', department: 'Main Campus', type: 'PG' },
  { code: '035', name: 'MA (Music)', department: 'Main Campus', type: 'PG' },
  { code: '036', name: 'MA (Criminology)', department: 'Main Campus', type: 'PG' },
  { code: '038', name: 'MA (Drawing)', department: 'Main Campus', type: 'PG' },
  { code: '083', name: 'MA (Home Science)', department: 'Main Campus', type: 'PG' },
  { code: '520', name: 'MA in Yogic Science', department: 'Main Campus', type: 'PG' },
  // PG - Main Campus Science
  { code: '006', name: 'M.COM.', department: 'Main Campus', type: 'PG' },
  { code: '041', name: 'MSC (Mathematics)', department: 'Main Campus', type: 'PG' },
  { code: '042', name: 'MSC (Physics)', department: 'Main Campus', type: 'PG' },
  { code: '043', name: 'MSC (Chemistry)', department: 'Main Campus', type: 'PG' },
  { code: '044', name: 'MSC (Zoology)', department: 'Main Campus', type: 'PG' },
  { code: '045', name: 'MSC (Botany)', department: 'Main Campus', type: 'PG' },
  { code: '046', name: 'MSC (Statistics)', department: 'Main Campus', type: 'PG' },
  { code: '047', name: 'MSC (Geology)', department: 'Main Campus', type: 'PG' },
  { code: '081', name: 'MSC (Forestry)', department: 'Main Campus', type: 'PG' },
  { code: '082', name: 'MSC (Computer Science)', department: 'Main Campus', type: 'PG' },
  { code: '085', name: 'MSC (Geography)', department: 'Main Campus', type: 'PG' },
  { code: '086', name: 'MSC (Information Technology)', department: 'Main Campus', type: 'PG' },
  { code: '580', name: 'Master of Fine Art', department: 'Main Campus', type: 'PG' },
  { code: '582', name: 'M.Lib. & I.Sc.', department: 'Main Campus', type: 'PG' },
  { code: '599', name: 'Master of Social Work (MSW)', department: 'Main Campus', type: 'PG' },
  { code: '622', name: 'MSC in Agro Forestry', department: 'Main Campus', type: 'PG' },
  { code: '623', name: 'MSC in Seed Science & Technology', department: 'Main Campus', type: 'PG' },
  { code: '624', name: 'MSC in Soil Science', department: 'Main Campus', type: 'PG' },
  { code: '626', name: 'MSC in Environmental Science', department: 'Main Campus', type: 'PG' },
  { code: '628', name: 'MSC Horticulture (Two Year)', department: 'Main Campus', type: 'PG' },
  { code: '646', name: 'MSC Agronomy', department: 'Main Campus', type: 'PG' },
  { code: '656', name: 'MSC in Forensic Sciences', department: 'Main Campus', type: 'PG' },
  { code: '657', name: 'MSC in Biomedical Science', department: 'Main Campus', type: 'PG' },
  { code: '658', name: 'MSC in Medical Biotechnology', department: 'Main Campus', type: 'PG' },
  { code: '664', name: 'Master of Fine Art (Applied Art)', department: 'Main Campus', type: 'PG' },
  // MBA
  { code: '562', name: 'MBA (Tourism)', department: 'Main Campus', type: 'MBA' },
  { code: '568', name: 'MBA Rural Management & Entrepreneurship', department: 'Main Campus', type: 'MBA' },
  { code: '569', name: 'MBA Executive', department: 'Main Campus', type: 'MBA' },
  // PG Diplomas
  { code: '508', name: 'PG Diploma in Mountain Ecosystem & Climate Change', department: 'Main Campus', type: 'PGD' },
  { code: '509', name: 'PG Diploma in Tourism & Hospitality', department: 'Main Campus', type: 'PGD' },
  { code: '518', name: 'PG Diploma in Journalism & Mass Communication', department: 'Main Campus', type: 'PGD' },
  { code: '629', name: 'PG Diploma in Forest Management (Two Year)', department: 'Main Campus', type: 'PGD' },
  { code: '636', name: 'PG Diploma in Multimedia & Mass Communication', department: 'Main Campus', type: 'PGD' },
  { code: '639', name: 'PG Diploma in Gandhian Studies in Indian Diaspora', department: 'Main Campus', type: 'PGD' },
  { code: '641', name: 'One Year Diploma in Hospitality Management', department: 'Main Campus', type: 'PGD' },
  { code: '650', name: 'PG Diploma in Cyber Security & Information System Security', department: 'Main Campus', type: 'PGD' },
  { code: '652', name: 'PG Diploma in Yogic Science', department: 'Main Campus', type: 'PGD' },
  { code: '660', name: 'Master of Journalism & Mass Communication (Lateral Entry)', department: 'Main Campus', type: 'PGD' },
  // Dept of Bio-Technology, Bhimtal
  { code: '575', name: 'MSC in Biotechnology', department: 'Dept. of Bio-Technology, Bhimtal', type: 'PG' },
  { code: '576', name: 'MSC in Microbiology', department: 'Dept. of Bio-Technology, Bhimtal', type: 'PG' },
  { code: '627', name: 'MSC in Bio-Chemistry', department: 'Dept. of Bio-Technology, Bhimtal', type: 'PG' },
  { code: '647', name: 'MSC Bioinformatics', department: 'Dept. of Bio-Technology, Bhimtal', type: 'PG' },
  { code: '661', name: 'Integrated B.Sc - M.Sc in Biotechnology', department: 'Dept. of Bio-Technology, Bhimtal', type: 'UG' },
  // Dept of Management Studies, Bhimtal
  { code: '561', name: 'Master in Business Administration (MBA)', department: 'Dept. of Management Studies, Bhimtal', type: 'MBA' },
  { code: '588', name: 'MBA Integrated (BMS-MBA)', department: 'Dept. of Management Studies, Bhimtal', type: 'MBA' },
  { code: '596', name: 'MBA (Specialization)', department: 'Dept. of Management Studies, Bhimtal', type: 'MBA' },
  { code: '525B', name: 'Bachelor in Business Administration (BBA)', department: 'Dept. of Management Studies, Bhimtal', type: 'UG' },
  // Dept of Pharmaceutical Sciences, Bhimtal
  { code: '541', name: 'Bachelor of Pharmacy (B.Pharm)', department: 'Dept. of Pharmaceutical Sciences, Bhimtal', type: 'UG' },
  { code: '543', name: 'Bachelor of Pharmacy - Lateral Entry', department: 'Dept. of Pharmaceutical Sciences, Bhimtal', type: 'UG' },
  { code: '611', name: 'Master of Pharmacy - Pharmaceutics', department: 'Dept. of Pharmaceutical Sciences, Bhimtal', type: 'PG' },
  { code: '612', name: 'Master of Pharmacy - Pharmaceutical Chemistry', department: 'Dept. of Pharmaceutical Sciences, Bhimtal', type: 'PG' },
  { code: '613', name: 'Master of Pharmacy - Pharmacognosy', department: 'Dept. of Pharmaceutical Sciences, Bhimtal', type: 'PG' },
  { code: '614', name: 'Master of Pharmacy - Pharmacology', department: 'Dept. of Pharmaceutical Sciences, Bhimtal', type: 'PG' },
];

const DEPARTMENTS = [...new Set(KU_COURSES.map(c => c.department))];
const COURSE_TYPES = ['UG', 'PG', 'MBA', 'PGD'];

/* ========== DATA STORE ========== */
let papers = JSON.parse(localStorage.getItem('pyq_papers_ku') || '[]');
let isAdmin = false;
let activePDF = null;

function savePapers() { localStorage.setItem('pyq_papers_ku', JSON.stringify(papers)); }

/* ========== NAV ========== */
function showPage(name) {
  if (name === 'admin' && !isAdmin) { showPage('admin-login'); return; }
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const page = document.getElementById('page-' + name);
  if (page) page.classList.add('active');
  const navEl = document.getElementById('nav-' + (name === 'admin' ? 'admin' : name));
  if (navEl) navEl.classList.add('active');
  if (name === 'home') { updateStats(); renderRecent(); }
  if (name === 'papers') { populateBrowseFilters(); renderBrowse(); }
  if (name === 'admin') { populateAdminDropdowns(); renderAdminTable(); updateAdminStats(); }
}

/* ========== POPULATE DROPDOWNS ========== */
function populateBrowseFilters() {
  populateSelect('filter-course', KU_COURSES, c => ({ value: c.code, label: `${c.name}` }), 'All Courses');
  populateSelect('filter-dept', DEPARTMENTS, d => ({ value: d, label: d }), 'All Departments');
  populateSelect('filter-type', COURSE_TYPES, t => ({ value: t, label: typeLabel(t) }), 'All Types');
}
function populateAdminDropdowns() {
  // Course select with grouped options
  const sel = document.getElementById('up-course');
  if (!sel) return;
  sel.innerHTML = '<option value="">-- Select Course --</option>';
  DEPARTMENTS.forEach(dept => {
    const courses = KU_COURSES.filter(c => c.department === dept);
    const grp = document.createElement('optgroup');
    grp.label = dept;
    courses.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.code;
      opt.textContent = `[${c.code}] ${c.name}`;
      grp.appendChild(opt);
    });
    sel.appendChild(grp);
  });

  // Edit modal course select
  const editSel = document.getElementById('edit-course');
  if (editSel) {
    editSel.innerHTML = sel.innerHTML;
  }
}
function populateSelect(id, items, mapper, placeholder) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = `<option value="">${placeholder}</option>` +
    items.map(i => { const m = mapper(i); return `<option value="${m.value}">${m.label}</option>`; }).join('');
}
function typeLabel(t) {
  return { UG:'Under Graduate (UG)', PG:'Post Graduate (PG)', MBA:'MBA', PGD:'PG Diploma / Diploma' }[t] || t;
}
function typeBadgeClass(t) {
  return { UG:'badge-ug', PG:'badge-pg', MBA:'badge-mba', PGD:'badge-pgd' }[t] || 'badge-ug';
}

/* ========== STATS ========== */
function updateStats() {
  animateCount('stat-papers', papers.length);
  animateCount('stat-courses', KU_COURSES.length);
  animateCount('stat-years', papers.length ? [...new Set(papers.map(p => p.year))].length : 0);
}
function animateCount(id, target) {
  const el = document.getElementById(id);
  if (!el) return;
  let cur = 0; const step = Math.max(1, Math.ceil(target / 30));
  const t = setInterval(() => { cur = Math.min(cur + step, target); el.textContent = cur; if (cur >= target) clearInterval(t); }, 30);
}

/* ========== CARD HTML ========== */
function getCourseInfo(code) {
  return KU_COURSES.find(c => c.code === code) || { name: code, department: '—', type: 'UG' };
}
function paperCardHTML(p) {
  const ci = getCourseInfo(p.courseCode);
  return `
    <div class="paper-card" onclick="viewPDF(${p.id})">
      <div class="paper-card-top">
        <span class="paper-badge ${typeBadgeClass(ci.type)}">${ci.type}</span>
        <span class="paper-year">${p.year}</span>
      </div>
      <div class="paper-subject">${ci.name}</div>
      <div class="paper-code">[${p.courseCode}] • ${ci.department}</div>
      <div class="paper-meta">
        <span class="meta-tag">${p.examType}</span>
        ${p.size ? `<span class="meta-tag">${p.size}</span>` : ''}
      </div>
      <div class="paper-footer">
        <span class="paper-date">${formatDate(p.uploadedAt)}</span>
        <button class="btn-view" onclick="event.stopPropagation();viewPDF(${p.id})">View →</button>
      </div>
    </div>`;
}
function formatDate(d) {
  if (!d) return '';
  return new Date(d).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
}

/* ========== RECENT ========== */
function renderRecent() {
  const grid = document.getElementById('recent-papers-grid');
  if (!grid) return;
  const recent = [...papers].sort((a,b) => b.id - a.id).slice(0, 6);
  grid.innerHTML = recent.length ? recent.map(paperCardHTML).join('') :
    `<div class="empty-state" style="grid-column:1/-1"><div style="font-size:2.5rem">📭</div><div>No papers uploaded yet. Admin can upload papers.</div></div>`;
}

/* ========== BROWSE ========== */
function renderBrowse() { filterPapers(); }
function filterPapers() {
  const q = (document.getElementById('search-input')?.value || '').toLowerCase();
  const courseCode = document.getElementById('filter-course')?.value;
  const dept = document.getElementById('filter-dept')?.value;
  const type = document.getElementById('filter-type')?.value;
  const year = document.getElementById('filter-year')?.value;

  let filtered = papers.filter(p => {
    const ci = getCourseInfo(p.courseCode);
    const matchQ = !q || ci.name.toLowerCase().includes(q) || p.courseCode.toLowerCase().includes(q) || ci.department.toLowerCase().includes(q) || p.year.includes(q);
    const matchC = !courseCode || p.courseCode === courseCode;
    const matchD = !dept || ci.department === dept;
    const matchT = !type || ci.type === type;
    const matchY = !year || p.year === year;
    return matchQ && matchC && matchD && matchT && matchY;
  });

  const grid = document.getElementById('browse-papers-grid');
  const empty = document.getElementById('browse-empty');
  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'flex';
  } else {
    empty.style.display = 'none';
    grid.innerHTML = filtered.map(paperCardHTML).join('');
  }
}

function quickFilter(type) {
  showPage('papers');
  setTimeout(() => {
    document.getElementById('filter-type').value = type;
    filterPapers();
  }, 150);
}

/* ========== PDF VIEWER ========== */
function viewPDF(id) {
  const p = papers.find(x => x.id === id);
  if (!p) return;
  activePDF = p;
  const ci = getCourseInfo(p.courseCode);
  document.getElementById('modal-title').textContent = ci.name;
  document.getElementById('modal-sub').textContent = `[${p.courseCode}] • ${ci.department} • ${p.year} • ${p.examType}`;
  const iframe = document.getElementById('pdf-iframe');
  if (p.pdfUrl) {
    iframe.src = p.pdfUrl;
  } else {
    iframe.src = `data:text/html,<html style="background:#0f1528;color:#7a85a8;font-family:Inter,sans-serif;display:flex;align-items:center;justify-content:center;height:100%;flex-direction:column;gap:1rem"><div style="font-size:4rem">📄</div><div style="font-size:1.1rem;color:#e8eaf6">${encodeURIComponent(ci.name)}</div><div style="font-size:0.85rem">${encodeURIComponent(ci.department)} • ${p.year}</div><div style="font-size:0.8rem;margin-top:1rem;background:#1a2240;padding:0.8rem 1.5rem;border-radius:10px">Demo entry — Upload a PDF to view it here.</div></html>`;
  }
  document.getElementById('pdf-modal').classList.add('active');
}
function closeModal() {
  document.getElementById('pdf-modal').classList.remove('active');
  document.getElementById('pdf-iframe').src = '';
}
function closePDFModal(e) { if (e.target.id === 'pdf-modal') closeModal(); }
function downloadPDF() {
  if (!activePDF?.pdfUrl) { showToast('No PDF attached to this paper.'); return; }
  const a = document.createElement('a'); a.href = activePDF.pdfUrl; a.download = activePDF.pdfName; a.click();
}

/* ========== ADMIN AUTH ========== */
const ADMIN_CREDS = { user: 'admin', pass: 'admin123' };
function adminLogin() {
  const u = document.getElementById('admin-user').value.trim();
  const p = document.getElementById('admin-pass').value;
  const err = document.getElementById('login-error');
  if (u === ADMIN_CREDS.user && p === ADMIN_CREDS.pass) {
    isAdmin = true; err.textContent = '';
    showPage('admin');
    document.getElementById('nav-admin').textContent = '🔧 Admin Panel';
  } else {
    err.textContent = '✗ Wrong username or password.';
    document.getElementById('admin-pass').value = '';
  }
}
function adminLogout() {
  isAdmin = false;
  document.getElementById('nav-admin').textContent = 'Admin';
  showPage('home'); showToast('Logged out.');
}

/* ========== FILE UPLOAD ========== */
let selectedFile = null;
function fileSelected(input) {
  const file = input.files[0]; if (!file) return;
  if (file.type !== 'application/pdf') { showToast('Please select a PDF file.'); return; }
  if (file.size > 20*1024*1024) { showToast('File too large. Max 20MB.'); return; }
  selectedFile = file;
  document.getElementById('drop-sub').textContent = `✅ ${file.name} (${formatSize(file.size)})`;
  document.getElementById('drop-zone').style.borderColor = '#22d3a5';
}
function dragOver(e) { e.preventDefault(); document.getElementById('drop-zone').classList.add('drag-over'); }
function dragLeave() { document.getElementById('drop-zone').classList.remove('drag-over'); }
function dropFile(e) {
  e.preventDefault(); dragLeave();
  const file = e.dataTransfer.files[0];
  if (file) {
    const dt = new DataTransfer(); dt.items.add(file);
    const inp = document.getElementById('pdf-file');
    inp.files = dt.files; fileSelected(inp);
  }
}
function formatSize(bytes) {
  return bytes < 1024*1024 ? (bytes/1024).toFixed(0)+' KB' : (bytes/1024/1024).toFixed(1)+' MB';
}

function uploadPaper() {
  const courseCode = document.getElementById('up-course').value;
  const year = document.getElementById('up-year').value;
  const examType = document.getElementById('up-exam').value;
  const errEl = document.getElementById('upload-error');
  const successEl = document.getElementById('upload-success');
  errEl.textContent = ''; successEl.style.display = 'none';

  if (!courseCode || !year || !selectedFile) {
    errEl.textContent = '✗ Please select a course, year, and PDF file.'; return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    papers.unshift({ id: Date.now(), courseCode, year, examType, pdfUrl: e.target.result, pdfName: selectedFile.name, uploadedAt: new Date().toISOString().split('T')[0], size: formatSize(selectedFile.size) });
    savePapers();
    successEl.style.display = 'block';
    showToast('✅ Paper uploaded!');
    renderAdminTable(); updateAdminStats();
    // reset
    document.getElementById('up-course').value = '';
    document.getElementById('up-year').value = '';
    document.getElementById('up-exam').value = 'End Semester';
    document.getElementById('drop-sub').textContent = 'Max 20MB • PDF only';
    document.getElementById('drop-zone').style.borderColor = '';
    document.getElementById('pdf-file').value = '';
    selectedFile = null;
    setTimeout(() => successEl.style.display = 'none', 3000);
  };
  reader.readAsDataURL(selectedFile);
}

/* ========== ADMIN TABLE ========== */
function renderAdminTable() {
  const q = (document.getElementById('admin-search')?.value || '').toLowerCase();
  const filtered = papers.filter(p => {
    const ci = getCourseInfo(p.courseCode);
    return !q || ci.name.toLowerCase().includes(q) || p.courseCode.toLowerCase().includes(q);
  });
  const tbody = document.getElementById('admin-table-body');
  const empty = document.getElementById('admin-empty');
  if (!filtered.length) { tbody.innerHTML = ''; empty.style.display = 'flex'; return; }
  empty.style.display = 'none';
  tbody.innerHTML = filtered.map((p, i) => {
    const ci = getCourseInfo(p.courseCode);
    return `<tr>
      <td style="color:var(--text-muted)">${i+1}</td>
      <td>
        <div style="font-weight:600;font-size:0.88rem">${ci.name}</div>
        <div style="color:var(--text-muted);font-size:0.77rem">[${p.courseCode}] ${ci.department}</div>
      </td>
      <td><span class="paper-badge ${typeBadgeClass(ci.type)}">${ci.type}</span></td>
      <td>${p.year}</td>
      <td><span style="font-size:0.8rem;color:var(--text-muted)">${p.examType}</span></td>
      <td><span style="font-size:0.8rem;color:var(--text-muted)">${formatDate(p.uploadedAt)}</span></td>
      <td><div class="action-btns">
        <button class="btn-sm btn-view2" onclick="viewPDF(${p.id})">👁 View</button>
        <button class="btn-sm btn-edit" onclick="openEdit(${p.id})">✏️ Edit</button>
        <button class="btn-sm btn-del" onclick="deletePaper(${p.id})">🗑 Del</button>
      </div></td>
    </tr>`;
  }).join('');
}
function updateAdminStats() {
  document.getElementById('admin-total').textContent = papers.length;
  const thisMonth = papers.filter(p => p.uploadedAt?.startsWith(new Date().toISOString().slice(0,7))).length;
  document.getElementById('admin-this-month').textContent = thisMonth;
  document.getElementById('admin-courses').textContent = [...new Set(papers.map(p => p.courseCode))].length;
}

/* ========== EDIT ========== */
function openEdit(id) {
  const p = papers.find(x => x.id === id); if (!p) return;
  document.getElementById('edit-id').value = id;
  document.getElementById('edit-course').value = p.courseCode;
  document.getElementById('edit-year').value = p.year;
  document.getElementById('edit-exam').value = p.examType;
  document.getElementById('edit-modal').classList.add('active');
}
function saveEdit() {
  const id = parseInt(document.getElementById('edit-id').value);
  const idx = papers.findIndex(p => p.id === id); if (idx === -1) return;
  papers[idx] = { ...papers[idx], courseCode: document.getElementById('edit-course').value, year: document.getElementById('edit-year').value, examType: document.getElementById('edit-exam').value };
  savePapers();
  document.getElementById('edit-modal').classList.remove('active');
  renderAdminTable(); showToast('✅ Paper updated!');
}
function closeEditModal(e) { if (e.target.id === 'edit-modal') document.getElementById('edit-modal').classList.remove('active'); }

/* ========== DELETE ========== */
function deletePaper(id) {
  if (!confirm('Delete this paper?')) return;
  papers = papers.filter(p => p.id !== id);
  savePapers(); renderAdminTable(); updateAdminStats(); showToast('🗑 Deleted.');
}

/* ========== TOAST ========== */
function showToast(msg) {
  const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

/* ========== KEYBOARD ========== */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); document.getElementById('edit-modal').classList.remove('active'); }
  if (e.key === 'Enter' && document.getElementById('page-admin-login').classList.contains('active')) adminLogin();
});

/* ========== INIT ========== */
showPage('home');
