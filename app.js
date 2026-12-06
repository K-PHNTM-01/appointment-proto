/**
 * 1. EMAILJS CONFIGURATION
 * Replace with your EmailJS credentials to send live Gmail receipts.
 */
const EMAILJS_CONFIG = {
  SERVICE_ID: "YOUR_SERVICE_ID",
  TEMPLATE_ID: "YOUR_TEMPLATE_ID",
  PUBLIC_KEY: "YOUR_PUBLIC_KEY"
};

const isEmailConfigured = () =>
  EMAILJS_CONFIG.SERVICE_ID !== "YOUR_SERVICE_ID" &&
  EMAILJS_CONFIG.PUBLIC_KEY !== "YOUR_PUBLIC_KEY";

if (isEmailConfigured() && window.emailjs) {
  emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
}

/**
 * 2. APPLICATION DATA & STATE (PHP / ₱ CURRENCY)
 */
const STORAGE_KEYS = {
  SERVICES: "appointflow_services_php_v1",
  BOOKINGS: "appointflow_bookings_php_v1",
  BLOCKED: "appointflow_blocked_php_v1",
  SESSION: "appointflow_session_php_v1"
};

const CURRENCY_SYMBOL = "₱";

function formatPeso(amount) {
  if (amount === null || amount === undefined || amount === "") return null;
  if (typeof amount === "string") {
    const cleaned = amount.replace(/[₱$,\s]/g, "");
    const num = Number(cleaned);
    if (!Number.isNaN(num) && cleaned !== "") {
      return `${CURRENCY_SYMBOL}${num.toLocaleString("en-PH")}`;
    }
    return amount;
  }
  return `${CURRENCY_SYMBOL}${Number(amount).toLocaleString("en-PH")}`;
}

function parsePriceNumber(val) {
  if (val === null || val === undefined) return "";
  const cleaned = String(val).replace(/[₱$,\s]/g, "");
  return cleaned;
}

const DAILY_TIME_SLOTS = [
  "09:00 AM", "10:00 AM", "11:00 AM",
  "01:30 PM", "03:00 PM", "04:30 PM"
];

const CATEGORIES = [
  "All",
  "Medical & Health",
  "Tech & IT Support",
  "Home & Auto",
  "Wellness & Beauty",
  "Legal & Consulting"
];

function getRelativeDateStr(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split("T")[0];
}

const DEFAULT_SERVICES = [
  {
    id: "srv-med-dental",
    title: "Comprehensive Dental & Oral Care",
    provider: "Dr. Hannah Lin, DDS • BrightSmile Clinic",
    category: "Medical & Health",
    rating: "4.9",
    reviews: 142,
    duration: "45 mins",
    location: "Suite 302, Medical Arts Plaza",
    offerBadge: "20% OFF First Checkup",
    published: true,
    spotlight: true,
    recommended: true,
    bannerGradient: "from-sky-600 to-indigo-700",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80",
    description: "Complete digital dental exam, ultrasonic cleaning, and personalized preventative care plan.",
    packages: [
      { id: "pkg-1", name: "New Patient Exam + Cleaning", price: "₱1,800", originalPrice: "₱2,250", tag: "20% OFF" },
      { id: "pkg-2", name: "Express Laser Whitening", price: "₱4,500", originalPrice: "₱5,500", tag: "Popular" },
      { id: "pkg-3", name: "Routine Consultation", price: "₱1,200", originalPrice: null, tag: null }
    ]
  },
  {
    id: "srv-tech-repair",
    title: "Laptop & Custom PC Diagnostics",
    provider: "CircuitLab Tech Specialists",
    category: "Tech & IT Support",
    rating: "4.8",
    reviews: 98,
    duration: "60 mins",
    location: "Tech Hub District / Remote Available",
    offerBadge: "FREE Thermal Repaste",
    published: true,
    spotlight: true,
    recommended: true,
    bannerGradient: "from-indigo-600 to-violet-700",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=900&q=80",
    description: "Hardware troubleshooting, SSD/RAM upgrades, OS recovery, and custom workstation optimization.",
    packages: [
      { id: "pkg-1", name: "Full Hardware Diagnostic + Repaste", price: "₱1,200", originalPrice: "₱1,600", tag: "Promo" },
      { id: "pkg-2", name: "OS Optimization & Malware Removal", price: "₱1,500", originalPrice: null, tag: null },
      { id: "pkg-3", name: "Custom Build Consultation", price: "₱800", originalPrice: null, tag: null }
    ]
  },
  {
    id: "srv-wellness-spa",
    title: "Deep Tissue & Sports Recovery Therapy",
    provider: "Kinetix Wellness Studio",
    category: "Wellness & Beauty",
    rating: "5.0",
    reviews: 215,
    duration: "60 mins",
    location: "410 Harbor Wellness Ave",
    offerBadge: "Free Aromatherapy Upgrade",
    published: true,
    spotlight: true,
    recommended: false,
    bannerGradient: "from-emerald-600 to-teal-700",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80",
    description: "Targeted myofascial release and recovery therapy tailored for desk workers and athletes.",
    packages: [
      { id: "pkg-1", name: "60-Min Deep Tissue + Aromatherapy", price: "₱1,950", originalPrice: "₱2,400", tag: "Best Value" },
      { id: "pkg-2", name: "90-Min Full Body Athletic Recovery", price: "₱2,800", originalPrice: null, tag: null }
    ]
  },
  {
    id: "srv-med-vision",
    title: "Precision Optometry & Eye Exam",
    provider: "ClearView Optical & Diagnostics",
    category: "Medical & Health",
    rating: "4.9",
    reviews: 84,
    duration: "30 mins",
    location: "120 Midtown Galleria",
    offerBadge: "₱500 Frame Voucher Included",
    published: true,
    spotlight: false,
    recommended: true,
    bannerGradient: "from-blue-600 to-cyan-700",
    image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=900&q=80",
    description: "Retinal imaging, prescription updates, and blue-light lens consultation with zero wait times.",
    packages: [
      { id: "pkg-1", name: "Comprehensive Eye Exam + ₱500 Voucher", price: "₱1,100", originalPrice: null, tag: "Offer" },
      { id: "pkg-2", name: "Contact Lens Fitting", price: "₱1,500", originalPrice: null, tag: null }
    ]
  },
  {
    id: "srv-home-auto",
    title: "Mobile EV & Hybrid Multi-Point Inspection",
    provider: "VoltCare Auto Technicians",
    category: "Home & Auto",
    rating: "4.7",
    reviews: 63,
    duration: "75 mins",
    location: "We Come to Your Driveway",
    offerBadge: "15% OFF Seasonal Check",
    published: true,
    spotlight: false,
    recommended: false,
    bannerGradient: "from-slate-700 to-slate-900",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80",
    description: "Battery health telemetry, brake wear check, cabin filter replacement, and tire rotation at your home.",
    packages: [
      { id: "pkg-1", name: "Complete 40-Point EV Health Check", price: "₱2,200", originalPrice: "₱2,600", tag: "15% OFF" },
      { id: "pkg-2", name: "Brake & Suspension Safety Audit", price: "₱1,400", originalPrice: null, tag: null }
    ]
  },
  {
    id: "srv-legal-tax",
    title: "Startup & Freelancer Tax Strategy Session",
    provider: "Sterling & Co. Advisory",
    category: "Legal & Consulting",
    rating: "4.9",
    reviews: 51,
    duration: "45 mins",
    location: "Virtual Google Meet / Downtown Office",
    offerBadge: "Free Expense Audit Template",
    published: true,
    spotlight: false,
    recommended: false,
    bannerGradient: "from-amber-600 to-orange-700",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
    description: "1-on-1 quarterly tax planning, business registration structuring, and deduction optimization.",
    packages: [
      { id: "pkg-1", name: "1-on-1 Tax & Deduction Strategy", price: "₱2,500", originalPrice: "₱3,200", tag: "20% OFF" },
      { id: "pkg-2", name: "Sole Prop / Entity Formation Consult", price: "₱3,000", originalPrice: null, tag: null }
    ]
  }
];

