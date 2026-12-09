const TEXT = {
  en: {
    title: "Smart AI Freelance & Services Marketplace",
    nlpHeading: "Smart Assistant — Tell us what you want to do",
    nlpHint: 'Type in English, Sinhala, or Tamil. Example: "register as freelancer named Kavindu"',
    nlpBtn: "Fill Form for Me",
    tabLogin: "Sign In",
    tabSignup: "Sign Up",
    role: "Select Role",
    name: "Full Name",
    email: "Email",
    pass: "Password",
    extra: "NIC / Business Reg / Staff Code",
    continueBtn: "Continue to Verification",
    verifyHeading: "Verification Required",
    otpLabel: "Enter 6-Digit Verification Code",
    verifyBtn: "Verify & Enter",
    backBtn: "Back",
    logoutBtn: "Sign Out"
  },
  si: {
    title: "ස්මාර්ට් AI වෘත්තීය සහ සේවා වෙළඳපොළ",
    nlpHeading: "ස්මාර්ට් සහායක — ඔබට අවශ්‍ය දේ සරලව ටයිප් කරන්න",
    nlpHint: 'සිංහල, දෙමළ හෝ ඉංග්‍රීසියෙන් ටයිප් කරන්න. උදා: "මට client කෙනෙක් විදියට ලියාපදිංචි වෙන්න ඕනේ"',
    nlpBtn: "පෝරමය පුරවන්න",
    tabLogin: "පිවිසෙන්න",
    tabSignup: "ලියාපදිංචි වන්න",
    role: "භූමිකාව තෝරන්න",
    name: "සම්පූර්ණ නම",
    email: "විද්‍යුත් තැපෑල",
    pass: "මුරපදය",
    extra: "NIC / ව්‍යාපාර අංකය / Staff කේතය",
    continueBtn: "සත්‍යාපනයට යන්න",
    verifyHeading: "සත්‍යාපනය අවශ්‍යයි",
    otpLabel: "ඉලක්කම් 6ක කේතය ඇතුළත් කරන්න",
    verifyBtn: "සත්‍යාපනය කර පිවිසෙන්න",
    backBtn: "ආපසු",
    logoutBtn: "පිටවන්න"
  },
  ta: {
    title: "ஸ்மார்ட் AI சுயாதீன மற்றும் சேவை சந்தை",
    nlpHeading: "ஸ்மார்ட் உதவியாளர் — நீங்கள் என்ன செய்ய விரும்புகிறீர்கள்?",
    nlpHint: 'தமிழ், சிங்களம் அல்லது ஆங்கிலத்தில் தட்டச்சு செய்யவும். எ.கா: "நான் Admin ஆக உள்நுழைய வேண்டும்"',
    nlpBtn: "படிவத்தை நிரப்பு",
    tabLogin: "உள்நுழை",
    tabSignup: "பதிவு செய்",
    role: "பங்கைத் தேர்ந்தெடுக்கவும்",
    name: "முழுப் பெயர்",
    email: "மின்னஞ்சல்",
    pass: "கடவுச்சொல்",
    extra: "NIC / பதிவு எண் / Staff குறியீடு",
    continueBtn: "சரிபார்ப்பிற்குச் செல்லவும்",
    verifyHeading: "சரிபார்ப்பு தேவை",
    otpLabel: "6 இலக்க சரிபார்ப்புக் குறியீட்டை உள்ளிடவும்",
    verifyBtn: "சரிபார்த்து நுழைக",
    backBtn: "பின்செல்",
    logoutBtn: "வெளியேறு"
  }
};

function makeAvatarSvg(initials, bg1, bg2) {
  const safe = (initials || "AI").slice(0, 2).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs>
    <rect width="120" height="120" rx="60" fill="url(#g)"/>
    <text x="60" y="72" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="700">${safe}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const PRESET_AVATARS = {
  alex: makeAvatarSvg("SD", "#059669", "#0ea5e9"),
  maya: makeAvatarSvg("HL", "#2563eb", "#7c3aed"),
  dev: makeAvatarSvg("AI", "#d97706", "#ec4899")
};

function getAvatarByEmailOrName(email, name) {
  const found = platformState.users.find((u) => u.email === email || u.name === name);
  if (found && found.avatar) return found.avatar;
  const initials = (name || email || "U")
    .split(/[\s@._-]+/)
    .filter(Boolean)
    .map((p) => p[0])
    .join("")
    .slice(0, 2);
  return makeAvatarSvg(initials, "#4f46e5", "#06b6d4");
}

const STORAGE_KEY = "nexaai_pusl2019_state_v3";

const defaultState = {
  users: [
    { id: 1, name: "Sithmi Deeshana", email: "sithmi@example.lk", pass: "123456", role: "Freelancer", status: "Active", kyc: "NIC-VERIFIED", skills: ["Generative AI", "Natural Language Processing", "Machine Learning"], rate: 45, rating: 4.9, avatar: makeAvatarSvg("SD", "#059669", "#0ea5e9") },
    { id: 2, name: "Kavindu Perera", email: "kavindu@example.lk", pass: "123456", role: "Freelancer", status: "Active", kyc: "NIC-VERIFIED", skills: ["Computer Vision", "Deep Learning"], rate: 50, rating: 4.8, avatar: makeAvatarSvg("KP", "#10b981", "#3b82f6") },
    { id: 3, name: "Horizon Labs Lanka", email: "client@horizonlabs.lk", pass: "123456", role: "Client", status: "Active", kyc: "BR-99412", avatar: makeAvatarSvg("HL", "#2563eb", "#7c3aed") },
    { id: 4, name: "Nimal Admin", email: "admin@aifreelance.lk", pass: "123456", role: "Admin", status: "Active", kyc: "STAFF-01", avatar: makeAvatarSvg("NA", "#d97706", "#ef4444") },
    { id: 5, name: "Kasun Manager", email: "manager@aifreelance.lk", pass: "123456", role: "Manager", status: "Active", kyc: "STAFF-02", avatar: makeAvatarSvg("KM", "#7c3aed", "#ec4899") }
  ],
  skills: ["Machine Learning", "Natural Language Processing", "Computer Vision", "Generative AI", "Data Analytics", "MLOps & Deployment", "Speech & Audio AI"],
  services: [
    { id: 1, freelancerEmail: "sithmi@example.lk", freelancerName: "Sithmi Deeshana", title: "Custom RAG Document Q&A Chatbot", skill: "Generative AI", price: 450, days: 7, rating: 4.9, tier: "Standard" },
    { id: 2, freelancerEmail: "sithmi@example.lk", freelancerName: "Sithmi Deeshana", title: "Sinhala/Tamil/English Sentiment Classifier", skill: "Natural Language Processing", price: 380, days: 5, rating: 5.0, tier: "Pro" },
    { id: 3, freelancerEmail: "kavindu@example.lk", freelancerName: "Kavindu Perera", title: "Automated Defect Detection Vision Model", skill: "Computer Vision", price: 620, days: 10, rating: 4.8, tier: "Enterprise" }
  ],
  projects: [
    {
      id: 1,
      title: "Tri-Lingual Customer Support RAG Bot",
      clientEmail: "client@horizonlabs.lk",
      clientName: "Horizon Labs Lanka",
      skill: "Generative AI",
      summary: "Build a knowledge-base assistant answering policy questions in English, Sinhala, and Tamil.",
      budget: 650,
      status: "Open",
      assignedEmail: null,
      assignedName: null,
      escrowFunded: 0,
      paid: 0,
      qaPassed: false,
      milestones: [
        { name: "Milestone 1: Vector DB & Retrieval Pipeline", amount: 300, status: "Pending" },
        { name: "Milestone 2: Tri-Lingual UI & Accuracy Evaluation", amount: 350, status: "Pending" }
      ]
    },
    {
      id: 2,
      title: "E-Commerce Review Sentiment Pipeline",
      clientEmail: "client@horizonlabs.lk",
      clientName: "Horizon Labs Lanka",
      skill: "Natural Language Processing",
      summary: "Classify 50,000 customer reviews and export weekly analytics dashboard.",
      budget: 450,
      status: "Assigned",
      assignedEmail: "sithmi@example.lk",
      assignedName: "Sithmi Deeshana",
      escrowFunded: 450,
      paid: 225,
      qaPassed: true,
      milestones: [
        { name: "Milestone 1: Data Cleaning & Baseline Model", amount: 225, status: "Released" },
        { name: "Milestone 2: Final API & Evaluation Report", amount: 225, status: "In Review" }
      ]
    }
  ],
  proposals: [
    { id: 1, projectId: 1, freelancerEmail: "sithmi@example.lk", freelancerName: "Sithmi Deeshana", amount: 620, days: 7, pitch: "Experienced with multilingual RAG pipelines and evaluation rubrics.", status: "Submitted" }
  ],
  messages: [
    { projectId: 2, sender: "Horizon Labs Lanka", senderEmail: "client@horizonlabs.lk", text: "Dataset uploaded. Please target >88% F1 score.", time: "10:15 AM" },
    { projectId: 2, sender: "Sithmi Deeshana", senderEmail: "sithmi@example.lk", text: "Milestone 1 completed with 91% F1 score. Ready for review.", time: "02:40 PM" }
  ],
  reviews: [
    { id: 1, projectTitle: "E-Commerce Review Sentiment Pipeline", reviewer: "Horizon Labs Lanka", reviewerEmail: "client@horizonlabs.lk", targetEmail: "sithmi@example.lk", targetName: "Sithmi Deeshana", rating: 5, comment: "Exceeded accuracy targets and delivered clean documentation." }
  ]
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(defaultState));
  } catch (e) {
    return JSON.parse(JSON.stringify(defaultState));
  }
}

