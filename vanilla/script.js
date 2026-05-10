// Navigation configuration
const userNavigation = [
  { name: 'Dashboard', icon: 'layout-dashboard', id: 'DASHBOARD' },
  { name: 'Plan Trip', icon: 'plus', id: 'WIZARD' },
  { name: 'Explore', icon: 'search', id: 'DISCOVERY' },
  { name: 'My Trips', icon: 'map', id: 'ITINERARY' },
  { name: 'Packing', icon: 'backpack', id: 'PACKING' },
  { name: 'Community', icon: 'users', id: 'COMMUNITY' },
  { name: 'Profile', icon: 'user', id: 'PROFILE' }
];

const adminNavigation = [
  { name: 'Command Center', icon: 'shield', id: 'ADMIN_PANEL' }
];

let currentUserRole = 'USER';



let currentPage = 'LOGIN';

// Wizard State
let wizardStep = 1;
let wizardData = {
  name: '',
  startDate: '',
  endDate: '',
  duration: 0,
  budget: 50000,
  travelers: 1,
  startingPoint: '',
  modeOfTravel: 'Train',
  destinations: []
};

function resetWizard() {
  wizardStep = 1;
  wizardData = {
    name: '', startDate: '', endDate: '', duration: 0,
    budget: 50000, travelers: 1, startingPoint: '', modeOfTravel: 'Train',
    destinations: []
  };
}

// DOM Elements
const sidebarNav = document.getElementById('sidebar-nav');
const pageContainer = document.getElementById('page-container');
const userAvatar = document.getElementById('user-avatar');

// Initialize App
function init() {
  // Restore auth session from localStorage
  const savedUser = getCurrentUser();
  const savedToken = getToken();
  if (savedUser && savedToken) {
    currentUserRole = savedUser.role || 'USER';
    userAvatar.src = savedUser.avatar || 'https://i.pravatar.cc/150?u=default';
    currentPage = currentUserRole === 'ADMIN' ? 'ADMIN_PANEL' : 'DASHBOARD';
  } else {
    userAvatar.src = 'https://i.pravatar.cc/150?u=default';
    currentPage = 'LOGIN';
  }
  renderSidebar();
  renderPage();
}

function navigate(id) {
  currentPage = id;
  renderSidebar();
  renderPage();
}

function renderSidebar() {
  sidebarNav.innerHTML = '';
  const currentNavList = currentUserRole === 'ADMIN' ? adminNavigation : userNavigation;
  
  currentNavList.forEach(item => {
    const isActive = currentPage === item.id;
    const btn = document.createElement('button');
    btn.className = `w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive ? 'bg-white/10 text-white font-medium' : 'text-white/60 hover:text-white hover:bg-white/5'}`;
    btn.onclick = () => navigate(item.id);

    btn.innerHTML = `
      <i data-lucide="${item.icon}" class="w-5 h-5 ${isActive ? 'text-coral' : 'text-white/40 group-hover:text-white/60'}"></i>
      ${item.name}
      ${isActive ? '<div class="ml-auto w-1.5 h-1.5 rounded-full bg-coral"></div>' : ''}
    `;
    sidebarNav.appendChild(btn);
  });
  lucide.createIcons();
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

async function renderPage() {
  const pageContainer = document.getElementById('page-container');
  const appSidebar = document.getElementById('app-sidebar');
  const appHeader = document.getElementById('app-header');

  if (currentPage === 'LOGIN' || currentPage === 'REGISTER') {
    if (appSidebar) appSidebar.style.display = 'none';
    if (appHeader) appHeader.style.display = 'none';
    pageContainer.className = "flex-1 overflow-y-auto scrollbar-hide p-0";
  } else {
    if (appSidebar) appSidebar.style.display = '';
    if (appHeader) appHeader.style.display = '';
    pageContainer.className = "flex-1 overflow-y-auto p-6 md:p-10 scrollbar-hide";
  }

  // Show loading spinner for API-driven pages
  if (!['LOGIN', 'REGISTER', 'WIZARD'].includes(currentPage)) {
    pageContainer.innerHTML = '<div class="max-w-7xl mx-auto fade-in flex items-center justify-center py-32"><div class="text-center"><div class="w-12 h-12 border-4 border-gray-200 border-t-coral rounded-full animate-spin mx-auto mb-4"></div><p class="text-gray-400 font-medium">Loading...</p></div></div>';
  }

  let html = '';

  if (currentPage === 'LOGIN' || currentPage === 'REGISTER') {
    pageContainer.innerHTML = '<div class="w-full h-full fade-in" id="view-root"></div>';
    document.getElementById('view-root').innerHTML = renderAuth();
    lucide.createIcons();
    return;
  } else if (currentPage === 'DASHBOARD') {
    html = await renderDashboard();
  } else if (currentPage === 'DISCOVERY') {
    html = await renderDiscovery();
  } else if (currentPage === 'WIZARD') {
    html = renderWizard();
  } else if (currentPage === 'PROFILE') {
    html = await renderProfile();
  } else if (currentPage === 'ITINERARY') {
    html = await renderMyTrips();
  } else if (currentPage === 'PACKING') {
    html = await renderPacking();
  } else if (currentPage === 'COMMUNITY') {
    html = await renderCommunity();
  } else if (currentPage === 'FINANCE') {
    html = typeof renderTripFinance === 'function' ? renderTripFinance() : '<p>Finance module loading...</p>';
  } else if (currentPage === 'ADMIN_PANEL') {
    html = typeof renderAdminPanel === 'function' ? renderAdminPanel() : '<p>Admin module loading...</p>';
  } else if (currentPage === 'ITINERARY_VIEW') {
    html = typeof renderTripItinerary === 'function' ? renderTripItinerary() : '<p>Loading...</p>';
  } else {
    html = `
      <div class="text-center py-20">
        <h2 class="text-3xl font-display font-bold text-primary mb-4">${[...userNavigation, ...adminNavigation].find(n => n.id === currentPage)?.name || 'Page'}</h2>
        <p class="text-gray-500">This view is currently under construction.</p>
        <button onclick="navigate(currentUserRole === 'ADMIN' ? 'ADMIN_PANEL' : 'DASHBOARD')" class="mt-8 px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary/90">Go back Home</button>
      </div>
    `;
  }

  pageContainer.innerHTML = '<div class="max-w-7xl mx-auto fade-in" id="view-root"></div>';
  document.getElementById('view-root').innerHTML = html;

  lucide.createIcons();
  if (currentPage === 'FINANCE' && typeof initFinanceCharts === 'function') setTimeout(initFinanceCharts, 100);
  if (currentPage === 'ADMIN_PANEL' && typeof initAdminCharts === 'function') setTimeout(initAdminCharts, 100);
}

// Start app
document.addEventListener('DOMContentLoaded', init);
