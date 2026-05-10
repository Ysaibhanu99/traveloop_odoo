// --- My Trips Module (API-driven) ---

let currentTripNoteId = null;
function openTripNotes(tripId) { currentTripNoteId = tripId; renderPage(); }
function closeTripNotes() { currentTripNoteId = null; renderPage(); }

const tripDestImages = {
  'jaipur': 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&q=80&w=1200',
  'munnar': 'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&q=80&w=1200',
  'goa': 'https://images.unsplash.com/photo-1587922546307-776227941871?auto=format&fit=crop&q=80&w=1200',
  'varanasi': 'https://images.unsplash.com/photo-1561240178-83f21ca917bb?auto=format&fit=crop&q=80&w=1200',
  'manali': 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=1200',
  'rishikesh': 'https://images.unsplash.com/photo-1599233072223-999335ef64cc?auto=format&fit=crop&q=80&w=1200',
  'mumbai': 'https://images.unsplash.com/photo-1570160897040-30430ef201c3?auto=format&fit=crop&q=80&w=1200',
  'ladakh': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=1200',
  'coorg': 'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&q=80&w=1200',
  'chennai': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=1200',
};

function getTripImg(trip) {
  const stop = trip.stops && trip.stops[0] ? trip.stops[0] : null;
  const id = stop ? (stop.destination_id || stop.destinationId || '') : '';
  return tripDestImages[id] || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1200';
}

