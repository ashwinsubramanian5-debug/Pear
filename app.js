/* =====================================================
   A³D — Student Peer-to-Peer & Management Platform
   JavaScript Application v2.0
   ===================================================== */

// =====================================================
// CONFIG & KEYS — single source for all localStorage
// =====================================================
const CONFIG = {
  // unified store — all user accounts live here
  USER_STORE_KEY:    'a3d_user_store',
  // current session
  SESSION_KEY:       'a3d_session',
  TOAST_DURATION:    4000,
  ANIMATION_DURATION: 300
};

// =====================================================
// App State
// =====================================================
const AppState = {
  currentUser:       null,   // full user object from store
  skills:            [],
  currentFilter:     'all',
  currentTestimonial: 0,
  teachSkills:       [],
  learnSkills:       []
};

// =====================================================
// Sample Peer Data
// =====================================================
const sampleSkills = [
  { id:1, name:'Ananya Sharma', university:'IIT Delhi', department:'Computer Science',
    avatar:{initials:'AS',gradient:'linear-gradient(135deg,#667eea,#764ba2)',image:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face'},
    teaches:['Python','Machine Learning','Data Science'], learns:['UI/UX Design','Figma'],
    category:'technology', rating:4.9, exchanges:47, online:true, level:'Advanced', year:'3' },
  { id:2, name:'Rahul Kumar', university:'BITS Pilani', department:'Electronics',
    avatar:{initials:'RK',gradient:'linear-gradient(135deg,#f093fb,#f5576c)',image:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'},
    teaches:['Guitar','Music Theory','Singing'], learns:['Web Development','React'],
    category:'music', rating:4.8, exchanges:32, online:true, level:'Intermediate', year:'2' },
  { id:3, name:'Priya Menon', university:'NIT Trichy', department:'Information Technology',
    avatar:{initials:'PM',gradient:'linear-gradient(135deg,#4facfe,#00f2fe)',image:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'},
    teaches:['Digital Art','Illustration','Photoshop'], learns:['Data Analysis','SQL'],
    category:'creative', rating:4.7, exchanges:28, online:false, level:'Advanced', year:'4' },
  { id:4, name:'Vikram Singh', university:'VIT Vellore', department:'Computer Science',
    avatar:{initials:'VS',gradient:'linear-gradient(135deg,#fa709a,#fee140)',image:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'},
    teaches:['JavaScript','React','Node.js'], learns:['Mobile App Development','Flutter'],
    category:'technology', rating:4.9, exchanges:56, online:true, level:'Advanced', year:'3' },
  { id:5, name:'Sneha Patel', university:'IIM Bangalore', department:'Management',
    avatar:{initials:'SP',gradient:'linear-gradient(135deg,#a18cd1,#fbc2eb)',image:'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face'},
    teaches:['French','Spanish'], learns:['Python','Data Visualization'],
    category:'language', rating:4.6, exchanges:41, online:true, level:'Intermediate', year:'pg' },
  { id:6, name:'Arjun Reddy', university:'DTU Delhi', department:'Mathematics',
    avatar:{initials:'AR',gradient:'linear-gradient(135deg,#ff9a9e,#fecfef)',image:'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face'},
    teaches:['Calculus','Linear Algebra','Physics'], learns:['Guitar','Music Production'],
    category:'academic', rating:4.8, exchanges:39, online:false, level:'Advanced', year:'2' },
  { id:7, name:'Kavya Iyer', university:'Anna University', department:'Arts & Media',
    avatar:{initials:'KI',gradient:'linear-gradient(135deg,#a1c4fd,#c2e9fb)',image:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'},
    teaches:['Piano','Classical Music'], learns:['Video Editing','After Effects'],
    category:'music', rating:4.7, exchanges:25, online:true, level:'Intermediate', year:'1' },
  { id:8, name:'Rohan Gupta', university:'IIIT Hyderabad', department:'Computer Science',
    avatar:{initials:'RG',gradient:'linear-gradient(135deg,#f6d365,#fda085)',image:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'},
    teaches:['AWS','Cloud Computing','DevOps'], learns:['Japanese','Mandarin'],
    category:'technology', rating:4.9, exchanges:62, online:true, level:'Advanced', year:'4' }
];

// =====================================================
// Initialization
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
  // Preloader
  setTimeout(() => {
    const pre = document.getElementById('preloader');
    if (pre) pre.classList.add('loaded');
  }, 800);

  initializeApp();
});

function initializeApp() {
  loadSession();
  // Grid starts empty — only real registered users appear
  AppState.skills = [];

  initNavbar();
  initHeroStats();
  initSkillsGrid();
  initTestimonials();
  initScrollAnimations();
  initMobileMenu();
  initPasswordStrength();
  renderSkillsGrid();
}

// =====================================================
// USER STORE — Unified login/register data store
// One place holds ALL users + ALL their management data
// =====================================================
function getUserStore() {
  try {
    return JSON.parse(localStorage.getItem(CONFIG.USER_STORE_KEY) || '{}');
  } catch(e) { return {}; }
}

function saveUserStore(store) {
  try {
    localStorage.setItem(CONFIG.USER_STORE_KEY, JSON.stringify(store));
  } catch(e) { console.warn('Storage error', e); }
}

function getUserByEmail(email) {
  const store = getUserStore();
  return store[email] || null;
}

function saveUser(userData) {
  const store = getUserStore();
  store[userData.email] = userData;
  saveUserStore(store);
}

// =====================================================
// SESSION — remember who's logged in across reloads
// =====================================================
function saveSession(email) {
  localStorage.setItem(CONFIG.SESSION_KEY, email);
}

function clearSession() {
  localStorage.removeItem(CONFIG.SESSION_KEY);
}

function loadSession() {
  const email = localStorage.getItem(CONFIG.SESSION_KEY);
  if (email) {
    const user = getUserByEmail(email);
    if (user) {
      AppState.currentUser = user;
      onUserLoggedIn();
    }
  }
}

// =====================================================
// Navbar
// =====================================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveNavLink();
  });

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      scrollToSection(targetId);
      closeMobileMenu();
    });
  });
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.getAttribute('id');
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    const navH = document.getElementById('navbar').offsetHeight;
    window.scrollTo({ top: el.offsetTop - navH, behavior: 'smooth' });
  }
}