let platformState = loadState();
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(platformState));
}

let currentLang = "en";
let currentMode = "login";
let generatedOtp = "";
let pendingSession = null;
let selectedSignupAvatar = PRESET_AVATARS.alex;

window.addEventListener("DOMContentLoaded", () => {
  const preview = document.getElementById("signup-avatar-preview");
  if (preview) preview.src = selectedSignupAvatar;
});

function handleSignupAvatarUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    selectedSignupAvatar = reader.result;
    document.getElementById("signup-avatar-preview").src = selectedSignupAvatar;
  };
  reader.readAsDataURL(file);
}

function selectPresetAvatar(key) {
  if (!PRESET_AVATARS[key]) return;
  selectedSignupAvatar = PRESET_AVATARS[key];
  document.getElementById("signup-avatar-preview").src = selectedSignupAvatar;
}

function updateCurrentUserAvatar(event) {
  const file = event.target.files && event.target.files[0];
  if (!file || !pendingSession) return;
  const reader = new FileReader();
  reader.onload = () => {
    pendingSession.avatar = reader.result;
    const u = platformState.users.find((item) => item.email === pendingSession.email);
    if (u) {
      u.avatar = reader.result;
      saveState();
    }
    applyRoleTheme(pendingSession.role);
    renderWorkspace();
  };
  reader.readAsDataURL(file);
}

function applyRoleTheme(role) {
  document.body.classList.remove("role-freelancer", "role-client", "role-admin", "role-manager");
  if (role) document.body.classList.add("role-" + role.toLowerCase());

  const chip = document.getElementById("header-user-chip");
  const wsAvatar = document.getElementById("workspace-avatar");
  if (pendingSession) {
    const av = pendingSession.avatar || getAvatarByEmailOrName(pendingSession.email, pendingSession.fullName);
    if (chip) {
      chip.style.display = "flex";
      chip.innerHTML = `<img src="${av}" class="avatar-xs" alt="" /><span>${pendingSession.fullName}</span>`;
    }
    if (wsAvatar) wsAvatar.src = av;
  } else if (chip) {
    chip.style.display = "none";
  }
}

function setLanguage(lang) {
  currentLang = lang;
  const t = TEXT[lang];
  document.getElementById("main-title").textContent = t.title;
  document.getElementById("nlp-heading").textContent = t.nlpHeading;
  if (document.getElementById("nlp-hint")) document.getElementById("nlp-hint").textContent = t.nlpHint;
  if (document.getElementById("nlp-btn")) document.getElementById("nlp-btn").textContent = t.nlpBtn;
  document.getElementById("tab-login").textContent = t.tabLogin;
  document.getElementById("tab-signup").textContent = t.tabSignup;
  document.getElementById("lbl-role").textContent = t.role;
  document.getElementById("lbl-name").textContent = t.name;
  document.getElementById("lbl-email").textContent = t.email;
  document.getElementById("lbl-pass").textContent = t.pass;
  document.getElementById("lbl-extra").textContent = t.extra;
  document.getElementById("submit-auth-btn").textContent = t.continueBtn;
  document.getElementById("verify-heading").textContent = t.verifyHeading;
  document.getElementById("lbl-otp").textContent = t.otpLabel;
  document.getElementById("verify-btn").textContent = t.verifyBtn;
  document.getElementById("back-btn").textContent = t.backBtn;
  document.getElementById("logout-btn").textContent = t.logoutBtn;

  ["en", "si", "ta"].forEach((code) => {
    document.getElementById("btn-" + code).classList.toggle("active", code === lang);
  });
}

