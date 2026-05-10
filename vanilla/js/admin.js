// --- Admin Panel Module ---
let adminCurrentTab = 'ANALYTICS';

function setAdminTab(tab) {
  adminCurrentTab = tab;
  renderPage();
}

function renderAdminPanel() {
  const tabs = [
    { id: 'USERS', label: 'Manage Users', icon: 'users' },
    { id: 'CITIES', label: 'Popular Cities', icon: 'map-pin' },
    { id: 'ACTIVITIES', label: 'Popular Activities', icon: 'activity' },
    { id: 'ANALYTICS', label: 'Trends & Analytics', icon: 'pie-chart' }
  ];

  let contentHtml = '';

  if (adminCurrentTab === 'USERS') {
    const mockUsers = [
      { name: 'Alice Smith', email: 'alice@example.com', trips: 4, status: 'Active', joined: 'Mar 2025', avatar: 'https://i.pravatar.cc/150?u=alice' },
      { name: 'John Doe', email: 'john@example.com', trips: 12, status: 'Active', joined: 'Jan 2024', avatar: 'https://i.pravatar.cc/150?u=john' },
      { name: 'Emma Wilson', email: 'emma@example.com', trips: 1, status: 'Inactive', joined: 'May 2026', avatar: 'https://i.pravatar.cc/150?u=emma' },
      { name: 'Michael Brown', email: 'mike@example.com', trips: 8, status: 'Suspended', joined: 'Aug 2023', avatar: 'https://i.pravatar.cc/150?u=mike' },
    ];

    contentHtml = `
      <div class="bg-white rounded-3xl p-8 shadow-xl shadow-gray-200/50 border border-gray-100 fade-in">
        <div class="flex justify-between items-center mb-8">
          <h3 class="text-2xl font-display font-bold text-gray-900">User Management</h3>
          <button class="bg-primary text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
            <i data-lucide="user-plus" class="w-4 h-4"></i> Add User
          </button>
        </div>
        
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-gray-100 text-gray-400 text-xs uppercase tracking-widest font-black">
                <th class="pb-4 pl-2">User</th>
                <th class="pb-4">Status</th>
                <th class="pb-4">Total Trips</th>
                <th class="pb-4">Joined Date</th>
                <th class="pb-4 text-right pr-2">Action</th>
              </tr>
            </thead>
            <tbody class="text-gray-600 font-medium">
              ${mockUsers.map(u => `
                <tr class="border-b border-gray-50 hover:bg-gray-50/50 transition-colors group">
                  <td class="py-4 pl-2 flex items-center gap-4">
                    <img src="${u.avatar}" class="w-10 h-10 rounded-xl shadow-sm"/> 
                    <div>
                      <div class="font-bold text-gray-900">${u.name}</div>
                      <div class="text-xs text-gray-500">${u.email}</div>
                    </div>
                  </td>
                  <td class="py-4">
                    <span class="px-3 py-1 rounded-lg text-xs font-bold border ${
                      u.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                      u.status === 'Inactive' ? 'bg-gray-100 text-gray-600 border-gray-200' :
                      'bg-red-50 text-red-600 border-red-200'
                    }">${u.status}</span>
                  </td>
                  <td class="py-4 font-bold">${u.trips}</td>
                  <td class="py-4 text-sm">${u.joined}</td>
                  <td class="py-4 text-right pr-2">
                    <button class="text-gray-400 hover:text-primary transition-colors p-2 bg-white rounded-lg border border-gray-200 shadow-sm group-hover:border-primary/30">
                      <i data-lucide="more-vertical" class="w-4 h-4"></i>
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (adminCurrentTab === 'CITIES') {
    const mockCities = [
      { name: 'Goa, India', visitors: '45.2k', trend: '+12%', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=400' },
      { name: 'Bali, Indonesia', visitors: '38.5k', trend: '+8%', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400' },
      { name: 'Paris, France', visitors: '32.1k', trend: '-2%', image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=400' },
      { name: 'Kyoto, Japan', visitors: '28.9k', trend: '+15%', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400' },
    ];
    contentHtml = `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 fade-in">
        ${mockCities.map((city, idx) => `
          <div class="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-xl shadow-gray-200/40 group hover:-translate-y-1 transition-all">
            <div class="h-40 relative">
              <img src="${city.image}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
              <div class="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
              <div class="absolute bottom-4 left-4 text-white">
                <div class="text-xs font-black uppercase tracking-widest text-primary-200 mb-1">Rank #${idx + 1}</div>
                <h4 class="text-xl font-display font-bold">${city.name}</h4>
              </div>
            </div>
            <div class="p-5 flex justify-between items-center">
              <div>
                <div class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Visitors</div>
                <div class="text-xl font-black text-gray-900">${city.visitors}</div>
              </div>
              <div class="flex flex-col items-end">
                <div class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Trend</div>
                <div class="text-sm font-bold ${city.trend.startsWith('+') ? 'text-emerald-500' : 'text-coral'} bg-${city.trend.startsWith('+') ? 'emerald' : 'coral'}-50 px-2 py-1 rounded-md">
                  ${city.trend}
                </div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (adminCurrentTab === 'ACTIVITIES') {
    const mockActivities = [
      { name: 'Scuba Diving', category: 'Adventure', bookings: 12500, rating: 4.9 },
      { name: 'City Heritage Walk', category: 'Culture', bookings: 9800, rating: 4.7 },
      { name: 'Mountain Trekking', category: 'Nature', bookings: 8400, rating: 4.8 },
      { name: 'Local Food Tour', category: 'Culinary', bookings: 15200, rating: 4.9 },
    ];
    contentHtml = `
      <div class="bg-white rounded-3xl p-8 shadow-xl shadow-gray-200/50 border border-gray-100 fade-in">
        <h3 class="text-2xl font-display font-bold text-gray-900 mb-8">Most Booked Activities</h3>
        <div class="space-y-4">
          ${mockActivities.map(act => `
            <div class="flex items-center justify-between p-5 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-md transition-all group">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                  <i data-lucide="activity" class="w-6 h-6"></i>
                </div>
                <div>
                  <h4 class="font-bold text-gray-900 text-lg">${act.name}</h4>
                  <span class="text-xs font-black uppercase tracking-widest text-gray-400">${act.category}</span>
                </div>
              </div>
              <div class="flex items-center gap-8">
                <div class="text-right hidden md:block">
                  <div class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Bookings</div>
                  <div class="font-black text-gray-900">${act.bookings.toLocaleString()}</div>
                </div>
                <div class="flex items-center gap-1 bg-yellow-50 text-yellow-600 px-3 py-1.5 rounded-lg font-bold border border-yellow-200">
                  <i data-lucide="star" class="w-4 h-4 fill-current"></i> ${act.rating}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (adminCurrentTab === 'ANALYTICS') {
    contentHtml = `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 fade-in">
        
        <!-- Platform Growth Chart -->
        <div class="bg-white rounded-3xl p-8 shadow-xl shadow-gray-200/50 border border-gray-100">
          <div class="flex justify-between items-center mb-6">
            <div>
              <h3 class="text-xl font-display font-bold text-gray-900">Platform Growth</h3>
              <p class="text-sm text-gray-500 font-medium">New users per month</p>
            </div>
            <span class="bg-emerald-50 text-emerald-600 font-bold px-3 py-1 rounded-lg text-sm">+24% YoY</span>
          </div>
          <div class="h-64 relative">
             <canvas id="adminGrowthChart"></canvas>
          </div>
        </div>

        <!-- Revenue by Category -->
        <div class="bg-white rounded-3xl p-8 shadow-xl shadow-gray-200/50 border border-gray-100">
          <div class="flex justify-between items-center mb-6">
            <div>
              <h3 class="text-xl font-display font-bold text-gray-900">Revenue Breakdown</h3>
              <p class="text-sm text-gray-500 font-medium">Earnings by booking type</p>
            </div>
          </div>
          <div class="h-64 relative flex justify-center">
             <canvas id="adminRevenuePie"></canvas>
          </div>
        </div>

        <!-- Top Destinations Bar -->
        <div class="bg-white rounded-3xl p-8 shadow-xl shadow-gray-200/50 border border-gray-100 lg:col-span-2">
          <div class="flex justify-between items-center mb-6">
            <div>
              <h3 class="text-xl font-display font-bold text-gray-900">Top Destinations Traffic</h3>
              <p class="text-sm text-gray-500 font-medium">Search volume in the last 30 days</p>
            </div>
          </div>
          <div class="h-72 relative">
             <canvas id="adminDestBar"></canvas>
          </div>
        </div>

      </div>
    `;
  }

  return `
    <div class="max-w-7xl mx-auto pb-20 font-sans">
      
      <!-- Admin Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div class="flex items-center gap-2 mb-2 text-primary">
            <i data-lucide="shield-check" class="w-5 h-5"></i>
            <span class="text-sm font-black uppercase tracking-widest">Administrator</span>
          </div>
          <h1 class="text-4xl md:text-5xl font-display font-bold text-gray-900">Command Center</h1>
        </div>
        
        <div class="flex bg-white rounded-2xl p-1 shadow-sm border border-gray-200 self-start md:self-auto overflow-x-auto w-full md:w-auto">
          ${tabs.map(t => `
            <button onclick="setAdminTab('${t.id}')" class="flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${adminCurrentTab === t.id ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}">
              <i data-lucide="${t.icon}" class="w-4 h-4"></i>
              ${t.label}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Tab Content Area -->
      <div class="mt-4">
        ${contentHtml}
      </div>

    </div>
  `;
}

function initAdminCharts() {
  if (adminCurrentTab !== 'ANALYTICS' || !window.Chart) return;
  
  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.color = '#9CA3AF';

  // 1. Line Chart (Growth)
  const growthCtx = document.getElementById('adminGrowthChart');
  if (growthCtx) {
    new Chart(growthCtx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'New Users',
          data: [1200, 1900, 1500, 2500, 2200, 3100],
          borderColor: '#1D4ED8', // primary
          backgroundColor: 'rgba(29, 78, 216, 0.1)',
          borderWidth: 3,
          pointBackgroundColor: '#fff',
          pointBorderColor: '#1D4ED8',
          pointBorderWidth: 2,
          pointRadius: 4,
          fill: true,
          tension: 0.4
        }]
      },
      options: { 
        responsive: true, 
        maintainAspectRatio: false, 
        plugins: { legend: { display: false } }, 
        scales: { 
          x: { grid: { display: false } }, 
          y: { border: { display: false }, grid: { color: '#F3F4F6' } } 
        }
      }
    });
  }

  // 2. Doughnut Chart (Revenue)
  const revCtx = document.getElementById('adminRevenuePie');
  if (revCtx) {
    new Chart(revCtx, {
      type: 'doughnut',
      data: {
        labels: ['Flights', 'Hotels', 'Activities', 'Car Rentals'],
        datasets: [{
          data: [45, 30, 15, 10],
          backgroundColor: ['#1D4ED8', '#8B5CF6', '#10B981', '#F59E0B'],
          borderWidth: 0,
          hoverOffset: 10
        }]
      },
      options: { 
        responsive: true, 
        maintainAspectRatio: false, 
        cutout: '70%',
        plugins: { 
          legend: { position: 'right', labels: { usePointStyle: true, padding: 20, font: { weight: 'bold' } } } 
        } 
      }
    });
  }

  // 3. Bar Chart (Destinations)
  const destCtx = document.getElementById('adminDestBar');
  if (destCtx) {
    new Chart(destCtx, {
      type: 'bar',
      data: {
        labels: ['Goa', 'Bali', 'Paris', 'Kyoto', 'Dubai', 'Maldives', 'New York'],
        datasets: [{
          label: 'Search Volume',
          data: [85000, 72000, 68000, 55000, 49000, 42000, 38000],
          backgroundColor: '#3B82F6',
          borderRadius: 6,
          barThickness: 30
        }]
      },
      options: { 
        responsive: true, 
        maintainAspectRatio: false, 
        plugins: { legend: { display: false } }, 
        scales: { 
          x: { grid: { display: false } }, 
          y: { border: { display: false }, grid: { color: '#F3F4F6' } } 
        }
      }
    });
  }
}