function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    menu.classList.toggle('active');
  });
}

function closeMobileMenu() {
  document.getElementById('navToggle').classList.remove('active');
  document.getElementById('navMenu').classList.remove('active');
}

// =====================================================
// Hero Stats Counter
// =====================================================
function initHeroStats() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-number').forEach(s => observer.observe(s));
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-count'));
  const step = target / (2000 / 16);
  let cur = 0;
  const timer = setInterval(() => {
    cur += step;
    if (cur >= target) { el.textContent = formatNum(target); clearInterval(timer); }
    else el.textContent = formatNum(Math.floor(cur));
  }, 16);
}

function formatNum(n) {
  return n >= 1000 ? (n/1000).toFixed(n%1000===0?0:1)+'K' : n.toString();
}

// =====================================================
// Skills Grid
// =====================================================
function initSkillsGrid() {
  const s = document.getElementById('skillSearch');
  if (s) s.addEventListener('input', debounce(filterSkills, 300));
}

function renderSkillsGrid() {
  const grid = document.getElementById('skillsGrid');
  if (!grid) return;
  
  if (!AppState.currentUser) {
    grid.innerHTML = `<div class="management-locked" style="grid-column:1/-1;text-align:center;padding:60px 20px;background:var(--secondary-100);border-radius:var(--radius-lg)">
      <div class="lock-icon" style="margin-bottom:16px;font-size:48px;color:var(--secondary-500)"><i class="fas fa-lock"></i></div>
      <h3 style="margin-bottom:10px;color:var(--secondary-800)">Sign in to View Peers</h3>
      <p style="margin-bottom:20px;color:var(--secondary-400)">Join the connected community to view student profiles and start collaborating.</p>
      <button class="btn btn-primary" onclick="openModal('loginModal')">Sign In</button>
    </div>`;
    return;
  }
  
  // Inject sample data if grid is empty (for demo purpose)
  if (AppState.skills.length === 0) {
    AppState.skills = [...sampleSkills];
  }
  
  const filtered = getFilteredSkills();
  if (!filtered.length) {
    grid.innerHTML = `<div class="no-results" style="grid-column:1/-1;text-align:center;padding:60px 20px">
      <i class="fas fa-search" style="font-size:48px;color:var(--secondary-300);margin-bottom:16px"></i>
      <h3 style="color:var(--secondary-600)">No students found</h3>
      <p style="color:var(--secondary-400)">Try adjusting your search or filters</p></div>`;
    return;
  }
  grid.innerHTML = filtered.map(createSkillCard).join('');
}

function createSkillCard(s) {
  const av = s.avatar.image
    ? `<img src="${s.avatar.image}" alt="${s.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
       <span class="avatar-fallback" style="display:none;background:${s.avatar.gradient}">${s.avatar.initials}</span>`
    : `<span class="avatar-fallback" style="background:${s.avatar.gradient}">${s.avatar.initials}</span>`;
  return `
    <div class="skill-card" onclick="openProfileModal(${s.id})" data-category="${s.category}">
      <div class="skill-status ${s.online?'online':''}"></div>
      <div class="skill-card-header">
        <div class="skill-avatar">${av}</div>
        <div class="skill-user-info">
          <h4>${s.name}</h4>
          <p><i class="fas fa-graduation-cap"></i> ${s.university}</p>
          <p style="font-size:12px;color:var(--accent-cyan)"><i class="fas fa-building"></i> ${s.department||''} · Year ${s.year||'?'}</p>
        </div>
      </div>
      <div class="skill-details">
        <div class="skill-row"><i class="fas fa-chalkboard-teacher"></i>
          <span><strong>Teaches:</strong> ${s.teaches.slice(0,2).join(', ')}${s.teaches.length>2?'...':''}</span></div>
        <div class="skill-row"><i class="fas fa-book-reader"></i>
          <span><strong>Learning:</strong> ${s.learns.slice(0,2).join(', ')}${s.learns.length>2?'...':''}</span></div>
      </div>
      <div class="skill-tags">${s.teaches.slice(0,3).map(t=>`<span class="skill-tag">${t}</span>`).join('')}</div>
      <div class="skill-card-footer">
        <div class="skill-rating"><i class="fas fa-star"></i> <span>${s.rating}</span>
          <span style="color:var(--secondary-400)">(${s.exchanges} connections)</span></div>
        <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();initiateExchange(${s.id})">Connect</button>
      </div>
    </div>`;
}

function getFilteredSkills() {
  const q = document.getElementById('skillSearch')?.value.toLowerCase()||'';
  return AppState.skills.filter(s => {
    if (AppState.currentFilter !== 'all' && s.category !== AppState.currentFilter) return false;
    if (q) {
      const txt = [s.name,s.university,s.department||'',...s.teaches,...s.learns].join(' ').toLowerCase();
      return txt.includes(q);
    }
    return true;
  });
}

function setFilter(f) {
  AppState.currentFilter = f;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.toggle('active', t.dataset.filter===f));
  renderSkillsGrid();
}

function filterSkills() { renderSkillsGrid(); }

// =====================================================
// Testimonials
// =====================================================
function initTestimonials() {
  setInterval(() => changeTestimonial(1), 5000);
}

function changeTestimonial(dir) {
  const cards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.testimonial-dots .dot');
  cards[AppState.currentTestimonial].classList.remove('active');
  dots[AppState.currentTestimonial].classList.remove('active');
  AppState.currentTestimonial = (AppState.currentTestimonial + dir + cards.length) % cards.length;
  cards[AppState.currentTestimonial].classList.add('active');
  dots[AppState.currentTestimonial].classList.add('active');
}

function goToTestimonial(i) {
  const cards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.testimonial-dots .dot');
  cards[AppState.currentTestimonial].classList.remove('active');
  dots[AppState.currentTestimonial].classList.remove('active');
  AppState.currentTestimonial = i;
  cards[i].classList.add('active');
  dots[i].classList.add('active');
}

// =====================================================
// FAQ Toggle
// =====================================================
function toggleFAQ(el) {
  const isActive = el.classList.contains('active');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
  if (!isActive) el.classList.add('active');
}