function switchMode(mode) {
  currentMode = mode;
  document.getElementById("tab-login").classList.toggle("active", mode === "login");
  document.getElementById("tab-signup").classList.toggle("active", mode === "signup");
  const isSignup = mode === "signup";
  document.getElementById("name-group").style.display = isSignup ? "block" : "none";
  document.getElementById("signup-extra-block").style.display = isSignup ? "block" : "none";

  const roleSelect = document.getElementById("role-select");
  const cardGrid = document.getElementById("nexaRoleCards");
  if (roleSelect && cardGrid) {
    const cards = cardGrid.querySelectorAll(".nexa-role-pill");
    cards.forEach((card) => {
      const r = card.dataset.role;
      const hideOnSignup = isSignup && (r === "Admin" || r === "Manager");
      card.style.display = hideOnSignup ? "none" : "flex";
    });

    if (isSignup && (roleSelect.value === "Admin" || roleSelect.value === "Manager")) {
      roleSelect.value = "Freelancer";
      roleSelect.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }
}

function runNlpHelper() {
  const raw = document.getElementById("nlp-input").value.trim();
  if (!raw) return;
  const lower = raw.toLowerCase();

  let detectedLang = "en";
  if (/[\u0D80-\u0DFF]/.test(raw) || /\b(mata|mama|onen)\b/.test(lower)) detectedLang = "si";
  else if (/[\u0B80-\u0BFF]/.test(raw) || /\b(naan|enakku|vendum)\b/.test(lower)) detectedLang = "ta";
  setLanguage(detectedLang);

  const isSignup =
    lower.includes("register") || lower.includes("sign up") || lower.includes("signup") ||
    raw.includes("ලියාපදිංචි") || raw.includes("பதிவு");
  switchMode(isSignup ? "signup" : "login");

 let detectedRole = "Freelancer";
  if (
    lower.includes("client") ||
    lower.includes("hire") ||
    raw.includes("සේවාදායක") ||
    raw.includes("வாடிக்கையாளர்")
  ) {
    detectedRole = "Client";
  } else if (
    lower.includes("admin") ||
    raw.includes("පරිපාලක") ||
    raw.includes("நிர்வாகி")
  ) {
    detectedRole = "Admin";
  } else if (
    lower.includes("manager") ||
    raw.includes("කළමනාකරු") ||
    raw.includes("மேலாளர்")
  ) {
    detectedRole = "Manager";
  }

  const roleEl = document.getElementById("role-select");
  roleEl.value = detectedRole;
  roleEl.dispatchEvent(new Event("change", { bubbles: true }));

  const nameMatch = raw.match(/\b(?:named|name is)\s+([A-Za-z]+(?:\s+[A-Za-z]+){0,2})/i);
if (nameMatch) {
  const cleanName = nameMatch[1].trim();
  const nameInput = document.getElementById("full-name");
  if (nameInput) nameInput.value = cleanName;

  const initials = cleanName
    .split(/\s+/)
    .map((w) => w[0])
    .join("");
  selectedSignupAvatar = makeAvatarSvg(initials, "#059669", "#2563eb");

  const avatarPreview = document.getElementById("signup-avatar-preview");
  if (avatarPreview) avatarPreview.src = selectedSignupAvatar;
}

  document.getElementById("nlp-status").textContent =
    `Detected -> Language: ${detectedLang.toUpperCase()} | Mode: ${isSignup ? "Sign Up" : "Sign In"} | Role: ${detectedRole}`;
}

const MAX_ADMINS = 1;
const MAX_MANAGERS = 3;
function handleAuthSubmit(event) {
  event.preventDefault();
  const role = document.getElementById("role-select").value;
  const email = document.getElementById("email-input").value.trim().toLowerCase();
  const pass = document.getElementById("password-input").value;
  const fullNameInput = document.getElementById("full-name").value.trim();
  const extra = document.getElementById("extra-input").value.trim();

  if (currentMode === "signup") {
    if (role === "Admin" || role === "Manager") {
      showNexaModal({
        badge: "RESTRICTED ROLE",
        title: `${role} Sign-Up Disabled`,
        message: `${role} accounts cannot be created through public registration. Please select Freelancer or Client to sign up, or use Sign In with an authorized staff account.`,
        buttonText: "Switch to Sign In",
        onConfirm: () => switchMode("login"),
      });
      return;
    }
    if (!fullNameInput) {
      showNexaModal({
        badge: "NEXAAI SIGN UP",
        title: "Missing Full Name",
        message: "Please enter your full name to register.",
        buttonText: "Okay",
      });
      return;
    }
    if ((role === "Admin" || role === "Manager") && !extra) {
      showNexaModal({
        badge: "STAFF VERIFICATION",
        title: "Staff Code Required",
        message: "Please enter a Staff Code for Admin or Manager registration.",
        buttonText: "Enter Code",
      });
      return;
    }
    const exists = platformState.users.find((u) => u.email === email);
    if (exists) {
      showNexaModal({
        badge: "ACCOUNT EXISTS",
        title: "Email Already Registered",
        message: "An account with this email already exists. Please Sign In instead.",
        buttonText: "Switch to Sign In",
        onConfirm: () => switchMode("login"),
      });
      return;
    }
    pendingSession = {
      isNewUser: true,
      role,
      email,
      pass,
      fullName: fullNameInput,
      kyc: extra || "KYC-PENDING",
      avatar: selectedSignupAvatar
    };
  } else {
    const user = platformState.users.find((u) => u.email === email && u.role === role);
    if (!user) {
     showNexaModal({
        badge: "NEXAAI AUTH",
        title: "Account Not Found",
        message: `No ${role} account found for ${email}. Please Sign Up first or check the selected role.`,
        buttonText: "Switch to Sign Up",
        onConfirm: () => switchMode("signup"),
      });
      return;
    }
    if (user.pass !== pass) {
      showNexaModal({
        badge: "AUTH ERROR",
        title: "Incorrect Password",
        message: "Incorrect password. Please try again.",
        buttonText: "Try Again",
      });
      return;
    }
    if (user.status === "Suspended") {
      showNexaModal({
        badge: "ACCOUNT SUSPENDED",
        title: "Access Restricted",
        message: "This account has been suspended by an Admin.",
        buttonText: "Close",
      });
      return;
    }
    pendingSession = {
      isNewUser: false,
      role: user.role,
      email: user.email,
      fullName: user.name,
      kyc: user.kyc,
      avatar: user.avatar || getAvatarByEmailOrName(user.email, user.name)
    };
  }

  generatedOtp = String(Math.floor(100000 + Math.random() * 900000));
  document.getElementById("auth-section").style.display = "none";
  document.getElementById("verify-section").style.display = "block";
  document.getElementById("verify-error").textContent = "";
  document.getElementById("otp-input").value = generatedOtp;
  document.getElementById("verify-info").textContent =
    pendingSession.isNewUser
      ? `New Account Verification (${pendingSession.kyc}): Enter OTP sent to ${email} (Demo OTP: ${generatedOtp}).`
      : `2FA Security Check: Enter OTP sent to ${email} (Demo OTP: ${generatedOtp}).`;
}

function handleVerifySubmit(event) {
  event.preventDefault();
  const errorEl = document.getElementById("verify-error");
  errorEl.textContent = "";

  if (!pendingSession) {
    errorEl.textContent = "Session expired. Please sign in again.";
    return;
  }

  const entered = document.getElementById("otp-input").value.trim();
  if (entered !== generatedOtp) {
    errorEl.textContent = "Invalid 6-digit code. Please try again.";
    return;
  }

  if (pendingSession.isNewUser) {
    const newUser = {
      id: platformState.users.length + 1,
      name: pendingSession.fullName,
      email: pendingSession.email,
      pass: pendingSession.pass,
      role: pendingSession.role,
      status: "Active",
      kyc: pendingSession.kyc,
      avatar: pendingSession.avatar,
      skills: pendingSession.role === "Freelancer" ? ["Generative AI"] : [],
      rate: 35,
      rating: 5.0
    };
    platformState.users.push(newUser);
    pendingSession.isNewUser = false;
    saveState();
  }

  document.getElementById("verify-section").style.display = "none";
  document.getElementById("workspace-section").style.display = "block";
  document.getElementById("role-badge").textContent = `${pendingSession.role.toUpperCase()} STUDIO`;
  document.getElementById("welcome-heading").textContent = `Welcome, ${pendingSession.fullName}`;
  document.getElementById("session-details").textContent =
    `${pendingSession.email} • Verification: ${pendingSession.kyc}`;
  applyRoleTheme(pendingSession.role);
  renderWorkspace();
}

function backToAuth() {
  document.getElementById("verify-section").style.display = "none";
  document.getElementById("auth-section").style.display = "block";
}

function logoutUser() {
  pendingSession = null;
  applyRoleTheme(null);
  const authForm = document.getElementById("auth-form");
  if (authForm) authForm.reset();
  document.getElementById("workspace-section").style.display = "none";
  document.getElementById("auth-section").style.display = "block";
}

function computeMatchScore(userEmail, project) {
  const user = platformState.users.find((u) => u.email === userEmail);
  if (!user || !user.skills) return 75;
  let score = 68;
  if (user.skills.includes(project.skill)) score += 22;
  if ((user.rating || 4.5) >= 4.8) score += 7;
  return Math.min(99, score);
}

function renderKpisForRole(role) {
  const kpiGrid = document.getElementById("role-kpis");
  if (!kpiGrid) return;

  if (role === "Freelancer") {
    const openCount = platformState.projects.filter((p) => p.status === "Open").length;
    const active = platformState.projects.filter((p) => p.assignedEmail === pendingSession.email);
    const earned = active.reduce((s, p) => s + p.paid, 0);
    const gigs = platformState.services.filter((g) => g.freelancerEmail === pendingSession.email).length;
    kpiGrid.innerHTML = `
      <div class="kpi-card"><div class="kpi-label">Open AI Jobs</div><div class="kpi-value">${openCount}</div></div>
      <div class="kpi-card"><div class="kpi-label">Active Contracts</div><div class="kpi-value">${active.length}</div></div>
      <div class="kpi-card"><div class="kpi-label">Published Gigs</div><div class="kpi-value">${gigs}</div></div>
      <div class="kpi-card"><div class="kpi-label">Released Earnings</div><div class="kpi-value">$${earned}</div></div>
    `;
  } else if (role === "Client") {
    const myProj = platformState.projects.filter((p) => p.clientEmail === pendingSession.email || p.clientName === pendingSession.fullName);
    const pool = myProj.length ? myProj : platformState.projects;
    const escrow = pool.reduce((s, p) => s + p.escrowFunded, 0);
    const bids = platformState.proposals.filter((pr) => pr.status === "Submitted").length;
    kpiGrid.innerHTML = `
      <div class="kpi-card"><div class="kpi-label">Posted Projects</div><div class="kpi-value">${pool.length}</div></div>
      <div class="kpi-card"><div class="kpi-label">Open Proposals</div><div class="kpi-value">${bids}</div></div>
      <div class="kpi-card"><div class="kpi-label">Escrow Secured</div><div class="kpi-value">$${escrow}</div></div>
      <div class="kpi-card"><div class="kpi-label">Instant Gigs</div><div class="kpi-value">${platformState.services.length}</div></div>
    `;
  } else if (role === "Admin") {
    const suspended = platformState.users.filter((u) => u.status === "Suspended").length;
    const disputed = platformState.projects.filter((p) => p.status === "Disputed").length;
    kpiGrid.innerHTML = `
      <div class="kpi-card"><div class="kpi-label">Total Accounts</div><div class="kpi-value">${platformState.users.length}</div></div>
      <div class="kpi-card"><div class="kpi-label">Suspended Users</div><div class="kpi-value">${suspended}</div></div>
      <div class="kpi-card"><div class="kpi-label">AI Categories</div><div class="kpi-value">${platformState.skills.length}</div></div>
      <div class="kpi-card"><div class="kpi-label">Disputed Projects</div><div class="kpi-value">${disputed}</div></div>
    `;
  } else {
    const vol = platformState.projects.reduce((s, p) => s + p.budget, 0);
    const rel = platformState.projects.reduce((s, p) => s + p.paid, 0);
    kpiGrid.innerHTML = `
      <div class="kpi-card"><div class="kpi-label">Gross Pipeline</div><div class="kpi-value">$${vol}</div></div>
      <div class="kpi-card"><div class="kpi-label">Released Payouts</div><div class="kpi-value">$${rel}</div></div>
      <div class="kpi-card"><div class="kpi-label">Platform Fee (10%)</div><div class="kpi-value">$${(rel * 0.1).toFixed(0)}</div></div>
      <div class="kpi-card"><div class="kpi-label">Verified Talent</div><div class="kpi-value">${platformState.users.filter((u) => u.role === "Freelancer").length}</div></div>
    `;
  }
}

function renderWorkspace() {
  const role = pendingSession.role;
  const tabsEl = document.getElementById("workspace-tabs");
  renderKpisForRole(role);

  if (role === "Freelancer") {
    tabsEl.innerHTML = `
      <button type="button" class="tab active" onclick="showFreelancerTab('jobs', this)">AI Job Feed</button>
      <button type="button" class="tab" onclick="showFreelancerTab('gigs', this)">My Gigs & Skills</button>
      <button type="button" class="tab" onclick="showFreelancerTab('active', this)">Contracts & Chat</button>
    `;
    showFreelancerTab("jobs", tabsEl.children[0]);
  } else if (role === "Client") {
    tabsEl.innerHTML = `
      <button type="button" class="tab active" onclick="showClientTab('post', this)">Post & AI Estimator</button>
      <button type="button" class="tab" onclick="showClientTab('hire', this)">Bids & Gig Store</button>
      <button type="button" class="tab" onclick="showClientTab('escrow', this)">Escrow, QA & Reviews</button>
    `;
    showClientTab("post", tabsEl.children[0]);
  } else if (role === "Admin") {
    tabsEl.innerHTML = `
      <button type="button" class="tab active" onclick="showAdminTab('users', this)">Trust & Users</button>
      <button type="button" class="tab" onclick="showAdminTab('monitor', this)">Skills & Disputes</button>
    `;
    showAdminTab("users", tabsEl.children[0]);
  } else {
    tabsEl.innerHTML = `
      <button type="button" class="tab active" onclick="showManagerTab('summary', this)">Executive Revenue</button>
    `;
    showManagerTab("summary", tabsEl.children[0]);
  }
}

function setActiveSubTab(btn) {
  btn.parentElement.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
}

function showFreelancerTab(tab, btn) {
  setActiveSubTab(btn);
  const box = document.getElementById("role-content");
  const me = platformState.users.find((u) => u.email === pendingSession.email);

  if (tab === "jobs") {
    const openProjects = platformState.projects.filter((p) => p.status === "Open");
    const cards = openProjects
      .map((p) => {
        const match = computeMatchScore(pendingSession.email, p);
        const alreadyBid = platformState.proposals.some(
          (pr) => pr.projectId === p.id && pr.freelancerEmail === pendingSession.email
        );
        const clientAv = getAvatarByEmailOrName(p.clientEmail, p.clientName);
        return `
          <div class="item-card">
            <div class="row space-between">
              <h4>${p.title}</h4>
              <span class="match-badge">${match}% Match</span>
            </div>
            <p class="hint person-tag"><img src="${clientAv}" class="avatar-xs" alt="" /> ${p.clientName} • <span class="badge-pill">${p.skill}</span> • <b>$${p.budget}</b></p>
            <p style="font-size:13px;">${p.summary || ""}</p>
            ${
              alreadyBid
                ? `<span class="status-text">✓ Proposal Submitted</span>`
                : `<div class="mini-form">
                    <div class="row">
                      <input type="number" id="bid-amt-${p.id}" value="${p.budget}" placeholder="Bid ($)" />
                      <input type="number" id="bid-days-${p.id}" value="7" placeholder="Days" />
                    </div>
                    <input type="text" id="bid-pitch-${p.id}" placeholder="Pitch your AI stack, timeline & deliverables..." />
                    <button class="small-btn primary" onclick="submitCustomProposal(${p.id})">Send Proposal</button>
                  </div>`
            }
          </div>`;
      })
      .join("");

    box.innerHTML = `<h3>Matched AI Opportunities</h3><div class="grid-2">${cards || "<p class='hint'>No open projects right now.</p>"}</div>`;
  } else if (tab === "gigs") {
    const mySkills = (me && me.skills) || [];
    const myGigs = platformState.services.filter((s) => s.freelancerEmail === pendingSession.email);
    const skillOpts = platformState.skills.map((s) => `<option>${s}</option>`).join("");

    box.innerHTML = `
      <h3>My AI Skills</h3>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
    ${
      mySkills.length
      ? mySkills
          .map(
            (s) => `
              <span class="badge-pill" style="display:inline-flex;align-items:center;gap:6px;">
                ${s}
                <button
                  type="button"
                  onclick="removeMySkill('${s.replace(/'/g, "\\'")}')"
                  aria-label="Remove ${s}"
                  style="border:none;background:transparent;color:inherit;font-weight:800;cursor:pointer;padding:0;line-height:1;"
                >&times;</button>
              </span>
            `
          )
          .join("")
      : "<span class='hint'>No skills added yet.</span>"
  }
      </div>
      <div class="row">
        <select id="fl-skill-select">${skillOpts}</select>
        <button class="small-btn primary" onclick="addMySkill()">Add Skill</button>
      </div>
      <h3 style="margin-top:16px;">My Service Gigs</h3>
      <div class="grid-2">
        ${myGigs.map((g) => `<div class="item-card"><span class="badge-pill">${g.tier || "Standard"} • ${g.skill}</span><h4 style="margin-top:6px;">${g.title}</h4><p class="hint"><b>$${g.price}</b> • ${g.days} days</p></div>`).join("")}
      </div>
      <div class="mini-form">
        <h4>Create Service Gig</h4>
        <input type="text" id="new-gig-title" placeholder="e.g., Custom Fine-Tuned LLM API" />
        <div class="row">
          <select id="new-gig-skill">${skillOpts}</select>
          <input type="number" id="new-gig-price" value="400" placeholder="Price ($)" />
          <input type="number" id="new-gig-days" value="6" placeholder="Days" />
        </div>
        <button class="small-btn primary" onclick="createNewGig()">Publish Gig</button>
      </div>
    `;
  } else {
    const myContracts = platformState.projects.filter((p) => p.assignedEmail === pendingSession.email);
    const myReviews = platformState.reviews.filter((r) => r.targetEmail === pendingSession.email);
    box.innerHTML = `
      <h3>Active Contracts</h3>
      ${
        myContracts
          .map(
            (c) => `
          <div class="item-card" style="margin-bottom:10px;">
            <h4>${c.title} — $${c.budget} <span class="badge-pill">${c.status}</span></h4>
            <p class="hint">Escrow: $${c.escrowFunded} | Released to You: $${c.paid}</p>
            ${(c.milestones || []).map((m) => `<div class="milestone-bar"><b>${m.name}</b> — $${m.amount} [${m.status}]</div>`).join("")}
          </div>`
          )
          .join("") || "<p class='hint'>No active contracts yet.</p>"
      }
      <h3 style="margin-top:14px;">Client Reviews</h3>
      <ul>${myReviews.map((r) => `<li>★ ${r.rating}/5 — "${r.comment}" (${r.reviewer})</li>`).join("") || "<li>No reviews yet.</li>"}</ul>
    `;
  }
}

