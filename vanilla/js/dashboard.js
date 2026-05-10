// --- Dashboard Module (API-driven) ---

async function renderDashboard() {
  const user = getCurrentUser();
  const tripsRes = await apiGetTrips();
  const destsRes = await apiGetDestinations();
  const trips = tripsRes.trips || [];
  const destinations = destsRes.destinations || [];

  // Destination images map (fallback for trips)
  const destImages = {
    'jaipur': 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&q=80&w=1200',
    'munnar': 'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&q=80&w=1200',
    'mumbai': 'https://images.unsplash.com/photo-1570160897040-30430ef201c3?auto=format&fit=crop&q=80&w=1200',
    'rishikesh': 'https://images.unsplash.com/photo-1599233072223-999335ef64cc?auto=format&fit=crop&q=80&w=1200',
    'goa': 'https://images.unsplash.com/photo-1587922546307-776227941871?auto=format&fit=crop&q=80&w=1200',
    'varanasi': 'https://images.unsplash.com/photo-1561240178-83f21ca917bb?auto=format&fit=crop&q=80&w=1200',
    'manali': 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=1200',
    'ladakh': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=1200',
    'coorg': 'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&q=80&w=1200',
  };

  const getImg = (trip) => {
    const stop = (trip.stops && trip.stops[0]) ? trip.stops[0] : null;
    if (stop && destImages[stop.destination_id]) return destImages[stop.destination_id];
    return 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1200';
  };

  const tripsHtml = trips.slice(0, 4).map(trip => {
    const stopNames = (trip.stops || []).map(s => s.destination_name).join(' & ');
    const statusLabel = trip.status === 'ongoing' ? 'In Progress' : trip.status === 'upcoming' ? 'Upcoming' : 'Completed';
    const statusColor = trip.status === 'ongoing' ? 'text-forest bg-forest/5 ring-forest/10' : trip.status === 'upcoming' ? 'text-coral bg-coral/5 ring-coral/10' : 'text-primary bg-primary/5 ring-primary/10';
    return `
      <div class="hover-scale bg-white rounded-[2.5rem] p-8 shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-50 flex flex-col md:flex-row gap-8 cursor-pointer group transition-all" onclick="navigate('ITINERARY')">
        <div class="w-full md:w-48 h-48 rounded-3xl overflow-hidden bg-gray-100 shrink-0 shadow-lg">
          <img src="${getImg(trip)}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        </div>
        <div class="flex-1 flex flex-col justify-center">
           <div class="flex items-center justify-between mb-4">
              <span class="px-4 py-1.5 ${statusColor} text-[10px] font-bold rounded-full uppercase tracking-widest ring-1">${statusLabel}</span>
              <span class="text-gray-400 text-xs font-medium">${formatDate(trip.start_date)}</span>
           </div>
           <h3 class="text-3xl font-display font-bold text-primary mb-3 leading-tight group-hover:text-coral transition-colors">${trip.name}</h3>
           <p class="text-gray-500 text-sm line-clamp-2 leading-relaxed">
             Discovering ${(trip.stops || []).length} gems: ${stopNames || 'places to explore'}
           </p>
        </div>
      </div>
    `;
  }).join('');

  const destHtml = destinations.map(dest => `
    <div class="hover-scale group relative h-[450px] rounded-[2.5rem] overflow-hidden cursor-pointer shadow-2xl hover:shadow-primary/10 transition-all border border-gray-100" onclick="navigate('DISCOVERY')">
      <img src="${destImages[dest.id] || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200'}" class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
      <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
      <div class="absolute top-6 left-6 flex gap-2">
         <span class="px-4 py-2 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold rounded-full border border-white/30 uppercase tracking-widest">${dest.region}</span>
      </div>
      <div class="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <div class="flex items-end justify-between mb-4">
           <div>
             <h3 class="text-3xl font-display font-bold text-white mb-1">${dest.name}</h3>
             <p class="text-white/70 text-sm font-medium">${dest.country}</p>
           </div>
           <div class="flex items-center gap-1 bg-coral px-3 py-1.5 rounded-full shadow-lg shadow-coral/20">
              <i data-lucide="globe" class="w-3 h-3 text-white"></i>
              <span class="text-[10px] font-bold text-white">${dest.popularity}</span>
           </div>
        </div>
        <p class="text-white/60 text-xs line-clamp-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">${dest.description}</p>
      </div>
    </div>
  `).join('');

  return `
    <div class="space-y-16 pb-12">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <span class="text-coral font-bold uppercase tracking-[0.2em] text-[10px] mb-2 block">Explorer Hub</span>
          <h1 class="text-5xl md:text-6xl font-display font-bold text-primary">Welcome ${user ? user.full_name.split(' ')[0] : 'Explorer'}!</h1>
          <p class="text-gray-500 mt-4 max-w-lg leading-relaxed">Experience India like never before. You have ${trips.length} trip${trips.length !== 1 ? 's' : ''} in your planner.</p>
        </div>
        <button onclick="navigate('WIZARD')" class="bg-primary text-white px-10 py-5 rounded-[2rem] font-bold shadow-2xl shadow-primary/20 hover:bg-primary/95 transition-all flex items-center gap-3 self-start group">
          <i data-lucide="plus" class="w-6 h-6 group-hover:rotate-90 transition-transform duration-300"></i>
          Plan New Journey
        </button>
      </div>

      <section>
        <div class="flex items-center justify-between mb-8">
          <h2 class="text-3xl font-display font-bold text-primary">Your Trips</h2>
        </div>
        ${trips.length > 0 ? `<div class="grid grid-cols-1 lg:grid-cols-2 gap-8">${tripsHtml}</div>` : `
          <div class="bg-white rounded-[2.5rem] p-12 text-center border-2 border-dashed border-gray-100 shadow-sm">
            <div class="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300"><i data-lucide="map" class="w-10 h-10"></i></div>
            <h4 class="text-2xl font-display font-bold text-primary mb-2">No Trips Yet</h4>
            <p class="text-gray-500 mb-8">Start planning your first adventure!</p>
            <button onclick="navigate('WIZARD')" class="px-8 py-4 bg-coral text-white rounded-full font-bold shadow-xl shadow-coral/30">Plan Now</button>
          </div>
        `}
      </section>

      <section>
        <div class="flex items-center justify-between mb-8">
          <h2 class="text-3xl font-display font-bold text-primary">Hidden Gems</h2>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
           ${destHtml}
        </div>
      </section>
    </div>
  `;
}