// =====================================================
// Modals
// =====================================================
function openModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.add('active'); document.body.style.overflow = 'hidden'; }
}

function closeModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.remove('active'); document.body.style.overflow = ''; }
}

function switchModal(from, to) {
  closeModal(from);
  setTimeout(() => openModal(to), CONFIG.ANIMATION_DURATION);
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelectorAll('.modal.active').forEach(m => closeModal(m.id));
});

// =====================================================
// Profile Modal (Peer View)
// =====================================================
function openProfileModal(skillId) {
  const s = AppState.skills.find(x => x.id === skillId);
  if (!s) return;
  const av = s.avatar.image
    ? `<img src="${s.avatar.image}" alt="${s.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
       <span class="avatar-fallback" style="display:none;background:${s.avatar.gradient}">${s.avatar.initials}</span>`
    : `<span class="avatar-fallback" style="background:${s.avatar.gradient}">${s.avatar.initials}</span>`;

  document.getElementById('profileModalContent').innerHTML = `
    <div class="profile-header">
      <div class="profile-avatar">${av}</div>
      <div class="profile-info">
        <h2>${s.name}</h2>
        <p class="profile-uni"><i class="fas fa-graduation-cap"></i> ${s.university}</p>
        <p style="font-size:13px;color:var(--accent-cyan);margin-top:4px">
          <i class="fas fa-building"></i> ${s.department||'N/A'} &nbsp;|&nbsp; Year ${s.year||'?'}
        </p>
        <div class="profile-badges">
          <span class="profile-badge ${s.online?'online':''}">${s.online?'Online':'Offline'}</span>
          <span class="profile-badge">${s.level}</span>
        </div>
      </div>
    </div>
    <div class="profile-stats">
      <div class="profile-stat"><div class="profile-stat-value">${s.rating}</div><div class="profile-stat-label">Rating</div></div>
      <div class="profile-stat"><div class="profile-stat-value">${s.exchanges}</div><div class="profile-stat-label">Connections</div></div>
      <div class="profile-stat"><div class="profile-stat-value">${s.teaches.length+s.learns.length}</div><div class="profile-stat-label">Skills</div></div>
    </div>
    <div class="profile-section">
      <h3><i class="fas fa-chalkboard-teacher"></i> Skills to Teach</h3>
      <div class="profile-skills">${s.teaches.map(x=>`<span class="profile-skill">${x}</span>`).join('')}</div>
    </div>
    <div class="profile-section">
      <h3><i class="fas fa-book-reader"></i> Skills to Learn</h3>
      <div class="profile-skills">${s.learns.map(x=>`<span class="profile-skill learn">${x}</span>`).join('')}</div>
    </div>
    <div class="profile-actions">
      <button class="btn btn-primary" onclick="initiateExchange(${s.id})"><i class="fas fa-video"></i> Start Video Call</button>
      <button class="btn btn-outline" onclick="closeModal('profileModal')"><i class="fas fa-comment"></i> Send Message</button>
    </div>`;
  openModal('profileModal');
}

// =====================================================
// Registration Multi-step
// =====================================================
let currentStep = 1;

function nextStep(step) {
  if (!validateStep(currentStep)) return;
  document.querySelector(`.step[data-step="${currentStep}"]`).classList.remove('active');
  document.querySelector(`.step[data-step="${currentStep}"]`).classList.add('completed');
  document.querySelector(`.step[data-step="${step}"]`).classList.add('active');
  document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
  document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');
  currentStep = step;
}

function prevStep(step) {
  document.querySelector(`.step[data-step="${currentStep}"]`).classList.remove('active');
  document.querySelector(`.step[data-step="${step}"]`).classList.remove('completed');
  document.querySelector(`.step[data-step="${step}"]`).classList.add('active');
  document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
  document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');
  currentStep = step;
}

function validateStep(step) {
  const el = document.querySelector(`.form-step[data-step="${step}"]`);
  let valid = true, msg = 'Please fill in all required fields.';
  el.querySelectorAll('input[required]:not([type="checkbox"]),select[required]').forEach(inp => {
    if (!inp.value.trim()) {
      valid = false;
      inp.style.borderColor = '#ef4444';
      setTimeout(() => inp.style.borderColor = '', 2500);
    }
  });
  el.querySelectorAll('input[type="checkbox"][required]').forEach(cb => {
    if (!cb.checked) { valid = false; msg = 'Please accept the Terms of Service and Privacy Policy.'; }
  });
  if (step === 3 && AppState.teachSkills.length === 0) {
    valid = false;
    msg = 'Please add at least one skill you can teach.';
  }
  if (!valid) showToast('error', 'Required', msg);
  return valid;
}

// =====================================================
// Skill Tags
// =====================================================
function addSkillTag(event, type) {
  if (event.key !== 'Enter') return;
  event.preventDefault();
  const val = event.target.value.trim();
  if (!val) return;
  const tags = type === 'teachSkills' ? AppState.teachSkills : AppState.learnSkills;
  if (tags.includes(val)) { showToast('error','Duplicate','Already added.'); return; }
  if (tags.length >= 5) { showToast('error','Limit','Max 5 skills.'); return; }
  tags.push(val);
  event.target.value = '';
  renderSkillTags(type);
}

function renderSkillTags(type) {
  const tags = type === 'teachSkills' ? AppState.teachSkills : AppState.learnSkills;
  const c = document.getElementById(`${type}Tags`);
  if (!c) return;
  c.innerHTML = tags.map((t,i) => `
    <span class="skill-input-tag">${t}
      <button type="button" onclick="removeSkillTag('${type}',${i})"><i class="fas fa-times"></i></button>
    </span>`).join('');
}

function removeSkillTag(type, index) {
  const tags = type === 'teachSkills' ? AppState.teachSkills : AppState.learnSkills;
  tags.splice(index, 1);
  renderSkillTags(type);
}

// =====================================================
// Password Strength
// =====================================================
function initPasswordStrength() {
  const inp = document.getElementById('regPassword');
  if (inp) inp.addEventListener('input', () => {
    const pw = inp.value;
    const sc = document.getElementById('passwordStrength');
    if (!pw) { sc.innerHTML=''; return; }
    let str = 0;
    if (pw.length>=8) str++;
    if (pw.length>=12) str++;
    if (/[a-z]/.test(pw)&&/[A-Z]/.test(pw)) str++;
    if (/\d/.test(pw)) str++;
    if (/[^a-zA-Z0-9]/.test(pw)) str++;
    const cls = str>=4?'strong':str>=2?'medium':'weak';
    sc.innerHTML = `<div class="password-strength-bar ${cls}"></div>`;
  });
}