function getDefaultBookings() {
  return [
    {
      id: "APT-4812",
      serviceId: "srv-med-dental",
      packageName: "New Patient Exam + Cleaning (₱1,800)",
      clientName: "Alex Rivera",
      clientEmail: "alex.rivera@gmail.com",
      date: getRelativeDateStr(2),
      time: "10:00 AM",
      notes: "First visit checkup."
    },
    {
      id: "APT-5190",
      serviceId: "srv-tech-repair",
      packageName: "Full Hardware Diagnostic + Repaste (₱1,200)",
      clientName: "Jordan Lee",
      clientEmail: "jordan.lee@gmail.com",
      date: getRelativeDateStr(3),
      time: "01:30 PM",
      notes: "Laptop fan running loud under load."
    }
  ];
}

function getDefaultBlockedDates() {
  return [
    { serviceId: "srv-med-dental", date: getRelativeDateStr(5), reason: "Clinic Staff Training" },
    { serviceId: "srv-tech-repair", date: getRelativeDateStr(4), reason: "Parts Inventory Day" }
  ];
}

// State Initialization
let services = JSON.parse(localStorage.getItem(STORAGE_KEYS.SERVICES)) || DEFAULT_SERVICES;
let bookings = JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKINGS)) || getDefaultBookings();
let blockedDates = JSON.parse(localStorage.getItem(STORAGE_KEYS.BLOCKED)) || getDefaultBlockedDates();
let currentUser = JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION)) || null;

// UI State
let selectedCategory = "All";
let searchQuery = "";
let spotlightIndex = 0;
let spotlightInterval = null;
let activeModalService = null;
let serviceModalCalendar = null;
let ownerCalendarInstance = null;
let activeOwnerServiceId = services[0].id;

function getPublishedServices() {
  return services.filter(s => s.published !== false);
}

function persistAll() {
  localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(services));
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
  localStorage.setItem(STORAGE_KEYS.BLOCKED, JSON.stringify(blockedDates));
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(currentUser));
}

function resetDemoData() {
  localStorage.removeItem(STORAGE_KEYS.SERVICES);
  localStorage.removeItem(STORAGE_KEYS.BOOKINGS);
  localStorage.removeItem(STORAGE_KEYS.BLOCKED);
  services = JSON.parse(JSON.stringify(DEFAULT_SERVICES));
  bookings = getDefaultBookings();
  blockedDates = getDefaultBlockedDates();
  activeOwnerServiceId = services[0].id;
  persistAll();
  renderAll();
  closeUserDropdown();
}

/**
 * ============================================================================
 * 3. E-COMMERCE LIVE SEARCH & FILTERING
 * ============================================================================
 */
function setupSearchListeners() {
  const desktopInput = document.getElementById("globalSearchInput");
  const mobileInput = document.getElementById("mobileSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");

  if (desktopInput) {
    desktopInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      if (mobileInput) mobileInput.value = searchQuery;
      clearBtn.classList.toggle("hidden", !searchQuery.trim());
      renderEcommerceSearchDropdown(searchQuery, "searchResultsDropdown");
      renderServicesGrid();
    });

    desktopInput.addEventListener("focus", () => {
      if (searchQuery.trim()) {
        renderEcommerceSearchDropdown(searchQuery, "searchResultsDropdown");
      }
    });
  }

  if (mobileInput) {
    mobileInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      if (desktopInput) desktopInput.value = searchQuery;
      renderEcommerceSearchDropdown(searchQuery, "mobileSearchDropdown");
      renderServicesGrid();
    });
  }
}

function getFilteredServicesByQuery(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return getPublishedServices().filter(s =>
    s.title.toLowerCase().includes(q) ||
    s.provider.toLowerCase().includes(q) ||
    s.category.toLowerCase().includes(q) ||
    s.offerBadge.toLowerCase().includes(q) ||
    s.packages.some(p => p.name.toLowerCase().includes(q))
  );
}

function renderEcommerceSearchDropdown(query, dropdownId) {
  const dropdown = document.getElementById(dropdownId);
  if (!dropdown) return;

  const q = query.trim();
  if (!q) {
    dropdown.classList.add("hidden");
    return;
  }

  const matches = getFilteredServicesByQuery(q);
  dropdown.classList.remove("hidden");

  if (matches.length === 0) {
    dropdown.innerHTML = `
      <div class="p-4 text-center">
        <p class="text-xs font-semibold text-slate-700">No relevant services found for "${escapeHtml(q)}"</p>
        <p class="text-[11px] text-slate-400 mt-0.5">Try searching "Dental", "Laptop", "Eye", or "Tax"</p>
      </div>
    `;
    return;
  }

  dropdown.innerHTML = `
    <div class="px-3.5 py-2 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
      <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Relevant Services (${matches.length})</span>
      <button onclick="scrollToCatalog()" class="text-[11px] font-semibold text-indigo-600 hover:underline">View in grid</button>
    </div>
    <div class="max-h-80 overflow-y-auto divide-y divide-slate-100">
      ${matches.map(s => {
        const startingPrice = formatPeso(s.packages[0]?.price || 1000);
        return `
          <button type="button" onclick="selectSearchResult('${s.id}')"
                  class="w-full p-3 flex items-center gap-3 hover:bg-indigo-50/60 transition text-left group">
            <img src="${s.image}" alt="${escapeHtml(s.title)}" class="w-12 h-12 rounded-xl object-cover shrink-0 border border-slate-200">
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-1.5">
                <span class="text-[10px] font-semibold text-indigo-600">${escapeHtml(s.category)}</span>
                <span class="text-slate-300">•</span>
                <span class="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">${escapeHtml(s.offerBadge)}</span>
              </div>
              <p class="text-xs font-bold text-slate-900 truncate group-hover:text-indigo-700 mt-0.5">${escapeHtml(s.title)}</p>
              <p class="text-[11px] text-slate-500 truncate">${escapeHtml(s.provider)}</p>
            </div>
            <div class="text-right shrink-0">
              <div class="text-xs font-extrabold text-slate-900">${startingPrice}</div>
              <div class="text-[10px] font-semibold text-indigo-600 mt-0.5">Book →</div>
            </div>
          </button>
        `;
      }).join("")}
    </div>
  `;
}

