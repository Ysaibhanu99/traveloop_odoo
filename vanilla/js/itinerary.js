// --- Itinerary View Module ---
let currentItineraryTripId = null;

function openTripItinerary(tripId) {
  currentItineraryTripId = tripId;
  currentPage = 'ITINERARY_VIEW';
  renderPage();
}

function closeTripItinerary() {
  currentItineraryTripId = null;
  currentPage = 'ITINERARY';
  renderPage();
}

function getItineraryIcon(type) {
  switch (type) {
    case 'travel': return 'plane';
    case 'stay': return 'bed';
    case 'food': return 'utensils';
    default: return 'map-pin';
  }
}

function getItineraryColor(type) {
  switch (type) {
    case 'travel': return 'text-blue-500 bg-blue-50 border-blue-200';
    case 'stay': return 'text-purple-500 bg-purple-50 border-purple-200';
    case 'food': return 'text-coral bg-coral/10 border-coral/20';
    default: return 'text-emerald-500 bg-emerald-50 border-emerald-200';
  }
}

function renderTripItinerary() {
  const trip = MOCK_TRIPS.find(t => t.id === currentItineraryTripId);
  if (!trip) return `<div class="p-10 text-center">Trip not found. <button onclick="closeTripItinerary()">Back</button></div>`;

  const itinerary = trip.itinerary || [];

  const itineraryHtml = itinerary.length > 0 ? itinerary.map(day => `
    <div class="flex flex-col md:flex-row items-start gap-4 md:gap-8 mb-8">
      <!-- Day Badge -->
      <div class="w-24 pt-2 shrink-0">
        <div class="border-2 border-gray-800 text-gray-800 font-bold px-4 py-2 rounded-xl text-center bg-white shadow-[2px_2px_0px_rgba(31,41,55,1)]">
          Day ${day.day}
        </div>
      </div>
      
      <!-- Activities & Expenses -->
      <div class="flex-1 flex flex-col w-full">
        ${day.activities.map((act, idx) => `
          <div class="grid grid-cols-1 md:grid-cols-[1fr_180px] gap-4 md:gap-8 items-stretch">
            <!-- Activity -->
            <div class="border-2 border-gray-800 rounded-xl p-5 bg-white shadow-[4px_4px_0px_rgba(31,41,55,1)] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_rgba(31,41,55,1)] transition-all">
              <div class="flex items-center gap-2 mb-2">
                 <i data-lucide="${getItineraryIcon(act.type)}" class="w-4 h-4 text-gray-500"></i>
                 <span class="text-xs font-bold text-gray-500 uppercase tracking-widest">${act.time}</span>
              </div>
              <h4 class="font-bold text-gray-900 text-lg mb-1">${act.title}</h4>
              <p class="text-sm text-gray-600 font-medium">${act.desc}</p>
            </div>
            
            <!-- Expense Box -->
            <div class="flex items-center">
               <input type="text" placeholder="₹ 0" class="w-full h-full min-h-[80px] border-2 border-gray-800 rounded-xl px-4 outline-none focus:border-primary text-gray-900 font-bold bg-white text-lg shadow-[4px_4px_0px_rgba(31,41,55,1)]" />
            </div>
          </div>
          
          <!-- Arrow -->
          ${idx < day.activities.length - 1 ? `
            <div class="grid grid-cols-1 md:grid-cols-[1fr_180px] gap-4 md:gap-8 my-3">
              <div class="flex justify-center text-gray-800">
                <i data-lucide="arrow-down" class="w-6 h-6 stroke-[3px]"></i>
              </div>
              <div></div>
            </div>
          ` : ''}
        `).join('')}
      </div>
    </div>
  `).join('') : `
    <div class="text-center py-20 bg-white border-2 border-gray-800 rounded-[2rem] shadow-[8px_8px_0px_rgba(31,41,55,1)] mt-8">
      <i data-lucide="calendar-x" class="w-16 h-16 text-gray-300 mx-auto mb-4"></i>
      <h3 class="text-2xl font-display font-bold text-gray-900 mb-2">No Schedule Yet</h3>
    </div>
  `;

  return `
    <div class="max-w-5xl mx-auto pb-20 fade-in font-sans">
      <button onclick="closeTripItinerary()" class="mb-6 flex items-center gap-2 text-gray-500 hover:text-primary font-bold transition-colors w-max">
        <i data-lucide="arrow-left" class="w-5 h-5"></i> Back to Trips
      </button>

      <!-- Main Wireframe Container -->
      <div class="bg-white border-2 border-gray-800 rounded-3xl p-6 md:p-10 shadow-[8px_8px_0px_rgba(31,41,55,1)]">
        
        <!-- Top Toolbar -->
        <div class="flex flex-col md:flex-row gap-4 mb-8">
          <div class="flex-1 relative">
            <i data-lucide="search" class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"></i>
            <input type="text" placeholder="Search bar ......" class="w-full border-2 border-gray-800 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-primary font-medium shadow-[4px_4px_0px_rgba(31,41,55,1)]" />
          </div>
          <div class="flex gap-3 shrink-0">
            <button class="border-2 border-gray-800 rounded-xl px-6 py-3 font-bold text-gray-800 hover:bg-gray-50 shadow-[4px_4px_0px_rgba(31,41,55,1)] active:translate-y-1 active:shadow-none transition-all">Group by</button>
            <button class="border-2 border-gray-800 rounded-xl px-6 py-3 font-bold text-gray-800 hover:bg-gray-50 shadow-[4px_4px_0px_rgba(31,41,55,1)] active:translate-y-1 active:shadow-none transition-all">Filter</button>
            <button class="border-2 border-gray-800 rounded-xl px-6 py-3 font-bold text-gray-800 hover:bg-gray-50 shadow-[4px_4px_0px_rgba(31,41,55,1)] active:translate-y-1 active:shadow-none transition-all">Sort by...</button>
          </div>
        </div>

        <!-- Header -->
        <div class="text-center mb-12">
          <h1 class="text-4xl font-display font-bold text-gray-900">Itinerary for ${trip.name}</h1>
        </div>

        <!-- Columns Header -->
        <div class="hidden md:flex gap-4 md:gap-8 mb-6 pr-[10px]">
          <div class="w-24 shrink-0"></div>
          <div class="flex-1 grid grid-cols-1 md:grid-cols-[1fr_180px] gap-4 md:gap-8 px-5">
            <div class="text-xl font-display font-bold text-gray-900 text-center">Physical Activity</div>
            <div class="text-xl font-display font-bold text-gray-900 text-center">Expense</div>
          </div>
        </div>

        <!-- Itinerary List -->
        <div>
          ${itineraryHtml}
        </div>
      </div>
    </div>
  `;
}

