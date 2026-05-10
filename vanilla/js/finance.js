// --- Finance Module ---
let currentFinanceTripId = null;
const EXPENSE_CATEGORIES = ['Transport', 'Hotel', 'Food', 'Fuel', 'Shopping', 'Activities', 'Tickets', 'Emergency', 'Miscellaneous'];

function openTripFinance(tripId) {
  currentFinanceTripId = tripId;
  currentPage = 'FINANCE';
  renderPage();
}

function closeTripFinance() {
  currentFinanceTripId = null;
  currentPage = 'ITINERARY';
  renderPage();
}

function addExpense(event) {
  event.preventDefault();
  const trip = MOCK_TRIPS.find(t => t.id === currentFinanceTripId);
  if (!trip) return;

  if (!trip.expenses) trip.expenses = [];

  const name = document.getElementById('expense-name').value;
  const category = document.getElementById('expense-category').value;
  const amount = parseFloat(document.getElementById('expense-amount').value);
  const method = document.getElementById('expense-method').value;

  trip.expenses.push({
    id: 'e' + Date.now(),
    name, category, amount, date: new Date().toISOString().split('T')[0], method
  });

  renderPage();
  showToast('Expense Added!');
}

function deleteExpense(expId) {
  const trip = MOCK_TRIPS.find(t => t.id === currentFinanceTripId);
  if (trip) {
    trip.expenses = trip.expenses.filter(e => e.id !== expId);
    renderPage();
    showToast('Expense Deleted!');
  }
}

function downloadInvoice() {
  showToast('Generating PDF Invoice Summary...');
}