function submitCustomProposal(projectId) {
  const amount = Number(document.getElementById(`bid-amt-${projectId}`).value) || 500;
  const days = Number(document.getElementById(`bid-days-${projectId}`).value) || 7;
  const pitch = document.getElementById(`bid-pitch-${projectId}`).value.trim() || "Ready to deliver high-accuracy AI solution on schedule.";
  platformState.proposals.push({
    id: platformState.proposals.length + 1,
    projectId,
    freelancerEmail: pendingSession.email,
    freelancerName: pendingSession.fullName,
    amount,
    days,
    pitch,
    status: "Submitted"
  });
  saveState();
  renderWorkspace();
}

function addMySkill() {
  const selectEl = document.getElementById("fl-skill-select");
  if (!selectEl) return;
  const sk = selectEl.value;
  const me = platformState.users.find((u) => u.email === pendingSession.email);
  if (!me) return;
  if (!Array.isArray(me.skills)) me.skills = [];
  if (!me.skills.includes(sk)) {
    me.skills.push(sk);
    saveState();
  }
  const gigsTabBtn = document.querySelectorAll("#workspace-tabs .tab")[1];
  showFreelancerTab("gigs", gigsTabBtn);
}

function removeMySkill(skillName) {
  const me = platformState.users.find((u) => u.email === pendingSession.email);
  if (!me || !Array.isArray(me.skills)) return;
  me.skills = me.skills.filter((s) => s !== skillName);
  saveState();
  const gigsTabBtn = document.querySelectorAll("#workspace-tabs .tab")[1];
  showFreelancerTab("gigs", gigsTabBtn);
}

function createNewGig() {
  const title = document.getElementById("new-gig-title").value.trim();
  const skill = document.getElementById("new-gig-skill").value;
  const price = Number(document.getElementById("new-gig-price").value) || 350;
  const days = Number(document.getElementById("new-gig-days").value) || 5;
  if (!title) return;
  platformState.services.push({
    id: platformState.services.length + 1,
    freelancerEmail: pendingSession.email,
    freelancerName: pendingSession.fullName,
    title,
    skill,
    price,
    days,
    rating: 5.0,
    tier: "Standard"
  });
  saveState();
  renderWorkspace();
}