function togglePassword(id) {
  const inp = document.getElementById(id);
  const ic = inp.parentElement.querySelector('.password-toggle i');
  if (inp.type==='password') { inp.type='text'; ic.className='fas fa-eye-slash'; }
  else { inp.type='password'; ic.className='fas fa-eye'; }
}

// =====================================================
// LOGIN — use unified store
// =====================================================
function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  const user = getUserByEmail(email);
  if (!user) {
    showToast('error','Not Found','No account found with that email. Please register.');
    return;
  }
  if (user.password !== btoa(password)) {
    showToast('error','Wrong Password','Incorrect password. Please try again.');
    return;
  }

  AppState.currentUser = user;
  saveSession(email);
  closeModal('loginModal');
  showToast('success','Welcome Back!',`Signed in as ${user.name}.`);
  onUserLoggedIn();
}

// =====================================================
// REGISTER — save to unified store
// =====================================================
function handleRegister(event) {
  event.preventDefault();
  if (!validateStep(3)) return;

  const email = document.getElementById('regEmail').value.trim();
  if (getUserByEmail(email)) {
    showToast('error','Already Registered','An account with this email already exists. Please sign in.');
    return;
  }

  const password = document.getElementById('regPassword').value;
  const name = document.getElementById('regName').value.trim();
  const university = document.getElementById('regUniversity').value.trim();
  const department = document.getElementById('regDepartment').value.trim();
  const course = document.getElementById('regCourse').value.trim();
  const year = document.getElementById('regYear').value;
  const rollNo = document.getElementById('regRollNo').value.trim();
  const bio = document.getElementById('regBio').value.trim();

  const userData = {
    id:         Date.now(),
    name, email,
    password:   btoa(password),      // basic encoding (not production-grade)
    university, department, course, year, rollNo, bio,
    teachSkills: [...AppState.teachSkills],
    learnSkills:  [...AppState.learnSkills],
    registeredAt: new Date().toISOString(),
    // Management data
    attendance:   [],   // [{date, status:'present'|'absent'}]
    tasks:        [],   // [{id,title,subject,due,priority,done,notes}]
    grades:       [],   // [{subject,semester,score,credits}]
    connections:  [],   // [userId strings]
    avatar:       { initials: getInitials(name), gradient: getRandomGradient() }
  };

  saveUser(userData);
  AppState.currentUser = userData;
  saveSession(email);

  // Add to peer grid
  AppState.skills.unshift({
    id: userData.id,
    name: userData.name,
    university: userData.university,
    department: userData.department,
    avatar: userData.avatar,
    teaches: userData.teachSkills,
    learns:  userData.learnSkills,
    category: detectCategory(userData.teachSkills),
    rating: 5.0, exchanges: 0, online: true, level: 'Beginner', year: userData.year
  });

  closeModal('registerModal');
  resetRegistrationForm();
  renderSkillsGrid();
  showToast('success','Welcome to A³D!',`Account created for ${name}!`);
  onUserLoggedIn();
  setTimeout(() => scrollToSection('management'), 600);
}

function resetRegistrationForm() {
  document.getElementById('registerForm').reset();
  AppState.teachSkills = [];
  AppState.learnSkills = [];
  renderSkillTags('teachSkills');
  renderSkillTags('learnSkills');
  currentStep = 1;
  document.querySelectorAll('.step').forEach((s,i) => {
    s.classList.remove('active','completed');
    if (i===0) s.classList.add('active');
  });
  document.querySelectorAll('.form-step').forEach((s,i) => {
    s.classList.remove('active');
    if (i===0) s.classList.add('active');
  });
}

// =====================================================
// ON USER LOGGED IN — update UI & dashboard
// =====================================================
function onUserLoggedIn() {
  updateNavForLoggedInUser();
  showDashboardPanel();
  showManagementDashboard();
  renderDashboard();
}

function updateNavForLoggedInUser() {
  const nav = document.getElementById('navActions');
  if (!nav || !AppState.currentUser) return;
  const u = AppState.currentUser;
  const initials = getInitials(u.name);
  nav.innerHTML = `
    <div class="user-menu">
      <div class="user-avatar-small" style="background:${u.avatar?.gradient||'var(--gradient-primary)'}">
        ${initials}
      </div>
      <span class="user-greeting">Hi, ${u.name.split(' ')[0]}</span>
      <button class="btn btn-ghost btn-sm" onclick="handleLogout()">
        <i class="fas fa-sign-out-alt"></i> Logout
      </button>
    </div>`;
}

function handleLogout() {
  AppState.currentUser = null;
  clearSession();
  document.getElementById('navActions').innerHTML = `
    <button class="btn btn-ghost" onclick="openModal('loginModal')">Sign In</button>
    <button class="btn btn-primary" onclick="openModal('registerModal')">Get Started</button>`;
  document.getElementById('dashboardPanel').style.display = 'none';
  const locked = document.getElementById('managementLocked');
  const mgmt = document.getElementById('managementDashboard');
  if (locked) locked.style.display = 'flex';
  if (mgmt) mgmt.style.display = 'none';
  showToast('info','Logged Out','You have been signed out.');
}

function showDashboardPanel() {
  const panel = document.getElementById('dashboardPanel');
  if (!panel || !AppState.currentUser) return;
  panel.style.display = 'block';
  const u = AppState.currentUser;
  document.getElementById('dashUserName').textContent = u.name.split(' ')[0];
  document.getElementById('dashUserMeta').textContent =
    `${u.department||'—'} · ${u.university||'—'} · Year ${u.year||'?'}`;
  document.getElementById('dashAttendance').textContent = calcAttendancePct(u) + '%';
  const pending = (u.tasks||[]).filter(t=>!t.done).length;
  document.getElementById('dashTasks').textContent = pending;
  document.getElementById('dashConnections').textContent = (u.connections||[]).length;
  document.getElementById('dashGPA').textContent = calcGPA(u);
}

