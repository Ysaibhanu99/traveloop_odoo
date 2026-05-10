// --- Discovery Module (API-driven) ---
const destImages = {
  'jaipur': 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&q=80&w=1200',
  'munnar': 'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&q=80&w=1200',
  'mumbai': 'https://images.unsplash.com/photo-1570160897040-30430ef201c3?auto=format&fit=crop&q=80&w=1200',
  'rishikesh': 'https://images.unsplash.com/photo-1599233072223-999335ef64cc?auto=format&fit=crop&q=80&w=1200',
  'goa': 'https://images.unsplash.com/photo-1587922546307-776227941871?auto=format&fit=crop&q=80&w=1200',
  'varanasi': 'https://images.unsplash.com/photo-1561240178-83f21ca917bb?auto=format&fit=crop&q=80&w=1200',
  'manali': 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=1200',
};

async function renderDiscovery() {
  const res = await apiGetDestinations();
  const destinations = res.destinations || [];

  const html = destinations.map(dest => `
    <div class="hover-scale group relative h-[450px] rounded-[2.5rem] overflow-hidden cursor-pointer shadow-2xl hover:shadow-primary/10 transition-all border border-gray-100">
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
          <span class="text-xs font-bold text-coral uppercase tracking-[0.3em] mb-2 block">Map your heart out</span>
          <h1 class="text-5xl font-display font-bold text-primary">Discover India</h1>
          <p class="text-gray-500 mt-2 font-medium">Explore by region, popularity, or culture.</p>
        </div>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        ${html}
      </div>
    </div>
  `;
}