function selectSearchResult(serviceId) {
  hideAllSearchDropdowns();
  openServiceModal(serviceId);
}

function clearSearch() {
  searchQuery = "";
  const desktopInput = document.getElementById("globalSearchInput");
  const mobileInput = document.getElementById("mobileSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  if (desktopInput) desktopInput.value = "";
  if (mobileInput) mobileInput.value = "";
  if (clearBtn) clearBtn.classList.add("hidden");
  hideAllSearchDropdowns();
  renderServicesGrid();
}

function hideAllSearchDropdowns() {
  const d1 = document.getElementById("searchResultsDropdown");
  const d2 = document.getElementById("mobileSearchDropdown");
  if (d1) d1.classList.add("hidden");
  if (d2) d2.classList.add("hidden");
}

function scrollToCatalog() {
  hideAllSearchDropdowns();
  const el = document.getElementById("servicesCatalogSection");
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * ============================================================================
 * 4. NAVIGATION & ROLE-BASED AUTHENTICATION
 * ============================================================================
 */
function switchMainView(viewName) {
  ["home", "user-dashboard", "owner-dashboard", "admin-dashboard"].forEach(v => {
    const el = document.getElementById(`view-${v}`);
    if (el) el.classList.add("hidden");
  });

  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.remove("hidden");

  if (viewName === "user-dashboard") renderUserDashboard();
  if (viewName === "owner-dashboard") renderOwnerDashboard();
  if (viewName === "admin-dashboard") renderAdminDashboard();

  window.scrollTo({ top: 0, behavior: "smooth" });
  lucide.createIcons();
}

function toggleUserDropdown() {
  document.getElementById("userDropdownMenu").classList.toggle("hidden");
}

function closeUserDropdown() {
  document.getElementById("userDropdownMenu").classList.add("hidden");
}

document.addEventListener("click", (e) => {
  const userContainer = document.getElementById("userMenuContainer");
  if (userContainer && !userContainer.contains(e.target)) {
    closeUserDropdown();
  }

  const desktopSearch = document.getElementById("desktopSearchContainer");
  if (desktopSearch && !desktopSearch.contains(e.target)) {
    hideAllSearchDropdowns();
  }
});

function openAuthModal(defaultRole = "user") {
  closeUserDropdown();
  selectAuthRoleTab(defaultRole);

  const select = document.getElementById("authOwnerServiceSelect");
  select.innerHTML = services.map(s => `<option value="${s.id}">${s.title}${s.published === false ? " (Draft)" : ""}</option>`).join("");

  document.getElementById("authModal").classList.remove("hidden");
  lucide.createIcons();
}

function closeAuthModal() {
  document.getElementById("authModal").classList.add("hidden");
}

function selectAuthRoleTab(role) {
  document.getElementById("authRoleInput").value = role;

  ["user", "owner", "admin"].forEach(r => {
    const tab = document.getElementById(`authTab-${r}`);
    if (r === role) {
      tab.className = "py-2 rounded-lg transition text-center bg-white text-slate-900 shadow-2xs font-bold";
    } else {
      tab.className = "py-2 rounded-lg transition text-center text-slate-500 hover:text-slate-800";
    }
  });

  const descEl = document.getElementById("authRoleDescription");
  const ownerWrapper = document.getElementById("authOwnerServiceWrapper");
  const emailInput = document.getElementById("authEmailInput");
  const submitBtn = document.getElementById("authSubmitBtn");

  if (role === "user") {
    ownerWrapper.classList.add("hidden");
    descEl.className = "p-3 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs text-indigo-900";
    descEl.textContent = "Book appointments, view your upcoming schedule, and receive instant Gmail receipts.";
    emailInput.value = "alex.rivera@gmail.com";
    submitBtn.className = "w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-xs transition";
    submitBtn.textContent = "Continue as Standard User";
  } else if (role === "owner") {
    ownerWrapper.classList.remove("hidden");
    descEl.className = "p-3 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs text-emerald-900";
    descEl.textContent = "Edit PHP prices, discounts, and drafts before posting—and manage your service calendar.";
    emailInput.value = "dr.lin@brightsmile.com";
    submitBtn.className = "w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl shadow-xs transition";
    submitBtn.textContent = "Continue as Service Owner";
  } else {
    ownerWrapper.classList.add("hidden");
    descEl.className = "p-3 rounded-xl bg-amber-50/70 border border-amber-100 text-xs text-amber-900";
    descEl.textContent = "Control homepage spotlight ads, recommended badges, and oversee all platform bookings.";
    emailInput.value = "admin@appointflow.io";
    submitBtn.className = "w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-xl shadow-xs transition";
    submitBtn.textContent = "Continue as System Admin";
  }
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const role = document.getElementById("authRoleInput").value;
  const email = document.getElementById("authEmailInput").value.trim();
  const serviceId = document.getElementById("authOwnerServiceSelect").value;

  completeLogin(role, email, serviceId);
}

function quickDemoLogin(role) {
  if (role === "user") completeLogin("user", "alex.rivera@gmail.com", null);
  if (role === "owner") completeLogin("owner", "dr.lin@brightsmile.com", services[0].id);
  if (role === "admin") completeLogin("admin", "admin@appointflow.io", null);
}

function completeLogin(role, email, serviceId) {
  const nameFromEmail = email.split("@")[0].replace(".", " ").replace(/\b\w/g, l => l.toUpperCase());
  currentUser = {
    role,
    email,
    name: role === "admin" ? "Platform Admin" : nameFromEmail,
    serviceId: role === "owner" ? (serviceId || services[0].id) : null
  };

  if (role === "owner" && currentUser.serviceId) {
    activeOwnerServiceId = currentUser.serviceId;
  }

  persistAll();
  closeAuthModal();
  updateUserCornerUI();

  if (role === "user") switchMainView("home");
  if (role === "owner") switchMainView("owner-dashboard");
  if (role === "admin") switchMainView("admin-dashboard");
}

function logoutUser() {
  currentUser = null;
  persistAll();
  closeUserDropdown();
  updateUserCornerUI();
  switchMainView("home");
}

function navigateToRoleDashboard() {
  closeUserDropdown();
  if (!currentUser) return openAuthModal("user");
  if (currentUser.role === "user") switchMainView("user-dashboard");
  if (currentUser.role === "owner") switchMainView("owner-dashboard");
  if (currentUser.role === "admin") switchMainView("admin-dashboard");
}

function updateUserCornerUI() {
  const avatar = document.getElementById("userAvatarBadge");
  const nameEl = document.getElementById("userCornerName");
  const roleEl = document.getElementById("userCornerRole");
  const headerInfo = document.getElementById("dropdownHeaderInfo");
  const loggedOutActions = document.getElementById("dropdownLoggedOutActions");
  const loggedInActions = document.getElementById("dropdownLoggedInActions");
  const dashLabel = document.getElementById("dropdownDashboardLabel");
  const roleNav = document.getElementById("roleNavLinks");

  if (!currentUser) {
    avatar.className = "w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-semibold text-xs";
    avatar.innerHTML = `<i data-lucide="user" class="w-4 h-4"></i>`;
    nameEl.textContent = "Sign In";
    roleEl.textContent = "Guest Access";
    headerInfo.innerHTML = `
      <p class="text-xs font-semibold text-slate-900">Welcome to AppointFlow</p>
      <p class="text-[11px] text-slate-500 mt-0.5">Sign in as User, Service Owner, or Admin</p>
    `;
    loggedOutActions.classList.remove("hidden");
    loggedInActions.classList.add("hidden");
    roleNav.innerHTML = ``;
  } else {
    const roleMeta = {
      user: { label: "Standard User", bg: "bg-indigo-600 text-white", dash: "My Appointments" },
      owner: { label: "Service Owner", bg: "bg-emerald-600 text-white", dash: "Owner Calendar" },
      admin: { label: "System Admin", bg: "bg-amber-600 text-white", dash: "Admin Panel" }
    }[currentUser.role];

    avatar.className = `w-8 h-8 rounded-full ${roleMeta.bg} flex items-center justify-center font-bold text-xs`;
    avatar.textContent = currentUser.name.charAt(0).toUpperCase();
    nameEl.textContent = currentUser.name;
    roleEl.textContent = roleMeta.label;

    headerInfo.innerHTML = `
      <p class="text-xs font-bold text-slate-900">${currentUser.name}</p>
      <p class="text-[11px] text-slate-500 truncate">${currentUser.email}</p>
    `;
    loggedOutActions.classList.add("hidden");
    loggedInActions.classList.remove("hidden");
    dashLabel.textContent = roleMeta.dash;

    roleNav.innerHTML = `
      <button onclick="navigateToRoleDashboard()" class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition">
        ${roleMeta.dash}
      </button>
    `;
  }
  lucide.createIcons();
}

/**
 * ============================================================================
 * 5. HOMEPAGE: FLOATING SPOTLIGHT CAROUSEL, RECOMMENDED & SERVICES CATALOG
 * ============================================================================
 */
function renderSpotlightCarousel() {
  const featured = getPublishedServices().filter(s => s.spotlight);
  const container = document.getElementById("spotlightContainer");
  const dotsContainer = document.getElementById("spotlightDots");

  if (featured.length === 0) {
    container.innerHTML = `<div class="p-8 text-center w-full text-slate-300 text-sm">No featured spotlights active.</div>`;
    dotsContainer.innerHTML = "";
    return;
  }

  if (spotlightIndex >= featured.length) spotlightIndex = 0;
  const item = featured[spotlightIndex];

  container.innerHTML = `
    <img src="${item.image}" alt="${item.title}" class="absolute inset-0 w-full h-full object-cover opacity-35">
    <div class="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/85 to-transparent"></div>

    <div class="relative z-10 p-6 sm:p-10 max-w-2xl space-y-3">
      <div class="flex flex-wrap items-center gap-2">
        <span class="px-3 py-1 rounded-full text-xs font-bold bg-amber-400 text-slate-950 shadow-xs">
          ${item.offerBadge}
        </span>
        <span class="px-2.5 py-1 rounded-full text-xs font-medium bg-white/15 text-white backdrop-blur-xs">
          ${item.category}
        </span>
      </div>

      <h3 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
        ${item.title}
      </h3>
      <p class="text-xs sm:text-sm text-slate-200 line-clamp-2">
        ${item.description}
      </p>

      <div class="pt-2 flex flex-wrap items-center gap-4">
        <button onclick="openServiceModal('${item.id}')"
                class="px-5 py-2.5 bg-white hover:bg-indigo-50 text-slate-900 font-bold text-xs sm:text-sm rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer">
          <i data-lucide="calendar-check" class="w-4 h-4 text-indigo-600"></i>
          Book This Offer
        </button>
        <span class="text-xs text-slate-300 font-medium">
          ${item.provider} • ⭐ ${item.rating}
        </span>
      </div>
    </div>
  `;

  dotsContainer.innerHTML = featured.map((_, idx) => `
    <button onclick="goToSpotlight(${idx})" aria-label="Slide ${idx + 1}"
            class="h-2 rounded-full transition-all ${idx === spotlightIndex ? 'w-7 bg-indigo-600' : 'w-2 bg-slate-300 hover:bg-slate-400'}">
    </button>
  `).join("");

  lucide.createIcons();
}

function nextSpotlight() {
  const featured = getPublishedServices().filter(s => s.spotlight);
  if (!featured.length) return;
  spotlightIndex = (spotlightIndex + 1) % featured.length;
  renderSpotlightCarousel();
}

function prevSpotlight() {
  const featured = getPublishedServices().filter(s => s.spotlight);
  if (!featured.length) return;
  spotlightIndex = (spotlightIndex - 1 + featured.length) % featured.length;
  renderSpotlightCarousel();
}

function goToSpotlight(idx) {
  spotlightIndex = idx;
  renderSpotlightCarousel();
}

function startSpotlightAutoplay() {
  if (spotlightInterval) clearInterval(spotlightInterval);
  spotlightInterval = setInterval(nextSpotlight, 6000);
}

function renderRecommendedSection() {
  const recServices = getPublishedServices().filter(s => s.recommended);
  const grid = document.getElementById("recommendedGrid");
  const section = document.getElementById("recommendedSection");

  if (recServices.length === 0) {
    section.classList.add("hidden");
    return;
  }
  section.classList.remove("hidden");

  grid.innerHTML = recServices.map(s => `
    <div onclick="openServiceModal('${s.id}')"
         class="group bg-white rounded-2xl border border-slate-200/90 p-4 hover:border-indigo-300 hover:shadow-md transition cursor-pointer flex items-center gap-4">
      <img src="${s.image}" alt="${s.title}" class="w-20 h-20 rounded-xl object-cover shrink-0 group-hover:scale-105 transition duration-300">
      <div class="min-w-0 flex-1">
        <span class="inline-block text-[10px] font-bold uppercase tracking-wider text-indigo-600 mb-0.5">${s.category}</span>
        <h3 class="text-sm font-bold text-slate-900 truncate group-hover:text-indigo-600 transition">${s.title}</h3>
        <p class="text-xs text-slate-500 truncate mt-0.5">${s.provider}</p>
        <div class="flex items-center justify-between mt-2">
          <span class="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">${s.offerBadge}</span>
          <span class="text-xs font-bold text-slate-700">⭐ ${s.rating}</span>
        </div>
      </div>
    </div>
  `).join("");
}

function renderCategoryPills() {
  const bar = document.getElementById("categoryFilterBar");
  bar.innerHTML = CATEGORIES.map(cat => {
    const active = cat === selectedCategory;
    return `
      <button onclick="selectCategory('${cat}')"
              class="px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }">
        ${cat}
      </button>
    `;
  }).join("");
}

function selectCategory(cat) {
  selectedCategory = cat;
  renderCategoryPills();
  renderServicesGrid();
}

function resetFilters() {
  selectedCategory = "All";
  clearSearch();
  renderCategoryPills();
  renderServicesGrid();
}

function renderServicesGrid() {
  const grid = document.getElementById("allServicesGrid");
  const emptyState = document.getElementById("emptyServicesState");

  const filtered = getPublishedServices().filter(s => {
    const matchesCat = selectedCategory === "All" || s.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch = !q ||
      s.title.toLowerCase().includes(q) ||
      s.provider.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q) ||
      s.offerBadge.toLowerCase().includes(q) ||
      s.packages.some(p => p.name.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  grid.innerHTML = filtered.map(s => {
    const startingPrice = formatPeso(s.packages[0]?.price || 1000);
    return `
      <article onclick="openServiceModal('${s.id}')"
               class="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-indigo-300 hover:shadow-lg transition-all duration-200 flex flex-col cursor-pointer">
        <div class="relative h-44 overflow-hidden bg-slate-100">
          <img src="${s.image}" alt="${s.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300">
          <span class="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white/95 text-slate-900 shadow-xs">
            ${s.offerBadge}
          </span>
          <span class="absolute bottom-3 right-3 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-900/80 text-white backdrop-blur-xs">
            ⭐ ${s.rating} (${s.reviews})
          </span>
        </div>

        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div class="text-[11px] font-semibold text-indigo-600 mb-1">${s.category}</div>
            <h3 class="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition leading-snug">
              ${s.title}
            </h3>
            <p class="text-xs text-slate-500 mt-1">${s.provider}</p>
            <p class="text-xs text-slate-600 mt-2.5 line-clamp-2">${s.description}</p>
          </div>

          <div class="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span class="text-[10px] uppercase tracking-wider text-slate-400 block">Starts at</span>
              <span class="text-sm font-extrabold text-slate-900">${startingPrice}</span>
              <span class="text-[11px] text-slate-400"> / ${s.duration}</span>
            </div>
            <span class="px-3.5 py-2 rounded-xl bg-indigo-50 group-hover:bg-indigo-600 text-indigo-700 group-hover:text-white text-xs font-semibold transition flex items-center gap-1.5">
              <i data-lucide="calendar" class="w-3.5 h-3.5"></i>
              Check Availability
            </span>
          </div>
        </div>
      </article>
    `;
  }).join("");

  lucide.createIcons();
}

/**
 * 6. SERVICE-SPECIFIC SCHEDULING MODAL & DEDICATED CALENDAR
 */
function openServiceModal(serviceId) {
  const service = services.find(s => s.id === serviceId);
  if (!service) return;

  activeModalService = service;

  const banner = document.getElementById("modalServiceBanner");
  banner.className = `bg-gradient-to-r ${service.bannerGradient} px-6 py-5 text-white flex items-start justify-between gap-4`;
  document.getElementById("modalServiceCategory").textContent = service.category;
  document.getElementById("modalServiceOfferBadge").textContent = service.offerBadge;
  document.getElementById("modalServiceTitle").textContent = service.title;
  document.getElementById("modalServiceProvider").textContent = `${service.provider} • ${service.duration} • ${service.location}`;

  const pkgContainer = document.getElementById("modalPackageOptions");
  pkgContainer.innerHTML = service.packages.map((pkg, idx) => {
    const formattedPrice = formatPeso(pkg.price);
    const formattedOrig = formatPeso(pkg.originalPrice);
    return `
      <label class="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-white hover:border-indigo-400 cursor-pointer transition">
        <div class="flex items-center gap-2.5">
          <input type="radio" name="servicePackage" value="${pkg.name} (${formattedPrice})" ${idx === 0 ? "checked" : ""}
                 class="text-indigo-600 focus:ring-indigo-500">
          <div>
            <div class="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
              ${pkg.name}
              ${pkg.tag ? `<span class="px-1.5 py-0.5 text-[10px] font-bold bg-amber-100 text-amber-800 rounded">${pkg.tag}</span>` : ""}
            </div>
          </div>
        </div>
        <div class="text-right">
          <span class="text-xs font-extrabold text-slate-900">${formattedPrice}</span>
          ${formattedOrig ? `<span class="text-[11px] text-slate-400 line-through ml-1">${formattedOrig}</span>` : ""}
        </div>
      </label>
    `;
  }).join("");

  document.getElementById("modalSelectedDate").value = "";
  document.getElementById("modalSelectedTime").value = "";
  document.getElementById("modalSelectedDateLabel").textContent = "Click a calendar date";
  document.getElementById("modalTimeSlotsGrid").innerHTML = `
    <div class="col-span-3 text-center py-3 text-xs text-slate-400">
      Select an open date on the calendar first
    </div>
  `;
  document.getElementById("modalFormError").classList.add("hidden");

  if (currentUser) {
    document.getElementById("modalClientName").value = currentUser.name;
    document.getElementById("modalClientEmail").value = currentUser.email;
  }

  document.getElementById("serviceBookingModal").classList.remove("hidden");
  lucide.createIcons();

  setTimeout(() => renderServiceModalCalendar(service.id), 40);
}

function closeServiceModal() {
  document.getElementById("serviceBookingModal").classList.add("hidden");
  if (serviceModalCalendar) {
    serviceModalCalendar.destroy();
    serviceModalCalendar = null;
  }
}

function getServiceCalendarEvents(serviceId) {
  const serviceBookings = bookings
    .filter(b => b.serviceId === serviceId)
    .map(b => ({
      id: b.id,
      title: `${b.time} • Reserved`,
      start: b.date,
      backgroundColor: "#4f46e5",
      borderColor: "#4f46e5"
    }));

  const serviceBlocks = blockedDates
    .filter(bl => bl.serviceId === serviceId)
    .map(bl => ({
      title: `Unavailable (${bl.reason})`,
      start: bl.date,
      allDay: true,
      backgroundColor: "#f43f5e",
      borderColor: "#f43f5e"
    }));

  return [...serviceBookings, ...serviceBlocks];
}

function renderServiceModalCalendar(serviceId) {
  const calendarEl = document.getElementById("serviceSpecificCalendar");
  if (serviceModalCalendar) serviceModalCalendar.destroy();

  const todayStr = new Date().toISOString().split("T")[0];

  serviceModalCalendar = new FullCalendar.Calendar(calendarEl, {
    initialView: "dayGridMonth",
    height: "auto",
    headerToolbar: {
      left: "prev,next today",
      center: "title",
      right: ""
    },
    validRange: { start: todayStr },
    events: getServiceCalendarEvents(serviceId),
    dateClick: function(info) {
      const clickedDate = info.dateStr;

      const isBlocked = blockedDates.some(bl => bl.serviceId === serviceId && bl.date === clickedDate);
      if (isBlocked) {
        showModalError("The provider is unavailable on this date. Please select another day.");
        return;
      }

      document.getElementById("modalFormError").classList.add("hidden");

      document.querySelectorAll("#serviceSpecificCalendar .fc-daygrid-day").forEach(cell => {
        cell.classList.remove("fc-day-selected");
      });
      info.dayEl.classList.add("fc-day-selected");

      handleServiceDateSelected(serviceId, clickedDate);
    }
  });

  serviceModalCalendar.render();
}

function handleServiceDateSelected(serviceId, dateStr) {
  document.getElementById("modalSelectedDate").value = dateStr;
  document.getElementById("modalSelectedTime").value = "";

  const formattedDate = new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "short", month: "short", day: "numeric"
  });
  document.getElementById("modalSelectedDateLabel").textContent = formattedDate;

  const takenTimes = bookings
    .filter(b => b.serviceId === serviceId && b.date === dateStr)
    .map(b => b.time);

  const grid = document.getElementById("modalTimeSlotsGrid");
  grid.innerHTML = DAILY_TIME_SLOTS.map(slot => {
    const isTaken = takenTimes.includes(slot);
    if (isTaken) {
      return `
        <button type="button" disabled class="py-2 px-1 text-[11px] font-medium rounded-lg bg-slate-100 text-slate-400 border border-slate-200 line-through cursor-not-allowed">
          ${slot}
        </button>
      `;
    }
    return `
      <button type="button" onclick="selectModalTimeSlot(this, '${slot}')"
              class="slot-btn py-2 px-1 text-[11px] font-semibold rounded-lg bg-white text-slate-700 border border-slate-300 hover:border-indigo-500 hover:text-indigo-600 transition cursor-pointer">
        ${slot}
      </button>
    `;
  }).join("");
}

function selectModalTimeSlot(btn, slot) {
  document.getElementById("modalSelectedTime").value = slot;
  document.querySelectorAll("#modalTimeSlotsGrid .slot-btn").forEach(b => {
    b.classList.remove("bg-indigo-600", "text-white", "border-indigo-600");
    b.classList.add("bg-white", "text-slate-700", "border-slate-300");
  });
  btn.classList.remove("bg-white", "text-slate-700", "border-slate-300");
  btn.classList.add("bg-indigo-600", "text-white", "border-indigo-600");
}

function showModalError(msg) {
  const err = document.getElementById("modalFormError");
  err.textContent = msg;
  err.classList.remove("hidden");
}

document.getElementById("serviceAppointmentForm").addEventListener("submit", async function(e) {
  e.preventDefault();
  if (!activeModalService) return;

  const date = document.getElementById("modalSelectedDate").value;
  const time = document.getElementById("modalSelectedTime").value;
  const clientName = document.getElementById("modalClientName").value.trim();
  const clientEmail = document.getElementById("modalClientEmail").value.trim();
  const notes = document.getElementById("modalClientNotes").value.trim();
  const selectedPkg = document.querySelector('input[name="servicePackage"]:checked')?.value || activeModalService.packages[0].name;

  if (!date || !time) {
    showModalError("Please pick an available date and time slot on the calendar.");
    return;
  }

  const conflict = bookings.some(b =>
    b.serviceId === activeModalService.id && b.date === date && b.time === time
  );
  if (conflict) {
    showModalError("That time slot was just reserved. Please select another slot.");
    handleServiceDateSelected(activeModalService.id, date);
    return;
  }

  const submitBtn = document.getElementById("modalSubmitBtn");
  submitBtn.disabled = true;
  submitBtn.innerHTML = `<span class="animate-pulse">Confirming & Sending Receipt...</span>`;

  const referenceId = "APT-" + Math.floor(1000 + Math.random() * 9000);
  const newBooking = {
    id: referenceId,
    serviceId: activeModalService.id,
    packageName: selectedPkg,
    clientName,
    clientEmail,
    date,
    time,
    notes: notes || "None"
  };

  let dispatchLabel = `Gmail receipt sent to ${clientEmail} (Demo Mode)`;
  if (isEmailConfigured() && window.emailjs) {
    try {
      await emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, {
        to_name: clientName,
        to_email: clientEmail,
        reference_id: referenceId,
        service_type: `${activeModalService.title} — ${selectedPkg}`,
        appointment_date: date,
        appointment_time: time,
        notes: newBooking.notes
      });
      dispatchLabel = `Live Gmail receipt dispatched to ${clientEmail}`;
    } catch (err) {
      console.error("EmailJS Error:", err);
      dispatchLabel = `Appointment saved (EmailJS error — check console)`;
    }
  } else {
    await new Promise(r => setTimeout(r, 450));
  }

  bookings.push(newBooking);
  persistAll();

  submitBtn.disabled = false;
  submitBtn.innerHTML = `<i data-lucide="mail-check" class="w-4 h-4"></i><span>Confirm Booking & Send Gmail Receipt</span>`;

  closeServiceModal();
  showReceiptModal(newBooking, activeModalService.title, dispatchLabel);
});

function showReceiptModal(booking, serviceTitle, statusText) {
  document.getElementById("receiptRefId").textContent = "#" + booking.id;
  document.getElementById("receiptService").textContent = serviceTitle;
  document.getElementById("receiptPackage").textContent = booking.packageName;
  document.getElementById("receiptDateTime").textContent = `${booking.date} at ${booking.time}`;
  document.getElementById("receiptEmail").textContent = booking.clientEmail;
  document.getElementById("receiptDispatchStatus").textContent = statusText;

  document.getElementById("receiptModal").classList.remove("hidden");
  lucide.createIcons();
}

function closeReceiptModal() {
  document.getElementById("receiptModal").classList.add("hidden");
}

/**
 * 7. STANDARD USER DASHBOARD
 */
function renderUserDashboard() {
  const listEl = document.getElementById("userBookingsList");
  const emailFilter = currentUser?.email?.toLowerCase();

  const userBookings = emailFilter
    ? bookings.filter(b => b.clientEmail.toLowerCase() === emailFilter)
    : bookings;

  if (userBookings.length === 0) {
    listEl.innerHTML = `
      <div class="col-span-full bg-white rounded-2xl border border-slate-200 p-10 text-center">
        <p class="text-sm font-semibold text-slate-800">No appointments booked yet</p>
        <p class="text-xs text-slate-500 mt-1">Explore services on the homepage to schedule your first appointment.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = userBookings.map(b => {
    const srv = services.find(s => s.id === b.serviceId);
    return `
      <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col justify-between gap-4">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <span class="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md">#${b.id}</span>
            <span class="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">Gmail Receipt Sent</span>
          </div>
          <h3 class="text-base font-bold text-slate-900">${srv ? srv.title : "Service Appointment"}</h3>
          <p class="text-xs text-slate-500 mt-0.5">${b.packageName}</p>
        </div>

        <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
          <span class="font-semibold text-slate-800 flex items-center gap-1.5">
            <i data-lucide="calendar" class="w-3.5 h-3.5 text-indigo-600"></i>
            ${b.date} • ${b.time}
          </span>
          <button onclick="cancelBooking('${b.id}')" class="text-rose-600 hover:underline font-medium">Cancel</button>
        </div>
      </div>
    `;
  }).join("");

  lucide.createIcons();
}

function cancelBooking(bookingId) {
  bookings = bookings.filter(b => b.id !== bookingId);
  persistAll();
  renderUserDashboard();
}

/**
 * ============================================================================
 * 8. SERVICE OWNER PORTAL (EDITABLE PRICING, OFFERS, PRE-POST DRAFTS & CALENDAR)
 * ============================================================================
 */
function renderOwnerDashboard() {
  const switcher = document.getElementById("ownerServiceSwitcher");
  switcher.innerHTML = services.map(s =>
    `<option value="${s.id}" ${s.id === activeOwnerServiceId ? "selected" : ""}>${s.title}${s.published === false ? " [Draft]" : ""}</option>`
  ).join("");

  const srv = services.find(s => s.id === activeOwnerServiceId) || services[0];
  activeOwnerServiceId = srv.id;

  const isPublished = srv.published !== false;
  const statusBadge = document.getElementById("ownerPublishStatusBadge");
  statusBadge.textContent = isPublished ? "Published Live" : "Draft (Unpublished)";
  statusBadge.className = isPublished
    ? "px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md bg-emerald-50 text-emerald-700"
    : "px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md bg-amber-100 text-amber-800";

  document.getElementById("ownerServiceTitle").textContent = srv.title;
  document.getElementById("ownerServiceCategoryBadge").textContent = `${srv.category} • ${srv.provider}`;
  document.getElementById("ownerTitleInput").value = srv.title;
  document.getElementById("ownerOfferInput").value = srv.offerBadge;
  document.getElementById("ownerSaveFeedback").classList.add("hidden");

  renderOwnerPackageEditor(srv.packages || []);

  const srvBookings = bookings.filter(b => b.serviceId === srv.id);
  document.getElementById("ownerBookingCount").textContent = srvBookings.length;

  const listEl = document.getElementById("ownerBookingsList");
  if (srvBookings.length === 0) {
    listEl.innerHTML = `<p class="text-xs text-slate-400 text-center py-6">No client bookings for this service yet.</p>`;
  } else {
    listEl.innerHTML = srvBookings.map(b => `
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-1">
        <div class="flex items-center justify-between">
          <span class="font-bold text-slate-900">${b.clientName}</span>
          <span class="font-mono text-[10px] text-indigo-600 font-semibold">#${b.id}</span>
        </div>
        <div class="text-slate-600 font-medium">${b.date} at ${b.time}</div>
        <div class="text-[11px] text-slate-500 truncate">${b.packageName}</div>
      </div>
    `).join("");
  }

  renderOwnerCalendar(srv.id);
  lucide.createIcons();
}

function renderOwnerPackageEditor(pkgList) {
  const editor = document.getElementById("ownerPackagesEditor");
  editor.innerHTML = pkgList.map((pkg, i) => `
    <div class="owner-pkg-row p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2" data-pkg-id="${pkg.id || "pkg-" + (i + 1)}">
      <div class="flex items-center gap-2">
        <input type="text" class="pkg-name flex-1 px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium"
               placeholder="Package name" value="${escapeHtml(pkg.name || "")}">
        ${pkgList.length > 1 ? `
          <button type="button" onclick="removeOwnerPackageRow(${i})" class="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg" title="Remove package">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          </button>
        ` : ""}
      </div>
      <div class="grid grid-cols-3 gap-2">
        <div>
          <label class="block text-[10px] font-semibold text-slate-500 mb-0.5">Price (₱)</label>
          <input type="number" min="0" step="10" class="pkg-price w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                 placeholder="1500" value="${parsePriceNumber(pkg.price)}">
        </div>
        <div>
          <label class="block text-[10px] font-semibold text-slate-500 mb-0.5">Original (₱)</label>
          <input type="number" min="0" step="10" class="pkg-orig w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                 placeholder="Optional" value="${parsePriceNumber(pkg.originalPrice)}">
        </div>
        <div>
          <label class="block text-[10px] font-semibold text-slate-500 mb-0.5">Promo Tag</label>
          <input type="text" class="pkg-tag w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                 placeholder="e.g. 20% OFF" value="${escapeHtml(pkg.tag || "")}">
        </div>
      </div>
    </div>
  `).join("");
  lucide.createIcons();
}

function collectPackagesFromEditor() {
  const rows = document.querySelectorAll("#ownerPackagesEditor .owner-pkg-row");
  const updated = [];
  rows.forEach((row, idx) => {
    const name = row.querySelector(".pkg-name").value.trim() || `Package ${idx + 1}`;
    const priceRaw = row.querySelector(".pkg-price").value.trim();
    const origRaw = row.querySelector(".pkg-orig").value.trim();
    const tagRaw = row.querySelector(".pkg-tag").value.trim();

    updated.push({
      id: row.dataset.pkgId || `pkg-${idx + 1}`,
      name,
      price: formatPeso(priceRaw !== "" ? Number(priceRaw) : 1000),
      originalPrice: origRaw !== "" ? formatPeso(Number(origRaw)) : null,
      tag: tagRaw || null
    });
  });
  return updated;
}

function addOwnerPackageRow() {
  const currentPkgs = collectPackagesFromEditor();
  currentPkgs.push({
    id: `pkg-${Date.now()}`,
    name: "Additional Session Package",
    price: "₱1,500",
    originalPrice: null,
    tag: null
  });
  renderOwnerPackageEditor(currentPkgs);
}

function removeOwnerPackageRow(index) {
  const currentPkgs = collectPackagesFromEditor();
  if (currentPkgs.length <= 1) return;
  currentPkgs.splice(index, 1);
  renderOwnerPackageEditor(currentPkgs);
}

function createDraftService() {
  const draftId = "srv-draft-" + Date.now();
  const newDraft = {
    id: draftId,
    title: "New Service Draft",
    provider: currentUser?.name ? `${currentUser.name} Studio` : "Independent Provider",
    category: "Wellness & Beauty",
    rating: "5.0",
    reviews: 1,
    duration: "60 mins",
    location: "Metro Manila / Online",
    offerBadge: "10% OFF Opening Promo",
    published: false,
    spotlight: false,
    recommended: false,
    bannerGradient: "from-emerald-600 to-teal-700",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80",
    description: "Customize your service pricing, discount badge, and availability calendar before posting.",
    packages: [
      { id: "pkg-1", name: "Standard Session", price: "₱1,500", originalPrice: "₱1,800", tag: "Promo" }
    ]
  };

  services.unshift(newDraft);
  activeOwnerServiceId = draftId;
  persistAll();
  renderOwnerDashboard();
}

function saveOwnerService(shouldPublish) {
  const srv = services.find(s => s.id === activeOwnerServiceId);
  if (!srv) return;

  const newTitle = document.getElementById("ownerTitleInput").value.trim();
  const newOffer = document.getElementById("ownerOfferInput").value.trim();
  const updatedPackages = collectPackagesFromEditor();

  if (newTitle) srv.title = newTitle;
  srv.offerBadge = newOffer || "Special Offer";
  srv.packages = updatedPackages;
  if (shouldPublish) {
    srv.published = true;
  }

  persistAll();
  renderSpotlightCarousel();
  renderRecommendedSection();
  renderServicesGrid();
  renderOwnerDashboard();

  const fb = document.getElementById("ownerSaveFeedback");
  fb.textContent = shouldPublish
    ? "Service & PHP pricing posted live to the homepage!"
    : "Draft saved! Still unpublished until you click Post / Update Live Service.";
  fb.classList.remove("hidden");
}

function switchOwnerService(serviceId) {
  activeOwnerServiceId = serviceId;
  renderOwnerDashboard();
}

function renderOwnerCalendar(serviceId) {
  const calEl = document.getElementById("ownerCalendar");
  if (ownerCalendarInstance) ownerCalendarInstance.destroy();

  const todayStr = new Date().toISOString().split("T")[0];

  const ownerEvents = [
    ...bookings
      .filter(b => b.serviceId === serviceId)
      .map(b => ({
        title: `${b.time} - ${b.clientName}`,
        start: b.date,
        backgroundColor: "#4f46e5",
        borderColor: "#4f46e5"
      })),
    ...blockedDates
      .filter(bl => bl.serviceId === serviceId)
      .map(bl => ({
        title: `BLOCKED: ${bl.reason}`,
        start: bl.date,
        allDay: true,
        backgroundColor: "#f43f5e",
        borderColor: "#f43f5e"
      }))
  ];

  ownerCalendarInstance = new FullCalendar.Calendar(calEl, {
    initialView: "dayGridMonth",
    height: "auto",
    headerToolbar: {
      left: "prev,next today",
      center: "title",
      right: "dayGridMonth,listWeek"
    },
    validRange: { start: todayStr },
    events: ownerEvents,
    dateClick: function(info) {
      const clickedDate = info.dateStr;
      const existingBlockIdx = blockedDates.findIndex(
        bl => bl.serviceId === serviceId && bl.date === clickedDate
      );

      if (existingBlockIdx > -1) {
        if (confirm(`Unblock ${clickedDate} so clients can book appointments?`)) {
          blockedDates.splice(existingBlockIdx, 1);
          persistAll();
          renderOwnerCalendar(serviceId);
        }
      } else {
        const reason = prompt(`Block ${clickedDate} from client bookings? Enter reason (e.g., Holiday, Fully Booked):`, "Provider Unavailable");
        if (reason !== null) {
          blockedDates.push({
            serviceId,
            date: clickedDate,
            reason: reason.trim() || "Unavailable"
          });
          persistAll();
          renderOwnerCalendar(serviceId);
        }
      }
    }
  });

  ownerCalendarInstance.render();
}

/**
 * ============================================================================
 * 9. ADMIN CONTROL PANEL
 * ============================================================================
 */
function renderAdminDashboard() {
  document.getElementById("adminStatServices").textContent = services.length;
  document.getElementById("adminStatBookings").textContent = bookings.length;

  const tbody = document.getElementById("adminServicesTableBody");
  tbody.innerHTML = services.map(s => {
    const count = bookings.filter(b => b.serviceId === s.id).length;
    const basePrice = formatPeso(s.packages[0]?.price || 1000);
    return `
      <tr class="hover:bg-slate-50/70">
        <td class="py-3.5 px-6">
          <div class="font-bold text-slate-900">
            ${s.title}
            ${s.published === false ? `<span class="ml-1.5 px-1.5 py-0.5 text-[10px] bg-amber-100 text-amber-800 rounded">Draft</span>` : ""}
          </div>
          <div class="text-[11px] text-slate-500">${s.provider} • From ${basePrice}</div>
        </td>
        <td class="py-3.5 px-4 text-slate-600">${s.category}</td>
        <td class="py-3.5 px-4">
          <span class="px-2 py-0.5 rounded bg-amber-50 text-amber-800 font-semibold text-[11px]">${s.offerBadge}</span>
        </td>
        <td class="py-3.5 px-4 text-center">
          <input type="checkbox" ${s.spotlight ? "checked" : ""} onchange="toggleServiceFlag('${s.id}', 'spotlight')"
                 class="w-4 h-4 accent-indigo-600 cursor-pointer">
        </td>
        <td class="py-3.5 px-4 text-center">
          <input type="checkbox" ${s.recommended ? "checked" : ""} onchange="toggleServiceFlag('${s.id}', 'recommended')"
                 class="w-4 h-4 accent-emerald-600 cursor-pointer">
        </td>
        <td class="py-3.5 px-6 text-right font-bold text-slate-800">${count}</td>
      </tr>
    `;
  }).join("");

  const logEl = document.getElementById("adminAllBookingsList");
  logEl.innerHTML = bookings.map(b => {
    const srv = services.find(s => s.id === b.serviceId);
    return `
      <div class="px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div>
          <span class="font-mono font-bold text-indigo-600 mr-2">#${b.id}</span>
          <span class="font-bold text-slate-900">${b.clientName}</span>
          <span class="text-slate-400 mx-1">•</span>
          <span class="text-slate-600">${srv ? srv.title : b.serviceId}</span>
        </div>
        <div class="text-slate-500 font-medium">${b.date} at ${b.time} (${b.clientEmail})</div>
      </div>
    `;
  }).join("");
}

function toggleServiceFlag(serviceId, flag) {
  const srv = services.find(s => s.id === serviceId);
  if (!srv) return;
  srv[flag] = !srv[flag];
  persistAll();
  renderSpotlightCarousel();
  renderRecommendedSection();
}

/**
 * ============================================================================
 * 10. INITIAL BOOTSTRAP
 * ============================================================================
 */
function renderAll() {
  updateUserCornerUI();
  renderSpotlightCarousel();
  renderRecommendedSection();
  renderCategoryPills();
  renderServicesGrid();
  lucide.createIcons();
}

document.addEventListener("DOMContentLoaded", () => {
  setupSearchListeners();
  renderAll();
  startSpotlightAutoplay();
});