function showManagementDashboard() {
  const locked = document.getElementById('managementLocked');
  const mgmt   = document.getElementById('managementDashboard');
  if (locked) locked.style.display = 'none';
  if (mgmt)   mgmt.style.display = 'block';
}

// =====================================================
// Management Dashboard Rendering
// =====================================================
function switchMgmtTab(tab) {
  document.querySelectorAll('.mgmt-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.mgmt-pane').forEach(p => p.classList.remove('active'));
  const tabEl = document.getElementById('tab-'+tab);
  const paneEl = document.getElementById('pane-'+tab);
  if (tabEl)  tabEl.classList.add('active');
  if (paneEl) paneEl.classList.add('active');
  if (tab === 'docs') renderDocs();
}

function renderDashboard() {
  if (!AppState.currentUser) return;
  renderOverview();
  renderAttendance();
  renderTasks();
  renderAcademics();
  renderPeers();
  renderDocs();
}

function renderOverview() {
  const u = AppState.currentUser;
  const initials = getInitials(u.name);
  const el = id => document.getElementById(id);

  if (el('ovAvatar')) { el('ovAvatar').textContent = initials; el('ovAvatar').style.background = u.avatar?.gradient||'var(--gradient-primary)'; }
  if (el('ovName')) el('ovName').textContent = u.name;
  if (el('ovDept')) el('ovDept').innerHTML = `<i class="fas fa-building"></i> ${u.department||'—'}`;
  if (el('ovYear')) el('ovYear').innerHTML = `<i class="fas fa-calendar"></i> Year ${u.year||'?'} — ${u.course||'—'}`;
  if (el('ovCollege')) el('ovCollege').innerHTML = `<i class="fas fa-university"></i> ${u.university||'—'}`;

  if (el('ovSkills')) {
    const skills = [...(u.teachSkills||[]),...(u.learnSkills||[])].slice(0,5);
    el('ovSkills').innerHTML = skills.map(s=>`<span class="skill-tag" style="margin:2px">${s}</span>`).join('');
  }

  const att = calcAttendancePct(u);
  if (el('ovAttendancePct')) el('ovAttendancePct').textContent = att+'%';
  if (el('ovAttendBar')) el('ovAttendBar').style.width = att+'%';

  const total = (u.tasks||[]).length;
  const done  = (u.tasks||[]).filter(t=>t.done).length;
  if (el('ovTasksDone')) el('ovTasksDone').textContent = `${done}/${total}`;
  if (el('ovTaskBar')) el('ovTaskBar').style.width = total?((done/total)*100)+'%':'0%';

  const gpa = parseFloat(calcGPA(u));
  if (el('ovGPA')) el('ovGPA').textContent = gpa||'—';
  if (el('ovGPABar')) el('ovGPABar').style.width = gpa?(gpa/10*100)+'%':'0%';

  if (el('ovConnections')) el('ovConnections').textContent = (u.connections||[]).length;
}

function calcAttendancePct(u) {
  const att = u.attendance||[];
  if (!att.length) return 0;
  const present = att.filter(a=>a.status==='present').length;
  return Math.round((present/att.length)*100);
}

function calcGPA(u) {
  const grades = u.grades||[];
  if (!grades.length) return '—';
  const parsed = grades.map(g => {
    const n = parseFloat(g.score);
    return isNaN(n) ? gradeToGPA(g.score) : n;
  }).filter(n => n!==null);
  if (!parsed.length) return '—';
  return (parsed.reduce((a,b)=>a+b,0)/parsed.length).toFixed(2);
}

function gradeToGPA(grade) {
  const map = {'O':10,'A+':9,'A':8,'B+':7,'B':6,'C':5,'F':0};
  return map[grade.toUpperCase()] ?? null;
}

function renderAttendance() {
  const u = AppState.currentUser;
  const att = u.attendance||[];
  const sum = document.getElementById('attendanceSummary');
  const log = document.getElementById('attendanceLog');
  if (!sum||!log) return;

  const pct = calcAttendancePct(u);
  const present = att.filter(a=>a.status==='present').length;
  const absent  = att.filter(a=>a.status==='absent').length;
  sum.innerHTML = `
    <div class="att-summary-cards">
      <div class="att-card present"><i class="fas fa-check-circle"></i><span>${present}</span><label>Present</label></div>
      <div class="att-card absent"><i class="fas fa-times-circle"></i><span>${absent}</span><label>Absent</label></div>
      <div class="att-card pct"><i class="fas fa-percent"></i><span>${pct}%</span><label>Attendance</label></div>
    </div>
    <div class="attendance-bar-wrap"><div class="attendance-bar"><div class="attendance-fill" style="width:${pct}%"></div></div></div>`;

  if (!att.length) {
    log.innerHTML = '<p class="empty-state"><i class="fas fa-calendar-times"></i> No attendance records yet. Click "Mark Today".</p>';
    return;
  }
  const sorted = [...att].reverse();
  log.innerHTML = `<table class="att-table"><thead><tr><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody>
    ${sorted.map((a,i)=>`<tr>
      <td>${formatDate(a.date)}</td>
      <td><span class="att-badge ${a.status}">${a.status}</span></td>
      <td><button class="btn btn-sm" style="background:none;color:var(--accent-red)" onclick="deleteAttendance(${att.length-1-i})"><i class="fas fa-trash"></i></button></td>
    </tr>`).join('')}
    </tbody></table>`;
}

function markAttendance() {
  const today = new Date().toISOString().split('T')[0];
  const u = AppState.currentUser;
  if ((u.attendance||[]).find(a=>a.date===today)) {
    showToast('info','Already Marked','Attendance already recorded for today.');
    return;
  }
  u.attendance = u.attendance||[];
  u.attendance.push({ date: today, status: 'present' });
  saveUser(u);
  refreshDashboard();
  showToast('success','Attendance Marked','Marked present for today!');
}

function deleteAttendance(index) {
  AppState.currentUser.attendance.splice(index,1);
  saveUser(AppState.currentUser);
  refreshDashboard();
}

