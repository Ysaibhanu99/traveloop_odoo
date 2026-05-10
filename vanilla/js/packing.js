// --- Packing Module (API-driven) ---

const PACKING_CATEGORIES = [
  { name: 'Essentials', color: 'text-amber-400 bg-amber-400/10' },
  { name: 'Clothes', color: 'text-sky-400 bg-sky-400/10' },
  { name: 'Electronics', color: 'text-indigo-400 bg-indigo-400/10' },
  { name: 'Documents', color: 'text-emerald-400 bg-emerald-400/10' },
  { name: 'Toiletries', color: 'text-pink-400 bg-pink-400/10' },
  { name: 'Medicines', color: 'text-rose-400 bg-rose-400/10' },
  { name: 'Accessories', color: 'text-purple-400 bg-purple-400/10' },
  { name: 'Footwear', color: 'text-orange-400 bg-orange-400/10' },
  { name: 'Fitness', color: 'text-teal-400 bg-teal-400/10' },
  { name: 'Custom', color: 'text-slate-400 bg-slate-400/10' }
];

let selectedPackingTripId = null;
let packingSearchQuery = '';
let cachedTrips = [];
let cachedPackingItems = [];

function selectPackingTrip(tripId) {
  selectedPackingTripId = tripId;
  renderPage();
}

async function togglePackingItem(itemId) {
  if (!selectedPackingTripId) return;
  const item = cachedPackingItems.find(i => i.id == itemId);
  if (item) {
    await apiUpdatePackingItem(selectedPackingTripId, itemId, { is_packed: !item.is_packed });
    renderPage();
  }
}

async function deletePackingItem(itemId) {
  if (!selectedPackingTripId) return;
  await apiDeletePackingItem(selectedPackingTripId, itemId);
  showToast('Item deleted');
  renderPage();
}

async function addPackingItem(event) {
  event.preventDefault();
  if (!selectedPackingTripId) return;
  const input = document.getElementById('new-packing-item');
  const catSelect = document.getElementById('new-packing-category');
  const name = input.value.trim();
  if (!name) return;
  await apiAddPackingItem(selectedPackingTripId, { name, category: catSelect.value });
  input.value = '';
  showToast('Item added to checklist');
  renderPage();
}

function filterPacking(query) {
  packingSearchQuery = query.toLowerCase();
  renderPage();
}

