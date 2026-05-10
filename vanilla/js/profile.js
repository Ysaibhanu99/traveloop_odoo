// --- Profile Page (API-driven) ---
let isEditingProfile = false;

function toggleEditProfile() { isEditingProfile = !isEditingProfile; renderPage(); }

async function saveProfile() {
  const data = {
    full_name: document.getElementById('edit-name')?.value,
    phone: document.getElementById('edit-phone')?.value,
    bio: document.getElementById('edit-bio')?.value,
    location: document.getElementById('edit-home-city')?.value,
  };
  const res = await apiUpdateProfile(data);
  if (res.error) { showToast(res.error); return; }
  setAuth(getToken(), res.user);
  isEditingProfile = false;
  renderPage();
  showToast('Profile updated successfully!');
}

async function renderProfile() {
  const profileRes = await apiGetProfile();
  const user = profileRes.user || getCurrentUser() || {};
  const tripsRes = await apiGetTrips();
  const trips = tripsRes.trips || [];

  const headerHtml = `
    <div class="relative bg-white rounded-[3rem] p-10 shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-gray-50 overflow-hidden group">
      <div class="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-coral/20 to-primary/20 transition-all duration-700 group-hover:h-40"></div>
      <div class="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8">
        <div class="relative shrink-0">
          <img src="${user.avatar || 'https://i.pravatar.cc/150?u=default'}" class="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl" />
          <div class="absolute bottom-0 right-0 w-8 h-8 bg-forest text-white rounded-full flex items-center justify-center border-2 border-white shadow-lg"><i data-lucide="check" class="w-4 h-4"></i></div>
        </div>
        <div class="flex-1 text-center md:text-left mt-4 md:mt-0">
          <h1 class="text-4xl font-display font-bold text-primary mb-1">${user.full_name || 'Traveler'}</h1>
          <p class="text-coral font-bold text-sm tracking-widest uppercase mb-4">${user.email}</p>
          <p class="text-gray-500 max-w-lg mx-auto md:mx-0 mb-4 leading-relaxed">${user.bio || 'No bio yet.'}</p>
          <div class="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-gray-500 font-medium">
            <div class="flex items-center gap-1 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100"><i data-lucide="map-pin" class="w-4 h-4 text-primary"></i> ${user.location || 'Not set'}</div>
            <div class="flex items-center gap-1 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100"><i data-lucide="mail" class="w-4 h-4 text-primary"></i> ${user.email}</div>
            <div class="flex items-center gap-1 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100"><i data-lucide="calendar" class="w-4 h-4 text-primary"></i> Joined ${formatDate(user.created_at)}</div>
          </div>
        </div>
        <button onclick="toggleEditProfile()" class="shrink-0 px-6 py-3 bg-nomad-bg text-primary hover:bg-gray-100 font-bold rounded-2xl transition-colors flex items-center gap-2 shadow-sm border border-gray-100">
          <i data-lucide="edit-3" class="w-4 h-4"></i> Edit Profile
        </button>
      </div>
    </div>`;

  const editFormHtml = isEditingProfile ? `
    <div class="bg-white rounded-[3rem] p-10 shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-gray-50 fade-in">
      <h3 class="text-2xl font-display font-bold text-primary mb-8">Edit Profile Details</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="space-y-2"><label class="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label><input id="edit-name" type="text" value="${user.full_name || ''}" class="w-full p-4 bg-nomad-bg/50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary font-medium" /></div>
        <div class="space-y-2"><label class="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Phone</label><input id="edit-phone" type="text" value="${user.phone || ''}" class="w-full p-4 bg-nomad-bg/50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary font-medium" /></div>
        <div class="space-y-2 md:col-span-2"><label class="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Bio</label><textarea id="edit-bio" rows="3" class="w-full p-4 bg-nomad-bg/50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary font-medium">${user.bio || ''}</textarea></div>
        <div class="space-y-2"><label class="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Location</label><input id="edit-home-city" type="text" value="${user.location || ''}" class="w-full p-4 bg-nomad-bg/50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary font-medium" /></div>
      </div>
      <div class="flex gap-4 mt-8">
        <button onclick="toggleEditProfile()" class="px-8 py-4 bg-nomad-bg text-gray-500 rounded-2xl font-bold hover:bg-gray-100 transition-colors">Cancel</button>
        <button onclick="saveProfile()" class="px-8 py-4 bg-primary text-white rounded-2xl font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">Save Changes</button>
      </div>
    </div>
  ` : `
    <div class="bg-white rounded-[3rem] p-10 shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-gray-50">
      <h3 class="text-2xl font-display font-bold text-primary mb-6">About Me</h3>
      <p class="text-gray-500 leading-relaxed max-w-3xl text-lg">${user.bio || 'This traveler hasn\'t added a bio yet.'}</p>
    </div>`;

  const completedTrips = trips.filter(t => t.status === 'completed');
  const upcomingTrips = trips.filter(t => t.status === 'upcoming');
  const totalSpent = trips.reduce((s, t) => s + (t.total_spent || 0), 0);

  const statCards = [
    { label: 'Total Trips', value: trips.length, icon: 'map', color: 'text-primary' },
    { label: 'Upcoming', value: upcomingTrips.length, icon: 'calendar-clock', color: 'text-coral' },
    { label: 'Completed', value: completedTrips.length, icon: 'check-circle', color: 'text-forest' },
    { label: 'Total Spent', value: `₹${(totalSpent/1000).toFixed(0)}k`, icon: 'wallet', color: 'text-coral' },
  ].map(s => `
    <div class="bg-white p-6 rounded-3xl border border-gray-50 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:-translate-y-1 transition-transform group">
      <div class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center mb-4 border border-gray-100"><i data-lucide="${s.icon}" class="w-5 h-5 ${s.color}"></i></div>
      <div class="text-3xl font-display font-bold text-primary mb-1">${s.value}</div>
      <div class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">${s.label}</div>
    </div>
  `).join('');

  const settingsHtml = `
    <div class="bg-white rounded-[3rem] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-gray-50">
      <h3 class="text-2xl font-display font-bold text-primary mb-8">Settings</h3>
      <div class="pt-6 border-t border-gray-100">
        <button onclick="handleSignOut()" class="w-full py-4 flex items-center justify-center gap-2 text-coral bg-coral/5 hover:bg-coral/10 rounded-xl font-bold transition-colors">
          <i data-lucide="log-out" class="w-5 h-5"></i> Sign Out
        </button>
      </div>
    </div>`;

  return `
    <div class="max-w-[1400px] mx-auto space-y-12 pb-12 fade-in">
      ${headerHtml}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div class="lg:col-span-2 space-y-12">
          ${editFormHtml}
        </div>
        <div class="space-y-12">
          <section><h3 class="text-3xl font-display font-bold text-primary mb-8">Travel Stats</h3><div class="grid grid-cols-2 gap-6">${statCards}</div></section>
          <section class="sticky top-10">${settingsHtml}</section>
        </div>
      </div>
    </div>`;
}