async function renderMyTrips() {
  const res = await apiGetTrips();
  const allTrips = res.trips || [];

  const ongoingTrips = allTrips.filter(t => t.status === 'ongoing');
  const plannedTrips = allTrips.filter(t => t.status === 'upcoming');
  const completedTrips = allTrips.filter(t => t.status === 'completed');
  const now = new Date();

  // Ongoing HTML
  const ongoingHtml = ongoingTrips.length > 0 ? ongoingTrips.map(trip => {
    const s = new Date(trip.start_date), e = new Date(trip.end_date);
    const totalDays = Math.max(1, Math.ceil((e - s) / 86400000));
    const daysPassed = Math.max(1, Math.ceil((now - s) / 86400000));
    const progress = Math.min(100, Math.max(0, (daysPassed / totalDays) * 100));
    return `
      <div class="bg-white rounded-[3rem] p-8 lg:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-gray-50 flex flex-col lg:flex-row gap-10 hover:shadow-[0_20px_80px_rgba(0,0,0,0.08)] transition-all group relative overflow-hidden">
        <div class="w-full lg:w-96 h-64 rounded-[2rem] overflow-hidden shrink-0 relative">
          <img src="${getTripImg(trip)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div class="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-forest animate-pulse"></span>
            <span class="text-[10px] font-bold text-primary uppercase tracking-widest">Active Now</span>
          </div>
          <div class="absolute bottom-6 left-6 right-6">
            <div class="flex items-center justify-between text-white/80 text-xs font-bold mb-2"><span>Day ${daysPassed} of ${totalDays}</span><span>${Math.round(progress)}%</span></div>
            <div class="h-2 bg-white/30 rounded-full overflow-hidden"><div class="h-full bg-white rounded-full" style="width:${progress}%"></div></div>
          </div>
        </div>
        <div class="flex-1 flex flex-col justify-center">
          <h3 class="text-4xl font-display font-bold text-primary mb-2">${trip.name}</h3>
          <p class="text-gray-500 font-medium mb-6"><i data-lucide="calendar" class="w-4 h-4 inline mr-1 align-sub"></i> ${formatDate(trip.start_date)} - ${formatDate(trip.end_date)}</p>
          <div class="grid grid-cols-3 gap-4 mb-8">
            <div class="bg-gray-50 p-4 rounded-2xl border border-gray-100"><div class="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Budget</div><div class="text-lg font-bold text-primary">₹${(trip.budget/1000).toFixed(0)}k</div></div>
            <div class="bg-gray-50 p-4 rounded-2xl border border-gray-100"><div class="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Spent</div><div class="text-lg font-bold text-coral">₹${(trip.total_spent/1000).toFixed(1)}k</div></div>
            <div class="bg-gray-50 p-4 rounded-2xl border border-gray-100"><div class="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Stops</div><div class="text-lg font-bold text-primary">${(trip.stops||[]).length}</div></div>
          </div>
        </div>
      </div>`;
  }).join('') : '<div class="bg-white rounded-[3rem] p-12 text-center border-2 border-dashed border-gray-100"><h4 class="text-2xl font-display font-bold text-primary mb-2">No Active Trips</h4><p class="text-gray-500">You\'re not traveling right now.</p></div>';

  // Planned HTML
  const plannedHtml = plannedTrips.length > 0 ? plannedTrips.map(trip => `
    <div class="w-80 shrink-0 bg-white rounded-[2rem] overflow-hidden border border-gray-50 shadow-[0_10px_30px_rgba(0,0,0,0.03)] group flex flex-col hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
      <div class="h-48 relative overflow-hidden">
        <img src="${getTripImg(trip)}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div class="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full border border-white/30 uppercase tracking-widest">Planned</div>
        <div class="absolute bottom-5 left-5 right-5">
          <h4 class="text-white text-xl font-display font-bold truncate mb-1">${trip.name}</h4>
          <p class="text-white/80 text-xs font-medium"><i data-lucide="calendar" class="w-3 h-3 inline mr-1"></i> ${formatDate(trip.start_date)}</p>
        </div>
      </div>
      <div class="p-6 flex-1 flex flex-col">
        <div class="space-y-3 mb-6 flex-1">
          <div class="flex justify-between items-center text-sm font-medium"><span class="text-gray-400">Budget</span><span class="text-primary">₹${trip.budget.toLocaleString()}</span></div>
          <div class="flex justify-between items-center text-sm font-medium"><span class="text-gray-400">Mode</span><span class="text-primary">${trip.mode_of_travel}</span></div>
        </div>
      </div>
    </div>
  `).join('') : '<div class="w-full py-16 px-8 text-center border-2 border-dashed border-gray-200 rounded-[2.5rem] bg-gray-50/50"><h4 class="text-xl font-display font-bold text-primary mb-2">No Upcoming Trips</h4><p class="text-gray-500 text-sm">Plan your next adventure!</p><button onclick="navigate(\'WIZARD\')" class="mt-4 px-6 py-3 bg-primary text-white rounded-full text-sm font-bold">Plan a Trip</button></div>';

  // Completed HTML
  const completedHtml = completedTrips.length > 0 ? completedTrips.map(trip => `
    <div class="bg-white rounded-[2.5rem] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.02)] border border-gray-50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col md:flex-row gap-8 group">
      <div class="w-full md:w-64 h-56 rounded-[1.5rem] overflow-hidden shrink-0 relative">
        <img src="${getTripImg(trip)}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        <div class="absolute top-4 right-4 bg-white/90 backdrop-blur text-primary text-[10px] font-bold px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1"><i data-lucide="check-circle" class="w-3 h-3 text-forest"></i> Completed</div>
      </div>
      <div class="flex-1 flex flex-col justify-center py-2">
        <h4 class="text-2xl font-display font-bold text-primary group-hover:text-coral transition-colors">${trip.name}</h4>
        <p class="text-gray-500 text-sm mb-4 font-medium"><i data-lucide="calendar" class="w-3 h-3 inline mr-1"></i> ${formatDate(trip.start_date)} &nbsp;•&nbsp; <i data-lucide="wallet" class="w-3 h-3 inline mr-1"></i> ₹${trip.total_spent.toLocaleString()} spent</p>
        <div class="flex gap-3">
          <div class="px-3 py-1 bg-gray-50 text-gray-600 rounded-lg text-xs font-bold border border-gray-100">${(trip.stops||[]).length} stops</div>
          <div class="px-3 py-1 bg-gray-50 text-gray-600 rounded-lg text-xs font-bold border border-gray-100">${trip.duration} days</div>
        </div>
      </div>
    </div>
  `).join('') : '<div class="text-center py-12 text-gray-400 text-sm">No completed trips yet.</div>';

  // Stats
  const totalSpent = allTrips.reduce((s, t) => s + (t.total_spent || 0), 0);
  const statsHtml = `
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
      <div class="bg-gradient-to-br from-primary to-primary/90 p-6 rounded-[2rem] text-white shadow-xl shadow-primary/20"><i data-lucide="map" class="w-8 h-8 text-white/50 mb-4"></i><div class="text-3xl font-display font-bold mb-1">${allTrips.length}</div><div class="text-[10px] font-bold text-white/70 uppercase tracking-widest">Total Trips</div></div>
      <div class="bg-gradient-to-br from-coral to-orange-400 p-6 rounded-[2rem] text-white shadow-xl shadow-coral/20"><i data-lucide="wallet" class="w-8 h-8 text-white/50 mb-4"></i><div class="text-3xl font-display font-bold mb-1">₹${(totalSpent/1000).toFixed(0)}k</div><div class="text-[10px] font-bold text-white/70 uppercase tracking-widest">Total Spent</div></div>
      <div class="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm"><i data-lucide="check-circle" class="w-8 h-8 text-forest/50 mb-4"></i><div class="text-3xl font-display font-bold text-primary mb-1">${completedTrips.length}</div><div class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Completed</div></div>
      <div class="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm"><i data-lucide="calendar-clock" class="w-8 h-8 text-blue-400/50 mb-4"></i><div class="text-3xl font-display font-bold text-primary mb-1">${plannedTrips.length}</div><div class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Upcoming</div></div>
    </div>`;

  return `
    <div class="max-w-[1400px] mx-auto pb-20 fade-in">
      <div class="mb-12"><h1 class="text-5xl font-display font-bold text-primary mb-3">My Trips</h1><p class="text-gray-500 text-lg">Manage your adventures, track expenses, and relive memories.</p></div>
      ${statsHtml}
      <div class="space-y-16">
        <section><div class="flex items-center gap-3 mb-8"><div class="w-10 h-10 bg-forest/10 rounded-xl flex items-center justify-center"><i data-lucide="play" class="w-5 h-5 text-forest"></i></div><h2 class="text-3xl font-display font-bold text-primary">Ongoing Adventure</h2></div>${ongoingHtml}</section>
        <section><div class="flex items-center gap-3 mb-8"><div class="w-10 h-10 bg-coral/10 rounded-xl flex items-center justify-center"><i data-lucide="calendar-days" class="w-5 h-5 text-coral"></i></div><h2 class="text-3xl font-display font-bold text-primary">Upcoming Journeys</h2></div><div class="flex gap-8 overflow-x-auto pb-8 scrollbar-hide">${plannedHtml}</div></section>
        <section><div class="flex items-center gap-3 mb-8"><div class="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center"><i data-lucide="archive" class="w-5 h-5 text-primary"></i></div><h2 class="text-3xl font-display font-bold text-primary">Travel Archive</h2></div><div class="space-y-8">${completedHtml}</div></section>
      </div>
    </div>`;
}