function refreshCurrentClientTab(tabKey) {
  if (!pendingSession || pendingSession.role !== "Client") {
    renderWorkspace();
    return;
  }
  renderKpisForRole("Client");
  const tabs = document.querySelectorAll("#workspace-tabs .tab");
  const tabIndexMap = { post: 0, hire: 1, escrow: 2 };
  const idx = tabIndexMap[tabKey] ?? 0;
  if (tabs[idx]) {
    showClientTab(tabKey, tabs[idx]);
    decorateWorkspaceExtras();
  } else {
    renderWorkspace();
  }
}

function showClientTab(tab, btn) {
  setActiveSubTab(btn);
  const box = document.getElementById("role-content");
  const skillOpts = platformState.skills.map((s) => `<option>${s}</option>`).join("");

  if (tab === "post") {
    box.innerHTML = `
      <h3>Post an AI Project with AI Scope & Budget Estimator</h3>
      <div class="mini-form" style="border-top:none;padding-top:0;">
        <input type="text" id="cl-proj-title" placeholder="e.g., Sinhala Medical Triage Chatbot" />
        <input type="text" id="cl-proj-summary" placeholder="Describe your problem, dataset, or expected AI outcome..." />
        <div class="row">
          <select id="cl-proj-skill">${skillOpts}</select>
          <input type="number" id="cl-proj-budget" value="600" placeholder="Budget ($)" />
        </div>
        <div class="row">
          <button type="button" class="small-btn" onclick="runAiScopeEstimator()">✨ AI Estimate Scope</button>
          <button type="button" class="small-btn primary" onclick="postNewClientProject()">Publish Project</button>
        </div>
      </div>
      <div id="ai-estimator-output"></div>
    `;
  } else if (tab === "hire") {
    const openProjects = platformState.projects.filter((p) => p.status === "Open");
    const proposalHtml = openProjects
      .map((p) => {
        const bids = platformState.proposals.filter((pr) => pr.projectId === p.id && pr.status === "Submitted");
        return `
          <div class="item-card" style="margin-bottom:10px;">
            <h4>Project: ${p.title} ($${p.budget})</h4>
            ${
              bids.length
                ? bids
                    .map((b) => {
                      const fAv = getAvatarByEmailOrName(b.freelancerEmail, b.freelancerName);
                      return `
                        <div class="milestone-bar">
                          <div class="person-tag"><img src="${fAv}" class="avatar-xs" alt="" /><b>${b.freelancerName}</b> — Bid: <b>$${b.amount}</b> (${b.days}d)</div>
                          <div class="hint">"${b.pitch}"</div>
                          <button class="small-btn primary" style="margin-top:6px;" onclick="acceptProposal(${b.id})">Accept & Fund Escrow</button>
                        </div>`;
                    })
                    .join("")
                : `<p class="hint">No proposals submitted yet.</p>`
            }
          </div>`;
      })
      .join("");

    const gigCards = platformState.services
      .map((g) => {
        const gAv = getAvatarByEmailOrName(g.freelancerEmail, g.freelancerName);
        return `
          <div class="item-card">
            <span class="badge-pill">${g.skill} • ★ ${g.rating}</span>
            <h4 style="margin-top:6px;">${g.title}</h4>
            <p class="hint person-tag"><img src="${gAv}" class="avatar-xs" alt="" /> ${g.freelancerName} • ${g.days}d</p>
            <button class="small-btn primary" onclick="orderDirectGig(${g.id})">Order Gig ($${g.price})</button>
          </div>`;
      })
      .join("");

    box.innerHTML = `<h3>Incoming Proposals</h3>${proposalHtml || "<p class='hint'>No open projects.</p>"}<h3 style="margin-top:16px;">Instant AI Service Gigs</h3><div class="grid-2">${gigCards}</div>`;
  } else {
    const activeProjects = platformState.projects.filter((p) => p.status === "Assigned");
    box.innerHTML = `
      <h3>Escrow, AI Deliverable QA & Reviews</h3>
      ${
        activeProjects
          .map((p) => {
            const fAv = getAvatarByEmailOrName(p.assignedEmail, p.assignedName);
            return `
              <div class="item-card" style="margin-bottom:12px;">
                <div class="person-tag"><h4>${p.title}</h4><img src="${fAv}" class="avatar-sm" alt="" /><span>${p.assignedName}</span></div>
                <p class="hint">Budget: $${p.budget} | Escrow: $${p.escrowFunded} | Released: $${p.paid} | 10% Fee: $${(p.budget * 0.1).toFixed(2)}</p>
                <div class="ai-box">
                  <b>AI Deliverable QA:</b> ${p.qaPassed ? "<span class='status-text'>✓ Passed Rubric</span>" : "<span class='error-text'>Pending QA</span>"}
                  <button class="small-btn" style="margin-left:8px;" onclick="toggleQaCheck(${p.id})">Toggle AI QA</button>
                </div>
                <div class="row" style="margin-top:10px;">
                  <button class="small-btn primary" onclick="releaseNextMilestone(${p.id})">Release Milestone</button>
                  <button class="small-btn" onclick="openQuickReview('${p.title}', '${p.assignedEmail}', '${p.assignedName}')">Leave Review</button>
                </div>
              </div>`;
          })
          .join("") || "<p class='hint'>No assigned contracts yet.</p>"
      }
      <div id="review-drawer"></div>
    `;
  }
}

function runAiScopeEstimator() {
  const title = document.getElementById("cl-proj-title").value.trim() || "AI Solution";
  const summary = (document.getElementById("cl-proj-summary").value + " " + title).toLowerCase();
  let suggestedSkill = "Generative AI";
  let recBudget = 650;
  if (summary.includes("image") || summary.includes("vision") || summary.includes("scan") || summary.includes("camera")) {
    suggestedSkill = "Computer Vision";
    recBudget = 750;
  } else if (summary.includes("sinhala") || summary.includes("tamil") || summary.includes("text") || summary.includes("sentiment")) {
    suggestedSkill = "Natural Language Processing";
    recBudget = 550;
  } else if (summary.includes("forecast") || summary.includes("sales") || summary.includes("data")) {
    suggestedSkill = "Data Analytics";
    recBudget = 480;
  }
  document.getElementById("cl-proj-skill").value = suggestedSkill;
  document.getElementById("cl-proj-budget").value = recBudget;
  document.getElementById("ai-estimator-output").innerHTML = `
    <div class="ai-box">
      <b>✨ AI Scope Recommendation:</b><br>
      • Category: <b>${suggestedSkill}</b> • Recommended Budget: <b>$${recBudget}</b><br>
      • Milestones: 50% Prototype & Validation / 50% Final Deployment & Documentation
    </div>
  `;
}

function postNewClientProject() {
  const title = document.getElementById("cl-proj-title").value.trim();
  const summary = document.getElementById("cl-proj-summary").value.trim() || "Custom AI deliverable with evaluation metrics.";
  const skill = document.getElementById("cl-proj-skill").value;
  const budget = Number(document.getElementById("cl-proj-budget").value) || 500;
  if (!title) return;
  const half = Math.round(budget / 2);
  platformState.projects.unshift({
    id: platformState.projects.length + 1,
    title,
    clientEmail: pendingSession.email,
    clientName: pendingSession.fullName,
    skill,
    summary,
    budget,
    status: "Open",
    assignedEmail: null,
    assignedName: null,
    escrowFunded: 0,
    paid: 0,
    qaPassed: false,
    milestones: [
      { name: "Milestone 1: Prototype & Validation", amount: half, status: "Pending" },
      { name: "Milestone 2: Final Delivery & Docs", amount: budget - half, status: "Pending" }
    ]
  });
  saveState();
  refreshCurrentClientTab("post");
}

function acceptProposal(proposalId) {
  const prop = platformState.proposals.find((p) => p.id === proposalId);
  if (!prop) return;
  const proj = platformState.projects.find((p) => p.id === prop.projectId);
  if (!proj) return;
  prop.status = "Accepted";
  platformState.proposals.forEach((other) => {
    if (other.projectId === proj.id && other.id !== prop.id) other.status = "Rejected";
  });
  proj.status = "Assigned";
  proj.budget = prop.amount;
  proj.assignedEmail = prop.freelancerEmail;
  proj.assignedName = prop.freelancerName;
  proj.escrowFunded = prop.amount;
  saveState();
  refreshCurrentClientTab("hire");
}