function renderTasks() {
  const tasks = AppState.currentUser.tasks||[];
  const list = document.getElementById('tasksList');
  if (!list) return;
  if (!tasks.length) {
    list.innerHTML = '<p class="empty-state"><i class="fas fa-clipboard"></i> No tasks yet. Click "New Task".</p>';
    return;
  }
  const sorted = [...tasks].sort((a,b) => {
    if (a.done !== b.done) return a.done?1:-1;
    const pa = {high:0,medium:1,low:2}[a.priority]||1;
    const pb = {high:0,medium:1,low:2}[b.priority]||1;
    return pa-pb;
  });
  list.innerHTML = sorted.map(t => `
    <div class="task-item ${t.done?'done':''} priority-${t.priority}">
      <div class="task-check" onclick="toggleTask(${t.id})">
        <i class="fas ${t.done?'fa-check-circle':'fa-circle'}"></i>
      </div>
      <div class="task-info">
        <h4>${t.title}</h4>
        <p>${t.subject?`<i class="fas fa-book"></i> ${t.subject} &nbsp;`:''}
           ${t.due?`<i class="fas fa-calendar"></i> ${formatDate(t.due)}`:''}
        </p>
        ${t.notes?`<p class="task-notes">${t.notes}</p>`:''}
      </div>
      <div class="task-meta">
        <span class="priority-badge ${t.priority}">${t.priority}</span>
        <button class="btn btn-sm" style="background:none;color:var(--accent-red)" onclick="deleteTask(${t.id})">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </div>`).join('');
}

function addTask(event) {
  event.preventDefault();
  const u = AppState.currentUser;
  u.tasks = u.tasks||[];
  u.tasks.push({
    id:       Date.now(),
    title:    document.getElementById('taskTitle').value.trim(),
    subject:  document.getElementById('taskSubject').value.trim(),
    due:      document.getElementById('taskDue').value,
    priority: document.getElementById('taskPriority').value,
    notes:    document.getElementById('taskNotes').value.trim(),
    done:     false
  });
  saveUser(u);
  closeModal('taskModal');
  event.target.reset();
  refreshDashboard();
  showToast('success','Task Added','Your task has been saved!');
}

function toggleTask(id) {
  const u = AppState.currentUser;
  const t = u.tasks.find(x=>x.id===id);
  if (t) { t.done = !t.done; saveUser(u); refreshDashboard(); }
}

function deleteTask(id) {
  const u = AppState.currentUser;
  u.tasks = u.tasks.filter(t=>t.id!==id);
  saveUser(u);
  refreshDashboard();
}

function renderAcademics() {
  const grades = AppState.currentUser.grades||[];
  const rec = document.getElementById('academicRecords');
  if (!rec) return;
  if (!grades.length) {
    rec.innerHTML = '<p class="empty-state"><i class="fas fa-graduation-cap"></i> No academic records yet. Click "Add Grade".</p>';
    return;
  }
  const byMonthGPA = calcGPA(AppState.currentUser);
  rec.innerHTML = `
    <div class="gpa-banner">Overall GPA: <strong>${byMonthGPA}</strong></div>
    <table class="grade-table">
      <thead><tr><th>Subject</th><th>Semester</th><th>Grade</th><th>Credits</th><th></th></tr></thead>
      <tbody>
        ${grades.map((g,i)=>`<tr>
          <td>${g.subject}</td><td>${g.semester}</td>
          <td><span class="grade-badge">${g.score}</span></td>
          <td>${g.credits||'—'}</td>
          <td><button class="btn btn-sm" style="background:none;color:var(--accent-red)" onclick="deleteGrade(${i})"><i class="fas fa-trash"></i></button></td>
        </tr>`).join('')}
      </tbody>
    </table>`;
}

function addGrade(event) {
  event.preventDefault();
  const u = AppState.currentUser;
  u.grades = u.grades||[];
  u.grades.push({
    subject:  document.getElementById('gradeSubject').value.trim(),
    semester: document.getElementById('gradeSemester').value,
    score:    document.getElementById('gradeScore').value.trim(),
    credits:  document.getElementById('gradeCredits').value
  });
  saveUser(u);
  closeModal('gradeModal');
  event.target.reset();
  refreshDashboard();
  showToast('success','Grade Added','Academic record saved!');
}

function deleteGrade(index) {
  AppState.currentUser.grades.splice(index,1);
  saveUser(AppState.currentUser);
  refreshDashboard();
}

function renderPeers() {
  const u = AppState.currentUser;
  const list = document.getElementById('peersList');
  if (!list) return;
  const myConns = u.connections||[];
  if (!myConns.length) {
    list.innerHTML = '<p class="empty-state"><i class="fas fa-users"></i> No peer connections yet. Browse the Connect section and click "Connect"!</p>';
    return;
  }
  list.innerHTML = myConns.map(cid => {
    const peer = AppState.skills.find(s => String(s.id)===String(cid));
    if (!peer) return '';
    return `<div class="peer-item">
      <div class="peer-avatar" style="background:${peer.avatar.gradient}">${peer.avatar.initials}</div>
      <div class="peer-info">
        <h4>${peer.name}</h4>
        <p>${peer.university} · ${peer.department||'—'}</p>
        <p class="peer-skills">${peer.teaches.slice(0,2).join(', ')}</p>
      </div>
      <button class="btn btn-sm btn-outline" onclick="openProfileModal(${peer.id})">View</button>
    </div>`;
  }).join('');
}

function refreshDashboard() {
  showDashboardPanel();
  renderDashboard();
}

// =====================================================
// Exchange / Connect
// =====================================================
function initiateExchange(skillId) {
  if (!AppState.currentUser) {
    showToast('info','Sign In Required','Please sign in to connect with students.');
    openModal('loginModal');
    return;
  }
  const u = AppState.currentUser;
  u.connections = u.connections||[];
  const sid = String(skillId);
  if (u.connections.includes(sid)) {
    showToast('info','Already Connected','You are already connected with this student.');
    return;
  }
  u.connections.push(sid);
  saveUser(u);
  const peer = AppState.skills.find(s=>s.id===skillId);
  showToast('success','Connection Sent!',`Request sent to ${peer?.name||'student'}.`);
  closeModal('profileModal');
  refreshDashboard();
}

// =====================================================
// Contact / Misc Forms
// =====================================================
function submitContactForm(event) {
  event.preventDefault();
  showToast('success','Message Sent!','We\'ll get back to you within 24 hours.');
  event.target.reset();
}

