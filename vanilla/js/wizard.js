function renderWizard() {
  let stepContent = '';

  if (wizardStep === 1) {
    stepContent = `
      <div class="space-y-8 fade-in">
         <h3 class="text-2xl font-display font-bold text-primary">Where shall we begin?</h3>
         <div class="space-y-6">
           <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div class="space-y-2">
               <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Trip Name</label>
               <input id="wizard-name" type="text" value="${wizardData.name}" oninput="validateStep1()" placeholder="e.g. Royal Expedition" class="w-full p-4 bg-nomad-bg/50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium" />
             </div>
             <div class="space-y-2">
               <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Starting Point</label>
               <div class="relative">
                 <input id="wizard-start-point" type="text" value="${wizardData.startingPoint}" placeholder="City or location" class="w-full p-4 pr-12 bg-nomad-bg/50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium" oninput="validateStep1()" />
                 <button onclick="useLiveLocation(event)" class="absolute right-3 top-1/2 -translate-y-1/2 text-coral hover:text-primary transition-colors" title="Use Live Location">
                   <i data-lucide="map-pin" class="w-5 h-5"></i>
                 </button>
               </div>
             </div>
           </div>

           <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Start Date</label>
                <input id="wizard-start-date" type="date" value="${wizardData.startDate}" onchange="calculateDuration(); validateStep1()" class="w-full p-4 bg-nomad-bg/50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium" />
              </div>
              <div class="space-y-2">
                <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">End Date</label>
                <div class="relative">
                  <input id="wizard-end-date" type="date" value="${wizardData.endDate}" onchange="calculateDuration(); validateStep1()" class="w-full p-4 bg-nomad-bg/50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium" />
                  <div class="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-primary bg-primary/10 px-2 py-1 rounded" id="duration-display">
                    ${wizardData.duration ? wizardData.duration + ' Days' : '-'}
                  </div>
                </div>
              </div>
           </div>

           <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Total Budget (₹)</label>
                <input id="wizard-budget" type="number" value="${wizardData.budget}" class="w-full p-4 bg-nomad-bg/50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium px-8" oninput="validateStep1()" />
              </div>
              <div class="space-y-2">
                <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Travelers</label>
                <input id="wizard-travelers" type="number" min="1" value="${wizardData.travelers}" class="w-full p-4 bg-nomad-bg/50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium px-8" oninput="validateStep1()" />
              </div>
           </div>
         </div>
         <button id="btn-next-1" onclick="submitWizardStep1()" ${!(wizardData.name && wizardData.startingPoint && wizardData.startDate && wizardData.endDate && wizardData.duration > 0 && wizardData.budget > 0 && wizardData.travelers > 0) ? 'disabled' : ''} class="hover-scale w-full py-5 bg-primary text-white rounded-[1.5rem] font-bold mt-8 shadow-xl shadow-primary/20 disabled:opacity-30 disabled:grayscale transition-all text-lg cursor-pointer">
           Next: Travel Preferences
         </button>
      </div>
    `;
  } else if (wizardStep === 2) {
    const destHtml = DESTINATIONS.map(dest => {
      const isSelected = wizardData.destinations.includes(dest.id);
      return `
        <button onclick="toggleWizardDestination('${dest.id}')" class="p-4 rounded-3xl border text-left transition-all relative overflow-hidden group aspect-[4/5] shadow-sm hover-scale ${isSelected ? 'ring-2 ring-coral border-coral' : 'border-gray-100'}">
           <img src="${dest.image}" class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
           <div class="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
           <div class="relative h-full flex flex-col justify-end text-white z-10">
              <p class="font-bold text-lg leading-tight">${dest.name}</p>
              <p class="text-[10px] opacity-70 uppercase tracking-widest">${dest.country}</p>
           </div>
           ${isSelected ? `
             <div class="absolute top-3 right-3 w-8 h-8 bg-coral text-white rounded-full flex items-center justify-center shadow-lg z-20">
               <i data-lucide="check" class="w-5 h-5"></i>
             </div>
           ` : ''}
        </button>
      `;
    }).join('');

    const modes = [
      { id: 'Flight', icon: 'plane', cost: 5000 },
      { id: 'Train', icon: 'train', cost: 1500 },
      { id: 'Bus', icon: 'bus', cost: 1000 },
      { id: 'Car', icon: 'car', cost: 3000 }
    ];

    const modeHtml = modes.map(m => `
      <button onclick="setTravelMode('${m.id}')" class="p-4 rounded-2xl border transition-all ${wizardData.modeOfTravel === m.id ? 'border-coral bg-coral/5 text-coral shadow-sm' : 'border-gray-100 text-gray-500 hover:bg-gray-50'}">
        <i data-lucide="${m.icon}" class="mx-auto mb-2 w-6 h-6"></i>
        <div class="font-bold text-sm">${m.id}</div>
        <div class="text-[10px] uppercase opacity-70 mt-1">~₹${m.cost}</div>
      </button>
    `).join('');

    stepContent = `
      <div class="space-y-8 fade-in">
        <div>
          <h3 class="text-2xl font-display font-bold text-primary mb-2">Travel Preferences</h3>
          <p class="text-gray-500 text-sm">Select your preferred transport and destinations.</p>
        </div>

        <div class="space-y-4">
           <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Preferred Mode of Travel</label>
           <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
             ${modeHtml}
           </div>
        </div>

        <div class="pt-6 border-t border-gray-100">
           <div class="flex items-center justify-between mb-4">
              <h3 class="text-xl font-display font-bold text-primary">Select Destinations</h3>
              <span class="text-xs font-bold text-coral bg-coral/10 px-3 py-1 rounded-full">${wizardData.destinations.length} Selected</span>
           </div>
           <div class="grid grid-cols-2 md:grid-cols-3 gap-6 h-[250px] overflow-y-auto pr-4 scrollbar-hide py-2">
              ${destHtml}
           </div>
        </div>

        <div class="flex gap-6 mt-8">
           <button onclick="wizardStep = 1; renderPage()" class="flex-1 py-5 bg-nomad-bg text-gray-500 rounded-[1.5rem] font-bold text-lg hover:bg-gray-100 transition-colors cursor-pointer">Back</button>
           <button onclick="submitWizardStep2()" ${wizardData.destinations.length === 0 ? 'disabled' : ''} class="hover-scale flex-[2] py-5 bg-primary text-white rounded-[1.5rem] font-bold shadow-xl shadow-primary/20 disabled:opacity-30 transition-all text-lg cursor-pointer">
             Review Details
           </button>
        </div>
      </div>
    `;
  } else if (wizardStep === 3) {
    const estExpense = calculateEstExpense();
    const isOverBudget = estExpense > wizardData.budget;

    stepContent = `
      <div class="space-y-10 text-center fade-in">
         <div class="w-24 h-24 ${isOverBudget ? 'bg-coral/10 text-coral' : 'bg-forest/10 text-forest'} rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-inner">
            <i data-lucide="${isOverBudget ? 'alert-triangle' : 'globe'}" class="w-12 h-12"></i>
         </div>
         <div>
           <h3 class="text-4xl font-display font-bold text-primary mb-3">${isOverBudget ? 'Budget Alert' : 'Adventure Ready!'}</h3>
           <p class="text-gray-500 max-w-sm mx-auto leading-relaxed">
             ${isOverBudget
        ? `Your estimated expense (₹${estExpense.toLocaleString()}) exceeds your budget. Consider adjusting travel mode or destinations.`
        : `We've laid the groundwork for ${wizardData.name}. Ready to explore your personalized route?`}
           </p>
         </div>
         
         <div class="bg-nomad-bg p-8 rounded-[2rem] text-left space-y-4 border border-gray-100/50 max-w-md mx-auto">
            <div class="flex justify-between items-center"><span class="text-xs font-bold text-gray-400 uppercase tracking-widest">Route</span> <span class="font-display font-bold text-primary text-right">${wizardData.startingPoint} → ${wizardData.destinations.length} Cities</span></div>
            <div class="flex justify-between items-center"><span class="text-xs font-bold text-gray-400 uppercase tracking-widest">Dates</span> <span class="font-display font-bold text-primary text-right">${formatDate(wizardData.startDate)} - ${formatDate(wizardData.endDate)}</span></div>
            <div class="flex justify-between items-center"><span class="text-xs font-bold text-gray-400 uppercase tracking-widest">Mode</span> <span class="font-display font-bold text-primary">${wizardData.modeOfTravel}</span></div>
            <div class="flex justify-between items-center"><span class="text-xs font-bold text-gray-400 uppercase tracking-widest">Travelers</span> <span class="font-display font-bold text-primary">${wizardData.travelers}</span></div>
            <div class="flex justify-between items-center pt-4 border-t border-gray-200">
               <span class="text-xs font-bold text-gray-400 uppercase tracking-widest">Budget</span> 
               <span class="font-display font-bold text-primary">₹${wizardData.budget.toLocaleString()}</span>
            </div>
            <div class="flex justify-between items-center">
               <span class="text-xs font-bold text-gray-400 uppercase tracking-widest">Est. Expense</span> 
               <span class="font-display font-bold ${isOverBudget ? 'text-coral' : 'text-forest'}">₹${estExpense.toLocaleString()}</span>
            </div>
         </div>

         <div class="flex gap-4 mt-10">
           <button onclick="wizardStep = 2; renderPage()" class="py-5 px-8 bg-nomad-bg text-gray-500 rounded-[1.5rem] font-bold text-lg hover:bg-gray-100 transition-colors cursor-pointer">Back</button>
           <button onclick="completeWizard()" class="hover-scale flex-1 py-5 bg-coral text-white rounded-[1.5rem] font-bold shadow-2xl shadow-coral/30 text-xl cursor-pointer">
             Launch My Trip
           </button>
         </div>
      </div>
    `;
  }

  const indicatorsHtml = [1, 2, 3].map(i => {
    let width = wizardStep === i ? 'w-12 bg-coral' : (wizardStep > i ? 'w-6 bg-forest' : 'w-6 bg-gray-200');
    return `<div class="h-1.5 rounded-full transition-all duration-700 ease-in-out ${width}"></div>`;
  }).join('');

  return `
    <div class="max-w-3xl mx-auto py-12">
      <div class="mb-16 text-center fade-in">
         <div class="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
           <i data-lucide="globe" class="w-8 h-8"></i>
         </div>
         <h1 class="text-5xl font-display font-bold text-primary">Plan Your Voyage</h1>
         <p class="text-gray-500 mt-3 font-medium">Let's craft your perfect Indian itinerary together.</p>
         <div class="flex items-center justify-center gap-3 mt-10">
            ${indicatorsHtml}
         </div>
      </div>

      <div class="bg-white rounded-[3rem] p-12 shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-gray-50 relative overflow-hidden fade-in">
        ${stepContent}
      </div>
    </div>
  `;
}

// Step 1 Helpers
function calculateDuration() {
  const start = document.getElementById('wizard-start-date').value;
  const end = document.getElementById('wizard-end-date').value;
  const display = document.getElementById('duration-display');

  if (start && end) {
    const s = new Date(start);
    const e = new Date(end);
    const diffTime = e - s;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    if (diffDays > 0) {
      wizardData.duration = diffDays;
      if (display) display.innerText = diffDays + ' Days';
      return diffDays;
    }
  }
  wizardData.duration = 0;
  if (display) display.innerText = '-';
  return 0;
}

function validateStep1() {
  wizardData.name = document.getElementById('wizard-name').value;
  wizardData.startingPoint = document.getElementById('wizard-start-point').value;
  wizardData.startDate = document.getElementById('wizard-start-date').value;
  wizardData.endDate = document.getElementById('wizard-end-date').value;
  wizardData.budget = Number(document.getElementById('wizard-budget').value) || 0;
  wizardData.travelers = Number(document.getElementById('wizard-travelers').value) || 1;

  const isValid = wizardData.name && wizardData.startingPoint && wizardData.startDate && wizardData.endDate && wizardData.duration > 0 && wizardData.budget > 0 && wizardData.travelers > 0;

  const btn = document.getElementById('btn-next-1');
  if (btn) btn.disabled = !isValid;
}

function useLiveLocation(event) {
  const btn = event.currentTarget;
  btn.innerHTML = `<i data-lucide="loader" class="w-5 h-5 animate-spin"></i>`;
  lucide.createIcons();

  setTimeout(() => {
    document.getElementById('wizard-start-point').value = 'Current Location (Mumbai)';
    validateStep1();
    btn.innerHTML = `<i data-lucide="map-pin" class="w-5 h-5"></i>`;
    lucide.createIcons();
  }, 1000);
}

function submitWizardStep1() {
  validateStep1(); // Ensure latest values are captured
  if (!wizardData.name || wizardData.duration <= 0) return;

  wizardStep = 2;
  renderPage();
}

function setTravelMode(mode) {
  wizardData.modeOfTravel = mode;
  renderPage();
}

function toggleWizardDestination(id) {
  if (wizardData.destinations.includes(id)) {
    wizardData.destinations = wizardData.destinations.filter(d => d !== id);
  } else {
    wizardData.destinations.push(id);
  }
  renderPage();
}

function submitWizardStep2() {
  wizardStep = 3;
  renderPage();
}

function calculateEstExpense() {
  const modes = {
    'Flight': 5000,
    'Train': 1500,
    'Bus': 1000,
    'Car': 3000
  };

  const travelModeCost = modes[wizardData.modeOfTravel] || 0;
  const baseDailyCost = 2500; // Hardcoded base daily cost without 'style' variations

  // Base daily expense + transport to each destination
  const destCount = Math.max(1, wizardData.destinations.length);
  const totalPerPerson = (baseDailyCost * wizardData.duration) + (travelModeCost * destCount);
  return totalPerPerson * (wizardData.travelers || 1);
}

function completeWizard() {
  const newTrip = {
    id: 't' + Date.now(),
    name: wizardData.name,
    startDate: wizardData.startDate,
    endDate: wizardData.endDate,
    budget: wizardData.budget,
    totalEstimatedCost: calculateEstExpense(),
    stops: wizardData.destinations.map((destId, i) => ({
      id: 's' + i,
      destinationId: destId,
      startDate: wizardData.startDate,
      endDate: wizardData.endDate,
      activities: [],
      notes: ''
    })),
    packingList: []
  };

  MOCK_TRIPS.push(newTrip);

  resetWizard();
  navigate('DASHBOARD');
}