function orderDirectGig(gigId) {
  const gig = platformState.services.find((g) => g.id === gigId);
  if (!gig) return;
  platformState.projects.unshift({
    id: platformState.projects.length + 1,
    title: `Gig Order: ${gig.title}`,
    clientEmail: pendingSession.email,
    clientName: pendingSession.fullName,
    skill: gig.skill,
    summary: `Direct service order (${gig.days} days delivery).`,
    budget: gig.price,
    status: "Assigned",
    assignedEmail: gig.freelancerEmail,
    assignedName: gig.freelancerName,
    escrowFunded: gig.price,
    paid: 0,
    qaPassed: false,
    milestones: [{ name: "Full Gig Delivery", amount: gig.price, status: "In Progress" }]
  });
  saveState();
 refreshCurrentClientTab("hire");
}

function toggleQaCheck(projectId) {
  const proj = platformState.projects.find((p) => p.id === projectId);
  if (proj) proj.qaPassed = !proj.qaPassed;
  saveState();
  refreshCurrentClientTab("escrow");
}

function releaseNextMilestone(projectId) {
  const proj = platformState.projects.find((p) => p.id === projectId);
  if (!proj) return;
  if (!proj.qaPassed) {
    showNexaModal({
      badge: "QA GATEWAY",
      title: "QA Check Required",
      message: "Run the AI Deliverable QA check first.",
      buttonText: "Run QA Now",
      onConfirm: () => toggleQaCheck(projectId),
    });
    return;
  }
  const step = Math.ceil(proj.budget / 2);
  proj.paid = Math.min(proj.budget, proj.paid + step);
  saveState();
  renderWorkspace();
}

function openQuickReview(projectTitle, targetEmail, targetName) {
  document.getElementById("review-drawer").innerHTML = `
    <div class="item-card" style="margin-top:10px;">
      <h4>Review ${targetName} — "${projectTitle}"</h4>
      <div class="row">
        <select id="rev-stars"><option value="5">★★★★★ (5)</option><option value="4">★★★★☆ (4)</option><option value="3">★★★☆☆ (3)</option></select>
        <input type="text" id="rev-text" placeholder="Share feedback..." />
        <button class="small-btn primary" onclick="saveClientReview('${projectTitle}', '${targetEmail}', '${targetName}')">Post</button>
      </div>
    </div>
  `;
}

function saveClientReview(projectTitle, targetEmail, targetName) {
  const rating = Number(document.getElementById("rev-stars").value);
  const comment = document.getElementById("rev-text").value.trim() || "Great delivery!";
  platformState.reviews.push({
    id: platformState.reviews.length + 1,
    projectTitle,
    reviewer: pendingSession.fullName,
    reviewerEmail: pendingSession.email,
    targetEmail,
    targetName,
    rating,
    comment
  });
  saveState();
  document.getElementById("review-drawer").innerHTML = "";
  refreshCurrentClientTab("escrow");
}

function showAdminTab(tab, btn) {
  setActiveSubTab(btn);
  const box = document.getElementById("role-content");

  if (tab === "users") {
    box.innerHTML = `
      <h3>Registered Accounts & Trust Profiles</h3>
      <table class="data-table">
        <thead><tr><th>User</th><th>Email</th><th>Role</th><th>KYC</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          ${platformState.users
            .map((u, i) => {
              const av = u.avatar || getAvatarByEmailOrName(u.email, u.name);
              return `
                <tr>
                  <td><span class="person-tag"><img src="${av}" class="avatar-sm" alt="" />${u.name}</span></td>
                  <td>${u.email}</td>
                  <td><span class="badge-pill">${u.role}</span></td>
                  <td>${u.kyc || "-"}</td>
                  <td><span class="badge-pill">${u.status}</span></td>
                  <td><button class="small-btn" onclick="toggleAdminUser(${i})">Toggle</button></td>
                </tr>`;
            })
            .join("")}
        </tbody>
      </table>
    `;
  } else {
    box.innerHTML = `
      <h3>AI Skill Categories & Project Moderation</h3>
      <p>${platformState.skills.map((s) => `<span class="badge-pill">${s}</span>`).join(" ")}</p>
      <div class="row" style="margin-bottom:14px;">
        <input type="text" id="adm-skill" placeholder="Add AI category..." />
        <button class="small-btn primary" onclick="addAdminSkill()">Add</button>
      </div>
      <table class="data-table">
        <thead><tr><th>Project</th><th>Client</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          ${platformState.projects
            .map((p) => `<tr><td>${p.title}</td><td>${p.clientName}</td><td><span class="badge-pill">${p.status}</span></td><td><button class="small-btn" onclick="disputeProject(${p.id})">Flag Dispute</button></td></tr>`)
            .join("")}
        </tbody>
      </table>
    `;
  }
}

function toggleAdminUser(index) {
  const u = platformState.users[index];
  u.status = u.status === "Active" ? "Suspended" : "Active";
  saveState();
  renderWorkspace();
}

function addAdminSkill() {
  const val = document.getElementById("adm-skill").value.trim();
  if (val && !platformState.skills.includes(val)) {
    platformState.skills.push(val);
    saveState();
  }
  renderWorkspace();
}

function disputeProject(id) {
  const p = platformState.projects.find((item) => item.id === id);
  if (p) p.status = "Disputed";
  saveState();
  renderWorkspace();
}

function refreshCurrentManagerTab(reportType = "projects") {
  if (!pendingSession || pendingSession.role !== "Manager") {
    renderWorkspace();
    return;
  }
  renderKpisForRole("Manager");
  const tabs = document.querySelectorAll("#workspace-tabs .tab");
  if (tabs[0]) {
    showManagerTab(reportType, tabs[0]);
    if (typeof decorateWorkspaceExtras === "function") {
      decorateWorkspaceExtras();
    }
  } else {
    renderWorkspace();
  }
}