function renderTripFinance() {
  const trip = MOCK_TRIPS.find(t => t.id === currentFinanceTripId);
  if (!trip) return `<div class="p-10 text-center">Trip not found. <button onclick="closeTripFinance()">Back</button></div>`;

  const now = new Date();
  const start = new Date(trip.startDate);
  const end = new Date(trip.endDate);

  let status = 'Upcoming';
  let color = 'bg-blue-500';
  let text = 'text-blue-500';
  let badge = 'bg-blue-500/10 text-blue-500 border-blue-500/20';

  if (end < now) { status = 'Completed'; color = 'bg-emerald-500'; text = 'text-emerald-500'; badge = 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'; }
  else if (start <= now && end >= now) { status = 'Ongoing'; color = 'bg-orange-500'; text = 'text-orange-500'; badge = 'bg-orange-500/10 text-orange-500 border-orange-500/20'; }

  const expenses = trip.expenses || [];
  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const budget = trip.budget || 50000;

  const expensesHtml = expenses.map(e => `
    <div class="flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 shadow-sm mb-3 hover:shadow-md transition-shadow group">
      <div class="flex items-center gap-4">
        <div class="w-10 h-10 ${badge} rounded-xl flex items-center justify-center">
          <i data-lucide="${e.category === 'Food' ? 'utensils' : e.category === 'Hotel' ? 'bed' : e.category === 'Transport' ? 'plane' : 'receipt'}" class="w-5 h-5"></i>
        </div>
        <div>
          <h4 class="font-bold text-primary">${e.name}</h4>
          <div class="text-xs text-gray-400 font-medium">${e.date} • ${e.method} • <span class="text-gray-500">${e.category}</span></div>
        </div>
      </div>
      <div class="flex items-center gap-4">
        <div class="text-lg font-bold ${text}">₹${e.amount.toLocaleString()}</div>
        <button onclick="deleteExpense('${e.id}')" class="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 opacity-0 group-hover:opacity-100 hover:text-rose-500 hover:bg-rose-50 transition-all"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
      </div>
    </div>
  `).join('');

  return `
    <div class="max-w-[1400px] mx-auto pb-20 fade-in font-sans">
      <button onclick="closeTripFinance()" class="mb-6 flex items-center gap-2 text-gray-500 hover:text-primary font-bold transition-colors w-max">
        <i data-lucide="arrow-left" class="w-5 h-5"></i> Back to Trips
      </button>
      
      <div class="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-gray-200/50 border border-gray-100 mb-8 relative overflow-hidden">
        <div class="absolute -right-32 -top-32 w-96 h-96 ${color} opacity-5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 border-b border-gray-100 pb-8 relative z-10">
          <div>
            <div class="flex items-center gap-3 mb-4">
              <span class="px-3 py-1 rounded-lg ${badge} text-[10px] font-black uppercase tracking-widest border shadow-sm">${status} Trip</span>
              <span class="text-sm font-bold text-gray-400"><i data-lucide="calendar" class="w-4 h-4 inline mr-1 align-sub"></i> ${formatDate(trip.startDate)} - ${formatDate(trip.endDate)}</span>
            </div>
            <h1 class="text-5xl font-display font-bold text-primary">${trip.name} <span class="text-3xl text-gray-300 font-sans font-medium ml-2">Finance</span></h1>
          </div>
          <div class="flex gap-3">
            ${status === 'Completed' ? `<button onclick="downloadInvoice()" class="px-6 py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center gap-2 hover:-translate-y-0.5"><i data-lucide="download" class="w-5 h-5"></i> Download Invoice PDF</button>` : ''}
            ${status === 'Upcoming' ? `<button onclick="showToast('Generating AI Estimate...')" class="px-6 py-4 bg-blue-500 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all flex items-center gap-2 hover:-translate-y-0.5"><i data-lucide="sparkles" class="w-5 h-5"></i> AI Budget Estimate</button>` : ''}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 relative z-10">
          <div class="bg-gray-50 rounded-[2rem] p-6 border border-gray-100 flex items-center gap-6 group hover:border-gray-200 transition-colors">
            <div class="w-14 h-14 bg-white rounded-2xl border border-gray-100 shadow-sm flex items-center justify-center shrink-0">
              <i data-lucide="target" class="w-6 h-6 text-gray-400 group-hover:text-primary transition-colors"></i>
            </div>
            <div>
              <div class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Budget</div>
              <div class="text-3xl font-bold text-primary leading-none">₹${budget.toLocaleString()}</div>
            </div>
          </div>
          <div class="bg-gray-50 rounded-[2rem] p-6 border border-gray-100 flex items-center gap-6 group hover:border-gray-200 transition-colors">
            <div class="w-14 h-14 bg-white rounded-2xl border border-gray-100 shadow-sm flex items-center justify-center shrink-0">
              <i data-lucide="wallet" class="w-6 h-6 text-gray-400 group-hover:${text.replace('text-', 'text-')} transition-colors"></i>
            </div>
            <div>
              <div class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Spent</div>
              <div class="text-3xl font-bold ${text} leading-none">₹${totalSpent.toLocaleString()}</div>
            </div>
          </div>
          <div class="bg-gray-50 rounded-[2rem] p-6 border border-gray-100 flex items-center gap-6 group hover:border-gray-200 transition-colors">
            <div class="w-14 h-14 bg-white rounded-2xl border border-gray-100 shadow-sm flex items-center justify-center shrink-0">
              <i data-lucide="piggy-bank" class="w-6 h-6 text-gray-400 group-hover:text-gray-700 transition-colors"></i>
            </div>
            <div>
              <div class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Remaining</div>
              <div class="text-3xl font-bold text-gray-600 leading-none">₹${(budget - totalSpent).toLocaleString()}</div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h3 class="text-2xl font-display font-bold text-primary mb-6 flex items-center gap-2"><i data-lucide="pie-chart" class="w-6 h-6 ${text}"></i> Expense Breakdown</h3>
            <div class="h-72 relative bg-gray-50/50 rounded-3xl border border-gray-100 flex items-center justify-center p-6">
              ${expenses.length > 0 ? '<canvas id="expenseCategoryChart"></canvas>' : '<p class="text-gray-400 font-medium">Add expenses to see breakdown</p>'}
            </div>
          </div>
          <div>
            <h3 class="text-2xl font-display font-bold text-primary mb-6 flex items-center gap-2"><i data-lucide="bar-chart-3" class="w-6 h-6 ${text}"></i> Spending Trend</h3>
            <div class="h-72 relative bg-gray-50/50 rounded-3xl border border-gray-100 flex items-center justify-center p-6">
              ${expenses.length > 0 ? '<canvas id="expenseTrendChart"></canvas>' : '<p class="text-gray-400 font-medium">Add expenses to see trend</p>'}
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div class="xl:col-span-8">
          <div class="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-xl shadow-gray-200/30 border border-gray-50">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
              <h3 class="text-2xl font-display font-bold text-primary">Expense Log</h3>
              <div class="relative">
                <i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"></i>
                <input type="text" placeholder="Search expenses..." class="bg-gray-50 border border-gray-100 rounded-xl pl-9 pr-4 py-2 outline-none text-sm font-medium focus:border-primary w-full sm:w-56 focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
            </div>
            <div class="space-y-1 max-h-[500px] overflow-y-auto pr-2 scrollbar-hide">
              ${expensesHtml || `
                <div class="text-center py-16 border-2 border-dashed border-gray-100 rounded-[2rem]">
                  <i data-lucide="receipt" class="w-12 h-12 text-gray-300 mx-auto mb-4"></i>
                  <p class="text-gray-400 font-medium">No expenses logged yet.</p>
                </div>
              `}
            </div>
          </div>
        </div>

        <div class="xl:col-span-4">
          <div class="bg-primary rounded-[2.5rem] p-8 md:p-10 shadow-2xl shadow-primary/20 text-white sticky top-24">
            <h3 class="text-xl font-display font-bold mb-8 flex items-center gap-3"><i data-lucide="plus-circle" class="w-6 h-6 text-coral"></i> Add Expense</h3>
            <form onsubmit="addExpense(event)" class="space-y-5">
              <div>
                <label class="block text-[10px] font-black text-primary-200 uppercase tracking-widest mb-2 opacity-80">Expense Name</label>
                <input type="text" id="expense-name" required class="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white outline-none focus:border-coral focus:ring-1 focus:ring-coral transition-all placeholder-white/30" placeholder="e.g. Dinner at Shack" />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-[10px] font-black text-primary-200 uppercase tracking-widest mb-2 opacity-80">Amount (₹)</label>
                  <input type="number" id="expense-amount" required class="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white outline-none focus:border-coral focus:ring-1 focus:ring-coral transition-all placeholder-white/30" placeholder="0" />
                </div>
                <div>
                  <label class="block text-[10px] font-black text-primary-200 uppercase tracking-widest mb-2 opacity-80">Category</label>
                  <select id="expense-category" class="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white outline-none focus:border-coral appearance-none cursor-pointer">
                    ${EXPENSE_CATEGORIES.map(c => `<option value="${c}" class="text-gray-900">${c}</option>`).join('')}
                  </select>
                </div>
              </div>
              <div>
                <label class="block text-[10px] font-black text-primary-200 uppercase tracking-widest mb-2 opacity-80">Payment Method</label>
                <select id="expense-method" class="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white outline-none focus:border-coral appearance-none cursor-pointer">
                  <option class="text-gray-900">Credit Card</option>
                  <option class="text-gray-900">UPI</option>
                  <option class="text-gray-900">Cash</option>
                </select>
              </div>
              <button type="submit" class="w-full py-4 bg-coral text-white rounded-xl font-bold shadow-lg shadow-coral/30 hover:bg-coral/90 mt-6 transition-all hover:-translate-y-0.5">Save Expense</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  `;
}

function initFinanceCharts() {
  const trip = MOCK_TRIPS.find(t => t.id === currentFinanceTripId);
  if (!trip || !trip.expenses || trip.expenses.length === 0) return;

  const expenses = trip.expenses;

  // Prepare Category Data
  const catTotals = {};
  expenses.forEach(e => {
    catTotals[e.category] = (catTotals[e.category] || 0) + e.amount;
  });

  const catCtx = document.getElementById('expenseCategoryChart');
  if (catCtx && window.Chart) {
    new Chart(catCtx, {
      type: 'doughnut',
      data: {
        labels: Object.keys(catTotals),
        datasets: [{
          data: Object.values(catTotals),
          backgroundColor: ['#1A365D', '#FF6B6B', '#2A9D8F', '#F4A261', '#E76F51', '#264653', '#E9C46A', '#eab308', '#ec4899'],
          borderWidth: 0,
          hoverOffset: 10
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'right', labels: { usePointStyle: true, boxWidth: 10, font: { family: 'Inter', size: 12, weight: 'bold' } } } },
        cutout: '70%',
        layout: { padding: 20 }
      }
    });
  }

  // Prepare Trend Data (Bar chart by date)
  const dateTotals = {};
  expenses.forEach(e => {
    dateTotals[e.date] = (dateTotals[e.date] || 0) + e.amount;
  });

  const sortedDates = Object.keys(dateTotals).sort();
  const dateValues = sortedDates.map(d => dateTotals[d]);

  const trendCtx = document.getElementById('expenseTrendChart');
  if (trendCtx && window.Chart) {
    new Chart(trendCtx, {
      type: 'bar',
      data: {
        labels: sortedDates.map(d => d.split('-').slice(1).join('/')),
        datasets: [{
          label: 'Spent (₹)',
          data: dateValues,
          backgroundColor: '#2A9D8F',
          borderRadius: 6,
          barThickness: 30
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, grid: { color: '#f3f4f6' }, border: { display: false } },
          x: { grid: { display: false }, border: { display: false } }
        },
        layout: { padding: 20 }
      }
    });
  }
}