function submitSalesForm(event) {
  event.preventDefault();
  showToast('success','Request Submitted!','Our team will contact you shortly.');
  closeModal('contactModal');
  event.target.reset();
}

function subscribeNewsletter(event) {
  event.preventDefault();
  showToast('success','Subscribed!','Thanks for joining our newsletter.');
  event.target.reset();
}

// =====================================================
// Toast Notifications
// =====================================================
function showToast(type, title, message) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success:'fa-check', error:'fa-exclamation', info:'fa-info' };
  toast.innerHTML = `
    <div class="toast-icon"><i class="fas ${icons[type]||'fa-info'}"></i></div>
    <div class="toast-content"><h4>${title}</h4><p>${message}</p></div>
    <button class="toast-close" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), CONFIG.ANIMATION_DURATION);
  }, CONFIG.TOAST_DURATION);
}

// =====================================================
// Scroll Animations
// =====================================================
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('animate-in'); observer.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('[data-aos]').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
  });

  const style = document.createElement('style');
  style.textContent = '.animate-in { opacity:1 !important; transform:translateY(0) !important; }';
  document.head.appendChild(style);
}

// =====================================================
// Utility
// =====================================================
function debounce(fn, wait) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), wait); };
}

function getInitials(name) {
  return name.split(' ').map(w=>w[0]).join('').toUpperCase().substring(0,2);
}

function getRandomGradient() {
  const g = [
    'linear-gradient(135deg,#667eea,#764ba2)',
    'linear-gradient(135deg,#f093fb,#f5576c)',
    'linear-gradient(135deg,#4facfe,#00f2fe)',
    'linear-gradient(135deg,#fa709a,#fee140)',
    'linear-gradient(135deg,#a18cd1,#fbc2eb)',
    'linear-gradient(135deg,#ff9a9e,#fecfef)',
    'linear-gradient(135deg,#a1c4fd,#c2e9fb)',
    'linear-gradient(135deg,#f6d365,#fda085)'
  ];
  return g[Math.floor(Math.random()*g.length)];
}

function detectCategory(skills) {
  const cats = {
    technology: ['python','javascript','react','java','web','coding','ml','ai','data','cloud','aws','node','html','css','sql','devops','flutter'],
    creative:   ['design','art','photoshop','figma','video','editing','photography','animation','ui','ux','branding'],
    language:   ['english','french','spanish','german','japanese','mandarin','hindi','chinese','korean'],
    music:      ['guitar','piano','singing','music','violin','drums','production'],
    academic:   ['math','physics','chemistry','calculus','statistics','biology','economics','accounting']
  };
  const lower = skills.map(s=>s.toLowerCase()).join(' ');
  for (const [cat, kws] of Object.entries(cats)) {
    if (kws.some(k => lower.includes(k))) return cat;
  }
  return 'technology';
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
}

function openSection(id) { scrollToSection(id); }

// =====================================================
// Global exports
// =====================================================
Object.assign(window, {
  openModal, closeModal, switchModal, scrollToSection, openSection,
  setFilter, filterSkills, changeTestimonial, goToTestimonial,
  toggleFAQ, togglePassword, nextStep, prevStep,
  addSkillTag, removeSkillTag, handleLogin, handleRegister,
  submitContactForm, submitSalesForm, subscribeNewsletter,
  openProfileModal, initiateExchange, handleLogout,
  switchMgmtTab, markAttendance, deleteAttendance,
  addTask, toggleTask, deleteTask,
  addGrade, deleteGrade
});

// =====================================================
// DOCUMENT MANAGEMENT � Add, View, Edit, Delete, Share
// =====================================================
let _currentDocFilter = 'all';
let _viewingDocId = null;

function renderDocs(filter) {
  if (filter !== undefined) _currentDocFilter = filter;
  const u = AppState.currentUser;
  if (!u) return;

  const docs = (u.documents || []).filter(d =>
    _currentDocFilter === 'all' || d.type === _currentDocFilter
  );

  // Update filter tab active state
  document.querySelectorAll('[data-docfilter]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.docfilter === _currentDocFilter);
  });

  const list = document.getElementById('docsList');
  if (!list) return;

  if (!docs.length) {
    const msg = _currentDocFilter === 'all'
      ? 'No documents yet. Click "Add Document" to get started.'
      : `No ${_currentDocFilter}s found.`;
    list.innerHTML = `<p class="empty-state">
      <i class="fas fa-folder-open"></i> ${msg}</p>`;
    return;
  }

  const iconMap = {
    assignment: 'fa-file-alt',
    notes:      'fa-sticky-note',
    certificate:'fa-certificate',
    other:      'fa-file'
  };

  list.innerHTML = docs.slice().reverse().map(d => `
    <div class="doc-card" id="doccard-${d.id}">
      <div class="doc-icon ${d.type}">
        <i class="fas ${iconMap[d.type] || 'fa-file'}"></i>
      </div>
      <div class="doc-body">
        <h4>${escapeHtml(d.title)}</h4>
        <p>${escapeHtml(d.description || 'No description')}</p>
        <div class="doc-meta">
          <span class="doc-type-badge ${d.type}">${d.type}</span>
          ${d.subject ? `<span><i class="fas fa-book"></i> ${escapeHtml(d.subject)}</span>` : ''}
          <span><i class="fas fa-clock"></i> ${formatDate(d.updatedAt || d.createdAt)}</span>
          ${(d.sharedWith||[]).length ? `<span><i class="fas fa-share-alt"></i> Shared with ${d.sharedWith.length}</span>` : ''}
        </div>
      </div>
      <div class="doc-actions">
        <button class="doc-btn view-btn"   onclick="viewDoc(${d.id})">   <i class="fas fa-eye"></i> View</button>
        <button class="doc-btn edit-btn"   onclick="editDoc(${d.id})">   <i class="fas fa-edit"></i> Edit</button>
        <button class="doc-btn share-btn"  onclick="shareDoc(${d.id})">  <i class="fas fa-share-alt"></i> Share</button>
        <button class="doc-btn delete-btn" onclick="deleteDoc(${d.id})"> <i class="fas fa-trash"></i> Delete</button>
      </div>
    </div>`).join('');
}

function filterDocs(type) {
  renderDocs(type);
}

function saveDocument(event) {
  event.preventDefault();
  const u = AppState.currentUser;
  u.documents = u.documents || [];

  const editId = parseInt(document.getElementById('docEditId').value) || null;
  const now = new Date().toISOString();

  if (editId) {
    // EDIT existing
    const doc = u.documents.find(d => d.id === editId);
    if (doc) {
      doc.title       = document.getElementById('docTitle').value.trim();
      doc.type        = document.getElementById('docType').value;
      doc.subject     = document.getElementById('docSubject').value.trim();
      doc.description = document.getElementById('docDescription').value.trim();
      doc.content     = document.getElementById('docContent').value.trim();
      doc.updatedAt   = now;
    }
    showToast('success', 'Document Updated', `"${doc.title}" has been saved.`);
  } else {
    // ADD new
    const doc = {
      id:          Date.now(),
      title:       document.getElementById('docTitle').value.trim(),
      type:        document.getElementById('docType').value,
      subject:     document.getElementById('docSubject').value.trim(),
      description: document.getElementById('docDescription').value.trim(),
      content:     document.getElementById('docContent').value.trim(),
      sharedWith:  [],
      createdAt:   now,
      updatedAt:   now
    };
    u.documents.push(doc);
    showToast('success', 'Document Added', `"${doc.title}" saved to your documents.`);
  }

  saveUser(u);
  closeModal('docAddModal');
  event.target.reset();
  document.getElementById('docEditId').value = '';
  document.getElementById('docModalTitle').textContent = 'Add Document';
  document.getElementById('docSaveBtn').innerHTML = '<i class="fas fa-save"></i> Save Document';
  renderDocs();
  refreshDashboard();
}

function viewDoc(id) {
  const u = AppState.currentUser;
  const doc = (u.documents || []).find(d => d.id === id);
  if (!doc) return;
  _viewingDocId = id;

  document.getElementById('viewDocTitle').textContent = doc.title;
  document.getElementById('viewDocMeta').textContent  =
    `${doc.type} � ${doc.subject || 'No subject'} � ${formatDate(doc.updatedAt || doc.createdAt)}`;
  document.getElementById('viewDocDesc').textContent   = doc.description || 'No description provided.';
  document.getElementById('viewDocContent').textContent = doc.content || 'No content.';

  const sharedSection = document.getElementById('viewDocSharedSection');
  const sharedList    = document.getElementById('viewDocShared');
  if ((doc.sharedWith || []).length) {
    sharedSection.style.display = 'block';
    sharedList.innerHTML = doc.sharedWith.map(e =>
      `<span class="doc-shared-item">${escapeHtml(e)}</span>`).join('');
  } else {
    sharedSection.style.display = 'none';
  }
  openModal('docViewModal');
}

function editDocFromView() {
  closeModal('docViewModal');
  if (_viewingDocId) editDoc(_viewingDocId);
}

function shareFromView() {
  closeModal('docViewModal');
  if (_viewingDocId) shareDoc(_viewingDocId);
}

function deleteFromView() {
  closeModal('docViewModal');
  if (_viewingDocId) deleteDoc(_viewingDocId);
}

function editDoc(id) {
  const u = AppState.currentUser;
  const doc = (u.documents || []).find(d => d.id === id);
  if (!doc) return;

  document.getElementById('docEditId').value          = doc.id;
  document.getElementById('docTitle').value           = doc.title;
  document.getElementById('docType').value            = doc.type;
  document.getElementById('docSubject').value         = doc.subject || '';
  document.getElementById('docDescription').value     = doc.description || '';
  document.getElementById('docContent').value         = doc.content || '';
  document.getElementById('docModalTitle').textContent = 'Edit Document';
  document.getElementById('docSaveBtn').innerHTML     = '<i class="fas fa-save"></i> Update Document';

  openModal('docAddModal');
}

function deleteDoc(id) {
  const u = AppState.currentUser;
  const idx = (u.documents || []).findIndex(d => d.id === id);
  if (idx === -1) return;
  const title = u.documents[idx].title;
  u.documents.splice(idx, 1);
  saveUser(u);
  renderDocs();
  refreshDashboard();
  showToast('info', 'Document Deleted', `"${title}" has been removed.`);
}

function shareDoc(id) {
  const u = AppState.currentUser;
  const doc = (u.documents || []).find(d => d.id === id);
  if (!doc) return;

  document.getElementById('shareDocId').value         = id;
  document.getElementById('shareDocName').textContent = `"${doc.title}"`;
  document.getElementById('shareEmail').value         = '';

  const list = document.getElementById('shareDocCurrentList');
  list.innerHTML = (doc.sharedWith || []).length
    ? doc.sharedWith.map(e => `<span class="doc-shared-item">${escapeHtml(e)}</span>`).join('')
    : '<span style="color:var(--text-muted);font-size:13px">No one yet</span>';

  openModal('docShareModal');
}

function confirmShare(event) {
  event.preventDefault();
  const u   = AppState.currentUser;
  const id  = parseInt(document.getElementById('shareDocId').value);
  const email = document.getElementById('shareEmail').value.trim().toLowerCase();
  const doc   = (u.documents || []).find(d => d.id === id);
  if (!doc) return;

  doc.sharedWith = doc.sharedWith || [];
  if (doc.sharedWith.includes(email)) {
    showToast('info', 'Already Shared', `This document is already shared with ${email}.`);
    return;
  }
  doc.sharedWith.push(email);
  saveUser(u);

  // Update the list inside the share modal
  const list = document.getElementById('shareDocCurrentList');
  list.innerHTML = doc.sharedWith.map(e => `<span class="doc-shared-item">${escapeHtml(e)}</span>`).join('');
  document.getElementById('shareEmail').value = '';

  showToast('success', 'Shared!', `Document shared with ${email}.`);
  renderDocs();
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g,'&amp;')
            .replace(/</g,'<')
            .replace(/>/g,'&gt;')
            .replace(/"/g,'&quot;');
}

// Export new document functions
Object.assign(window, {
  filterDocs, saveDocument, viewDoc, editDoc, deleteDoc, shareDoc, confirmShare,
  editDocFromView, shareFromView, deleteFromView
});