function showManagerTab(tab, btn) {
  if (btn && btn.parentElement) {
    setActiveSubTab(btn);
  }
  const box = document.getElementById("role-content");
  if (!box) return;

  const activeReport =
    ["projects", "freelancers", "clients", "services", "payments", "trends"].includes(tab)
      ? tab
      : "projects";

  // Gather live metrics across platformState
  const totalBudget = platformState.projects.reduce((s, p) => s + Number(p.budget || 0), 0);
  const totalEscrow = platformState.projects.reduce((s, p) => s + Number(p.escrowFunded || 0), 0);
  const totalPaid = platformState.projects.reduce((s, p) => s + Number(p.paid || 0), 0);
  const platformRevenue = Number((totalPaid * 0.1).toFixed(2));
  const pendingEscrow = Math.max(0, totalEscrow - totalPaid);

  const freelancers = platformState.users.filter((u) => u.role === "Freelancer");
  const clients = platformState.users.filter((u) => u.role === "Client");

  // Status counts for project trend analysis
  const statusCounts = platformState.projects.reduce((acc, p) => {
    const st = p.status || "Open";
    acc[st] = (acc[st] || 0) + 1;
    return acc;
  }, {});

  // Category / skill breakdown for revenue & demand trends
  const skillStats = {};
  platformState.projects.forEach((p) => {
    const sk = p.skill || "General AI";
    if (!skillStats[sk]) {
      skillStats[sk] = { skill: sk, projects: 0, budget: 0, paid: 0 };
    }
    skillStats[sk].projects += 1;
    skillStats[sk].budget += Number(p.budget || 0);
    skillStats[sk].paid += Number(p.paid || 0);
  });
  const skillTrendRows = Object.values(skillStats).sort((a, b) => b.budget - a.budget);

  let reportBodyHtml = "";

  if (activeReport === "projects") {
    reportBodyHtml = `
      <h4>Projects Report (${platformState.projects.length} Total)</h4>
      <table class="data-table">
        <thead>
          <tr><th>Project</th><th>Client</th><th>Skill</th><th>Budget</th><th>Escrow</th><th>Released</th><th>Status</th></tr>
        </thead>
        <tbody>
          ${platformState.projects
            .map(
              (p) => `
              <tr>
                <td><b>${p.title}</b></td>
                <td>${p.clientName}</td>
                <td><span class="badge-pill">${p.skill}</span></td>
                <td>$${Number(p.budget || 0).toFixed(2)}</td>
                <td>$${Number(p.escrowFunded || 0).toFixed(2)}</td>
                <td>$${Number(p.paid || 0).toFixed(2)}</td>
                <td><span class="badge-pill">${p.status}</span></td>
              </tr>`
            )
            .join("")}
        </tbody>
      </table>
    `;
  } else if (activeReport === "freelancers") {
    reportBodyHtml = `
      <h4>Freelancers Report (${freelancers.length} Accounts)</h4>
      <table class="data-table">
        <thead>
          <tr><th>Freelancer</th><th>Email</th><th>Skills</th><th>Rating</th><th>Assigned Projects</th><th>Earned ($)</th></tr>
        </thead>
        <tbody>
          ${freelancers
            .map((f) => {
              const av = f.avatar || getAvatarByEmailOrName(f.email, f.name);
              const assigned = platformState.projects.filter((p) => p.assignedEmail === f.email);
              const earned = assigned.reduce((sum, p) => sum + Number(p.paid || 0), 0);
              const skillsText = (f.skills && f.skills.length) ? f.skills.join(", ") : "Generative AI";
              return `
                <tr>
                  <td><span class="person-tag"><img src="${av}" class="avatar-xs" alt="" />${f.name}</span></td>
                  <td>${f.email}</td>
                  <td>${skillsText}</td>
                  <td>★ ${Number(f.rating || 4.8).toFixed(1)}</td>
                  <td>${assigned.length}</td>
                  <td><b>$${earned.toFixed(2)}</b></td>
                </tr>`;
            })
            .join("")}
        </tbody>
      </table>
    `;
  } else if (activeReport === "clients") {
    const clientSource = clients.length
      ? clients
      : Array.from(new Set(platformState.projects.map((p) => p.clientEmail))).map((email) => {
          const sample = platformState.projects.find((p) => p.clientEmail === email);
          return { name: sample.clientName, email, status: "Active" };
        });

    reportBodyHtml = `
      <h4>Clients & Organizations Report (${clientSource.length} Accounts)</h4>
      <table class="data-table">
        <thead>
          <tr><th>Client / Org</th><th>Email</th><th>Status</th><th>Projects Posted</th><th>Total Budget</th><th>Escrow Funded</th></tr>
        </thead>
        <tbody>
          ${clientSource
            .map((c) => {
              const av = c.avatar || getAvatarByEmailOrName(c.email, c.name);
              const cProj = platformState.projects.filter(
                (p) => p.clientEmail === c.email || p.clientName === c.name
              );
              const cBudget = cProj.reduce((sum, p) => sum + Number(p.budget || 0), 0);
              const cEscrow = cProj.reduce((sum, p) => sum + Number(p.escrowFunded || 0), 0);
              return `
                <tr>
                  <td><span class="person-tag"><img src="${av}" class="avatar-xs" alt="" />${c.name}</span></td>
                  <td>${c.email}</td>
                  <td><span class="badge-pill">${c.status || "Active"}</span></td>
                  <td>${cProj.length}</td>
                  <td>$${cBudget.toFixed(2)}</td>
                  <td>$${cEscrow.toFixed(2)}</td>
                </tr>`;
            })
            .join("")}
        </tbody>
      </table>
    `;
  } else if (activeReport === "services") {
    reportBodyHtml = `
      <h4>AI Services Catalog Report (${platformState.services.length} Gigs)</h4>
      <table class="data-table">
        <thead>
          <tr><th>Service Title</th><th>Freelancer</th><th>AI Category</th><th>Tier</th><th>Delivery</th><th>Price</th></tr>
        </thead>
        <tbody>
          ${platformState.services
            .map((g) => {
              const av = getAvatarByEmailOrName(g.freelancerEmail, g.freelancerName);
              return `
                <tr>
                  <td><b>${g.title}</b></td>
                  <td><span class="person-tag"><img src="${av}" class="avatar-xs" alt="" />${g.freelancerName}</span></td>
                  <td><span class="badge-pill">${g.skill}</span></td>
                  <td>${g.tier || "Standard"}</td>
                  <td>${g.days} days</td>
                  <td><b>$${Number(g.price || 0).toFixed(2)}</b></td>
                </tr>`;
            })
            .join("")}
        </tbody>
      </table>
    `;
  } else if (activeReport === "payments") {
    reportBodyHtml = `
      <h4>Payments & Escrow Ledger Report</h4>
      <table class="data-table">
        <thead>
          <tr><th>Project</th><th>Freelancer</th><th>Budget</th><th>Escrow</th><th>Released</th><th>Fee (10%)</th><th>Balance</th></tr>
        </thead>
        <tbody>
          ${platformState.projects
            .map((p) => {
              const budget = Number(p.budget || 0);
              const escrow = Number(p.escrowFunded || 0);
              const paid = Number(p.paid || 0);
              const fee = paid * 0.1;
              const balance = Math.max(0, escrow - paid);
              return `
                <tr>
                  <td><b>${p.title}</b></td>
                  <td>${p.assignedName || "Unassigned"}</td>
                  <td>$${budget.toFixed(2)}</td>
                  <td>$${escrow.toFixed(2)}</td>
                  <td>$${paid.toFixed(2)}</td>
                  <td>$${fee.toFixed(2)}</td>
                  <td>$${balance.toFixed(2)}</td>
                </tr>`;
            })
            .join("")}
        </tbody>
      </table>
    `;
  } else {
    // Project & Revenue Trends Analysis
    const maxBudget = Math.max(1, ...skillTrendRows.map((r) => r.budget));
    reportBodyHtml = `
      <h4>Project & Revenue Trend Analysis</h4>
      <div class="ai-box" style="margin-bottom:12px;">
        <b>Executive Trend Snapshot:</b><br>
        • Project Pipeline Status: <b>Open (${statusCounts.Open || 0})</b> • <b>Assigned (${statusCounts.Assigned || 0})</b> • <b>Disputed (${statusCounts.Disputed || 0})</b><br>
        • Payout Realization Rate: <b>${totalBudget > 0 ? ((totalPaid / totalBudget) * 100).toFixed(1) : "0.0"}%</b> of total budget released ($${totalPaid.toFixed(2)} / $${totalBudget.toFixed(2)})<br>
        • Net Platform Fee Earned (10%): <b>$${platformRevenue.toFixed(2)}</b> • Unreleased Escrow Remaining: <b>$${pendingEscrow.toFixed(2)}</b>
      </div>
      <table class="data-table">
        <thead>
          <tr><th>AI Domain / Skill</th><th>Projects</th><th>Budget Volume</th><th>Released Payouts</th><th>10% Fee</th><th>Budget Share</th></tr>
        </thead>
        <tbody>
          ${skillTrendRows
            .map((row) => {
              const pct = totalBudget > 0 ? ((row.budget / totalBudget) * 100).toFixed(1) : "0.0";
              const barWidth = Math.max(8, Math.round((row.budget / maxBudget) * 100));
              return `
                <tr>
                  <td><b>${row.skill}</b></td>
                  <td>${row.projects}</td>
                  <td>$${row.budget.toFixed(2)}</td>
                  <td>$${row.paid.toFixed(2)}</td>
                  <td>$${(row.paid * 0.1).toFixed(2)}</td>
                  <td style="min-width:130px;">
                    <div style="font-size:11px;font-weight:700;margin-bottom:3px;">${pct}%</div>
                    <div style="height:8px;border-radius:999px;background:#e2e8f0;overflow:hidden;">
                      <div style="height:100%;width:${barWidth}%;background:var(--accent);border-radius:999px;"></div>
                    </div>
                  </td>
                </tr>`;
            })
            .join("")}
        </tbody>
      </table>
    `;
  }

  box.innerHTML = `
    <div class="row space-between" style="flex-wrap:wrap;gap:10px;margin-bottom:10px;">
      <div>
        <h3 style="margin:0;">Executive Reporting & Trend Analytics</h3>
        <p class="hint" style="margin:2px 0 0;">Generate entity reports or inspect project & revenue trends across NexaAI.</p>
      </div>
      <button type="button" class="small-btn primary" onclick="exportManagerReportCsv('${activeReport}')">
        Export ${activeReport.toUpperCase()} CSV
      </button>
    </div>

    <div class="nexa-chip-row" style="margin-bottom:14px;">
      <button type="button" class="nexa-chip" onclick="refreshCurrentManagerTab('projects')">Projects Report</button>
      <button type="button" class="nexa-chip" onclick="refreshCurrentManagerTab('freelancers')">Freelancers Report</button>
      <button type="button" class="nexa-chip" onclick="refreshCurrentManagerTab('clients')">Clients Report</button>
      <button type="button" class="nexa-chip" onclick="refreshCurrentManagerTab('services')">Services Report</button>
      <button type="button" class="nexa-chip" onclick="refreshCurrentManagerTab('payments')">Payments Report</button>
      <button type="button" class="nexa-chip" onclick="refreshCurrentManagerTab('trends')">Project & Revenue Trends</button>
    </div>

    <div id="manager-report-view">${reportBodyHtml}</div>
  `;
}