async function renderPacking() {
  const tripsRes = await apiGetTrips();
  cachedTrips = tripsRes.trips || [];

  if (!selectedPackingTripId && cachedTrips.length > 0) {
    selectedPackingTripId = cachedTrips[0].id;
  }

  const trip = cachedTrips.find(t => t.id == selectedPackingTripId);

  const tripSelectorHtml = `
    <div class="relative w-full md:w-auto">
      <select onchange="selectPackingTrip(this.value)" class="w-full md:w-72 bg-slate-800/80 backdrop-blur-xl border border-slate-700/50 text-white rounded-2xl px-5 py-4 appearance-none outline-none focus:border-emerald-500 transition-all font-bold cursor-pointer">
        ${cachedTrips.length === 0 ? '<option value="">No trips available</option>' : ''}
        ${cachedTrips.map(t => `<option value="${t.id}" ${selectedPackingTripId == t.id ? 'selected' : ''}>${t.name}</option>`).join('')}
      </select>
      <div class="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400"><i data-lucide="chevron-down" class="w-5 h-5"></i></div>
    </div>`;

  if (!trip) {
    return `
      <div class="bg-slate-950 min-h-[calc(100vh-4rem)] rounded-[3rem] p-8 md:p-12 text-slate-200 flex flex-col items-center justify-center border border-slate-800">
        <div class="w-24 h-24 bg-slate-900 rounded-full flex items-center justify-center mb-6 border border-slate-800"><i data-lucide="backpack" class="w-12 h-12 text-slate-600"></i></div>
        <h2 class="text-3xl font-display font-bold text-white mb-4">Smart Packing Checklist</h2>
        <p class="text-slate-400 mb-8 max-w-sm mx-auto text-center">Plan a trip first to create a packing list.</p>
        <button onclick="navigate('WIZARD')" class="px-8 py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 shadow-lg shadow-emerald-500/20">Plan a Trip</button>
      </div>`;
  }

  // Fetch packing items for selected trip
  const packRes = await apiGetPacking(selectedPackingTripId);
  cachedPackingItems = packRes.items || [];

  const totalItems = cachedPackingItems.length;
  const packedItems = cachedPackingItems.filter(i => i.is_packed).length;
  const progressPercent = totalItems === 0 ? 0 : Math.round((packedItems / totalItems) * 100);

  let itemsToRender = cachedPackingItems.filter(i => i.name.toLowerCase().includes(packingSearchQuery));

  const unpackedMandatory = cachedPackingItems.filter(i => i.is_mandatory && !i.is_packed).length;
  const warningHtml = unpackedMandatory > 0 ?
    `<div class="flex items-center gap-3 bg-amber-500/10 border border-amber-500/20 px-4 py-3 rounded-xl text-amber-400 text-sm font-bold animate-pulse"><i data-lucide="alert-triangle" class="w-4 h-4"></i> ${unpackedMandatory} mandatory items remaining</div>` :
    `<div class="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 rounded-xl text-emerald-400 text-sm font-bold"><i data-lucide="check-circle-2" class="w-4 h-4"></i> All mandatory items packed!</div>`;

  const getCatColor = (catName) => {
    const c = PACKING_CATEGORIES.find(x => x.name === catName);
    return c ? c.color : 'text-slate-400 bg-slate-400/10';
  };

  const categorizedItems = {};
  itemsToRender.forEach(item => {
    if (!categorizedItems[item.category]) categorizedItems[item.category] = [];
    categorizedItems[item.category].push(item);
  });

  const categoriesHtml = Object.keys(categorizedItems).sort((a, b) => a === 'Essentials' ? -1 : 1).map(cat => {
    const items = categorizedItems[cat];
    const itemsHtml = items.map(item => `
      <div class="group flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-800/40 hover:bg-slate-800 border border-slate-700/50 rounded-2xl transition-all mb-3 cursor-pointer shadow-sm" onclick="togglePackingItem('${item.id}')">
        <div class="flex items-center gap-4 flex-1 mb-4 sm:mb-0">
          <div class="w-6 h-6 shrink-0 rounded-md border-2 flex items-center justify-center transition-all ${item.is_packed ? 'bg-emerald-500 border-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'border-slate-600 text-transparent'}">
            <i data-lucide="check" class="w-4 h-4"></i>
          </div>
          <div class="flex-1 flex flex-wrap items-center gap-2">
            <span class="${item.is_packed ? 'line-through text-slate-500' : 'text-slate-200'} font-bold text-[15px]">${item.name}</span>
            ${item.is_mandatory ? '<span class="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest bg-rose-500/10 text-rose-400 border border-rose-500/20">Mandatory</span>' : ''}
          </div>
        </div>
        <div class="flex items-center justify-end gap-4" onclick="event.stopPropagation()">
          <span class="text-xs font-bold text-slate-400">x${item.quantity || 1}</span>
          <button onclick="deletePackingItem('${item.id}')" class="w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
        </div>
      </div>
    `).join('');

    return `
      <div class="mb-10 fade-in">
        <h3 class="text-lg font-display font-bold text-white mb-4 flex items-center gap-3">
          <span class="px-3 py-1.5 rounded-lg ${getCatColor(cat)} text-xs uppercase tracking-widest border border-white/5 font-black">${cat}</span>
          <span class="text-slate-500 text-sm ml-auto font-medium">${items.filter(i => i.is_packed).length} / ${items.length} Packed</span>
        </h3>
        <div>${itemsHtml}</div>
      </div>`;
  }).join('');

  return `
    <div class="bg-slate-950 min-h-[calc(100vh-4rem)] rounded-[3rem] text-slate-200 border border-slate-800 overflow-hidden fade-in shadow-2xl">
      <div class="bg-slate-900/90 backdrop-blur-2xl border-b border-slate-800 sticky top-0 z-40 p-6 md:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 class="text-3xl font-display font-bold text-white mb-2 flex items-center gap-3">
            <div class="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20"><i data-lucide="backpack" class="w-6 h-6 text-emerald-400"></i></div>
            Smart Packing
          </h1>
        </div>
        ${tripSelectorHtml}
      </div>
      <div class="p-6 md:p-12 max-w-5xl mx-auto">
        <div class="bg-slate-900 border border-slate-800 rounded-[2rem] p-6 mb-12 shadow-2xl">
          <div class="flex flex-col md:flex-row md:justify-between md:items-end mb-4 gap-4">
            <div>
              <div class="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Packing Progress</div>
              <div class="text-3xl font-display font-bold text-white">${packedItems} <span class="text-slate-500 text-xl font-sans font-medium">/ ${totalItems} Packed</span></div>
            </div>
            ${warningHtml}
          </div>
          <div class="h-3 bg-slate-800 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-700" style="width:${progressPercent}%"></div>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4 mb-12">
          <form onsubmit="addPackingItem(event)" class="md:col-span-8 flex flex-col sm:flex-row gap-4 bg-slate-900 p-2 rounded-2xl border border-slate-800">
            <input type="text" id="new-packing-item" placeholder="Type an item..." class="flex-1 bg-transparent px-4 py-3 text-white placeholder-slate-500 outline-none font-medium text-lg" autocomplete="off" />
            <select id="new-packing-category" class="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none text-sm font-bold cursor-pointer">
              ${PACKING_CATEGORIES.map(c => `<option value="${c.name}">${c.name}</option>`).join('')}
            </select>
            <button type="submit" class="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/20">Add</button>
          </form>
          <div class="md:col-span-4 relative flex items-center">
            <div class="absolute left-5 text-slate-500"><i data-lucide="search" class="w-5 h-5"></i></div>
            <input type="text" placeholder="Search items..." onkeyup="filterPacking(this.value)" value="${packingSearchQuery}" class="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-slate-500 outline-none focus:border-emerald-500 font-medium" />
          </div>
        </div>
        <div class="space-y-6">
          ${Object.keys(categorizedItems).length > 0 ? categoriesHtml : '<div class="text-center py-24 bg-slate-900/50 rounded-[3rem] border border-slate-800 border-dashed"><i data-lucide="box" class="w-16 h-16 mx-auto mb-6 text-slate-700"></i><h4 class="text-xl font-display font-bold text-white mb-2">No Items Found</h4><p class="text-slate-500">Add items or adjust search.</p></div>'}
        </div>
      </div>
    </div>`;
}