function exportManagerReportCsv(reportType) {
  let csvRows = [];
  if (reportType === "freelancers") {
    csvRows.push(["Name", "Email", "Rating", "Skills"]);
    platformState.users
      .filter((u) => u.role === "Freelancer")
      .forEach((f) => csvRows.push([f.name, f.email, f.rating || 4.8, (f.skills || []).join(" | ")]));
  } else if (reportType === "clients") {
    csvRows.push(["Client", "Email", "Status"]);
    platformState.users
      .filter((u) => u.role === "Client")
      .forEach((c) => csvRows.push([c.name, c.email, c.status]));
  } else if (reportType === "services") {
    csvRows.push(["Title", "Freelancer", "Skill", "Days", "Price"]);
    platformState.services.forEach((g) => csvRows.push([g.title, g.freelancerName, g.skill, g.days, g.price]));
  } else {
    csvRows.push(["Project", "Client", "Skill", "Budget", "Escrow", "Paid", "Status"]);
    platformState.projects.forEach((p) =>
      csvRows.push([p.title, p.clientName, p.skill, p.budget, p.escrowFunded, p.paid, p.status])
    );
  }

  const csvContent = csvRows
    .map((r) => r.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `nexaai_${reportType}_report.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// Live message threads & demo reset
function getProjectThreadHtml(projectId) {
  const thread = platformState.messages.filter((m) => m.projectId === projectId);
  const items = thread.length
    ? thread
        .map((m) => {
          const av = getAvatarByEmailOrName(m.senderEmail, m.sender);
          return `<div style="padding:5px 0;border-bottom:1px solid #e2e8f0;font-size:12px;" class="person-tag">
            <img src="${av}" class="avatar-xs" alt="" />
            <span><b>${m.sender}</b> <span class="hint">(${m.time})</span>: ${m.text}</span>
          </div>`;
        })
        .join("")
    : `<div class="hint" style="font-size:12px;">No messages yet.</div>`;

  return `
    <div style="margin-top:8px;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:8px;">
      <div style="font-size:12px;font-weight:700;margin-bottom:4px;">Messages & Deliverables</div>
      ${items}
      <div class="row" style="margin-top:6px;">
        <input type="text" id="thread-msg-${projectId}" placeholder="Send update or deliverable link..." />
        <button type="button" class="small-btn primary" onclick="postThreadMessage(${projectId})">Post</button>
      </div>
    </div>
  `;
}

function postThreadMessage(projectId) {
  const input = document.getElementById(`thread-msg-${projectId}`);
  if (!input || !input.value.trim()) return;
  const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  platformState.messages.push({
    projectId,
    sender: pendingSession.fullName,
    senderEmail: pendingSession.email,
    text: input.value.trim(),
    time: now
  });
  saveState();
  renderWorkspace();
}

const _partB_renderWs = renderWorkspace;
renderWorkspace = function () {
  _partB_renderWs();
  const box = document.getElementById("role-content");
  if (!box || !pendingSession) return;

  if (pendingSession.role === "Freelancer") {
    const myContracts = platformState.projects.filter(
      (p) => p.assignedEmail === pendingSession.email
    );
    const cards = box.querySelectorAll(".item-card");
    cards.forEach((card, idx) => {
      const contract = myContracts[idx];
      if (contract && !card.querySelector(`#thread-msg-${contract.id}`)) {
        const wrapper = document.createElement("div");
        wrapper.innerHTML = getProjectThreadHtml(contract.id);
        card.appendChild(wrapper.firstElementChild);
      }
    });
  } else if (pendingSession.role === "Client") {
    const activeProjects = platformState.projects.filter(
      (p) => p.status === "Assigned"
    );
    const cards = box.querySelectorAll(".item-card");
    activeProjects.forEach((proj, idx) => {
      const card = cards[idx];
      if (card && !card.querySelector(`#thread-msg-${proj.id}`)) {
        const wrapper = document.createElement("div");
        wrapper.innerHTML = getProjectThreadHtml(proj.id);
        card.appendChild(wrapper.firstElementChild);
      }
    });
  }

  if (!document.getElementById("demo-reset-bar")) {
    const footer = document.createElement("div");
    footer.id = "demo-reset-bar";
    footer.style.marginTop = "16px";
    footer.style.paddingTop = "12px";
    footer.style.borderTop = "1px solid #e2e8f0";
    footer.className = "row space-between";
    footer.innerHTML = `
      <span class="hint">NexaAI Prototype • Local persistence active</span>
      <button type="button" class="small-btn" onclick="resetDemoData()">Reset Demo Data</button>
    `;
    box.appendChild(footer);
  }
};

function resetDemoData() {
  localStorage.removeItem(STORAGE_KEY);
  platformState = JSON.parse(JSON.stringify(defaultState));
  saveState();
  renderWorkspace();
}

const nexaOverlay = document.getElementById("nexaModalOverlay");
const nexaTitleEl = document.getElementById("nexaModalTitle");
const nexaMessageEl = document.getElementById("nexaModalMessage");
const nexaPrimaryBtn = document.getElementById("nexaModalPrimary");
const nexaCloseBtn = document.getElementById("nexaModalClose");

function showNexaModal({
  badge = "NEXAAI ALERT",
  title = "Heads Up",
  message = "",
  buttonText = "Got it",
  onConfirm = null,
} = {}) {
  document.querySelector(".nexa-badge").textContent = badge;
  nexaTitleEl.textContent = title;
  nexaMessageEl.textContent = message;
  nexaPrimaryBtn.textContent = buttonText;

  nexaOverlay.hidden = false;
  requestAnimationFrame(() => nexaOverlay.classList.add("is-open"));
  nexaPrimaryBtn.focus();

  const closeModal = () => {
    nexaOverlay.classList.remove("is-open");
    setTimeout(() => {
      nexaOverlay.hidden = true;
    }, 200);
    cleanup();
  };

  const handleConfirm = () => {
    const cb = onConfirm;
    closeModal();
    if (typeof cb === "function") cb();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") closeModal();
  };

  const handleBackdropClick = (e) => {
    if (e.target === nexaOverlay) closeModal();
  };

  function cleanup() {
    nexaPrimaryBtn.removeEventListener("click", handleConfirm);
    nexaCloseBtn.removeEventListener("click", closeModal);
    nexaOverlay.removeEventListener("click", handleBackdropClick);
    document.removeEventListener("keydown", handleKeyDown);
  }

  nexaPrimaryBtn.addEventListener("click", handleConfirm);
  nexaCloseBtn.addEventListener("click", closeModal);
  nexaOverlay.addEventListener("click", handleBackdropClick);
  document.addEventListener("keydown", handleKeyDown);
}


// interactive UI listeners 
document.addEventListener("DOMContentLoaded", () => {
  // 1. Quick-start prompt chips -> populate #nlp-input and run NLP helper
  const quickChips = document.getElementById("nexaQuickChips");
  if (quickChips) {
    quickChips.addEventListener("click", (e) => {
      const chip = e.target.closest(".nexa-chip");
      if (!chip) return;

      const assistantInput = document.getElementById("nlp-input");
      if (assistantInput) {
        assistantInput.value = chip.dataset.prompt || "";
        assistantInput.dispatchEvent(new Event("input", { bubbles: true }));
        assistantInput.focus();
        if (typeof runNlpHelper === "function") runNlpHelper();
      }
    });
  }

const roleSelect = document.getElementById("role-select");
  if (roleSelect && !document.getElementById("nexaRoleCards")) {
    const roleMeta = {
      Freelancer: { emoji: "⚡", title: "Freelancer", desc: "Build & earn with AI" },
      Client: { emoji: "🚀", title: "Client / Org", desc: "Hire top AI talent" },
      Manager: { emoji: "🧭", title: "Manager", desc: "Oversee projects" },
      Admin: { emoji: "🛡️", title: "Admin", desc: "Platform control" },
    };

  const cardGrid = document.createElement("div");
  cardGrid.id = "nexaRoleCards";
  cardGrid.className = "nexa-role-cards";

  Array.from(roleSelect.options).forEach((opt) => {
    const info = roleMeta[opt.value] || {
      emoji: "✨",
      title: opt.textContent,
      desc: "Select role",
    };

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nexa-role-pill" + (opt.selected ? " active" : "");
    btn.dataset.role = opt.value;
    btn.innerHTML = `
      <span class="nexa-role-emoji">${info.emoji}</span>
      <span class="nexa-role-name">${info.title}</span>
      <span class="nexa-role-desc">${info.desc}</span>
    `;

    btn.addEventListener("click", () => {
      roleSelect.value = opt.value;
      roleSelect.dispatchEvent(new Event("change", { bubbles: true }));
      cardGrid
        .querySelectorAll(".nexa-role-pill")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });

    cardGrid.appendChild(btn);
  });

  // Hide the old grey dropdown and show colorful interactive cards instead
  roleSelect.style.display = "none";
  roleSelect.parentNode.insertBefore(cardGrid, roleSelect);

  // Keep cards synced if the Smart Assistant auto-fills #role-select
  roleSelect.addEventListener("change", () => {
    cardGrid.querySelectorAll(".nexa-role-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.role === roleSelect.value);
    });
  });
}
});