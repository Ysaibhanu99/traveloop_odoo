// --- Community Module (API-driven) ---
let communitySearchQuery = '';
let communityFilterActivity = 'All';

function filterCommunityActivity(activity) { communityFilterActivity = activity; renderPage(); }
function searchCommunity(query) { communitySearchQuery = query.toLowerCase(); renderPage(); }

async function renderCommunity() {
  const activities = ['All', 'Culture', 'Beach', 'Trekking', 'Adventure', 'Food Tour', 'Remote Work', 'Announcement'];
  const params = {};
  if (communitySearchQuery) params.search = communitySearchQuery;
  if (communityFilterActivity !== 'All') params.activity_type = communityFilterActivity;

  const res = await apiGetPosts(params);
  const posts = res.posts || [];

  const filterHtml = activities.map(act => `
    <button onclick="filterCommunityActivity('${act}')" class="px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-colors ${communityFilterActivity === act ? 'bg-primary text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} border border-slate-700/50">
      ${act}
    </button>
  `).join('');

  const postsHtml = posts.map(post => {
    const images = post.images && post.images.length > 0 ? post.images[0] : 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600';
    const tags = post.tags || [];
    return `
    <div class="break-inside-avoid mb-6 bg-slate-900 border border-slate-800 rounded-[2rem] overflow-hidden shadow-lg group hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:-translate-y-1 hover:border-slate-700 transition-all duration-300 cursor-pointer">
      <div class="relative overflow-hidden">
        <img src="${images}" class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700" />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80"></div>
        ${post.rating ? `<div class="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 border border-white/10"><i data-lucide="star" class="w-3 h-3 text-yellow-400 fill-yellow-400"></i> ${post.rating}</div>` : ''}
        <div class="absolute bottom-4 left-4 flex gap-2">
          ${post.activity_type ? `<span class="px-2 py-1 bg-slate-900/80 backdrop-blur-md text-slate-200 text-[10px] font-bold rounded uppercase tracking-widest border border-white/10">${post.activity_type}</span>` : ''}
          ${post.budget_range ? `<span class="px-2 py-1 bg-emerald-500/80 backdrop-blur-md text-white text-[10px] font-bold rounded uppercase tracking-widest border border-white/10">${post.budget_range}</span>` : ''}
        </div>
      </div>
      <div class="p-6">
        <div class="flex items-center gap-3 mb-4">
          <img src="${post.author?.avatar || 'https://i.pravatar.cc/150?u=default'}" class="w-10 h-10 rounded-full border-2 border-slate-700" />
          <div>
            <div class="text-white text-sm font-bold">${post.author?.full_name || 'Anonymous'}</div>
            <div class="text-slate-400 text-[11px] font-medium flex items-center gap-1"><i data-lucide="map-pin" class="w-3 h-3"></i> ${post.location || 'Unknown'}</div>
          </div>
        </div>
        <h3 class="text-xl font-display font-bold text-white mb-3 leading-tight group-hover:text-primary transition-colors">${post.title}</h3>
        <p class="text-slate-400 text-sm mb-5 line-clamp-3 leading-relaxed">${post.description}</p>
        ${tags.length > 0 ? `<div class="flex flex-wrap gap-1 mb-5">${tags.map(t => `<span class="text-primary text-xs font-medium">#${t}</span>`).join(' ')}</div>` : ''}
        <div class="flex items-center justify-between border-t border-slate-800 pt-5">
          <div class="flex items-center gap-5 text-slate-400">
            <button class="flex items-center gap-1.5 hover:text-rose-400 transition-colors"><i data-lucide="heart" class="w-5 h-5"></i> <span class="text-sm font-bold">${post.like_count || 0}</span></button>
            <button class="flex items-center gap-1.5 hover:text-blue-400 transition-colors"><i data-lucide="message-circle" class="w-5 h-5"></i> <span class="text-sm font-bold">${post.comment_count || 0}</span></button>
          </div>
          <button class="text-slate-400 hover:text-white bg-slate-800 w-9 h-9 rounded-full flex items-center justify-center transition-colors border border-slate-700"><i data-lucide="bookmark" class="w-4 h-4"></i></button>
        </div>
      </div>
    </div>`;
  }).join('');

  return `
    <div class="bg-slate-950 min-h-[calc(100vh-4rem)] rounded-[3rem] text-slate-200 border border-slate-800 overflow-hidden fade-in shadow-2xl">
      <div class="bg-slate-900/95 backdrop-blur-2xl border-b border-slate-800 sticky top-0 z-40 p-6 md:px-10 lg:px-12 md:py-8">
        <div class="max-w-[1400px] mx-auto">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <div>
              <h1 class="text-4xl font-display font-bold text-white mb-2 flex items-center gap-3">
                <div class="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center border border-primary/20"><i data-lucide="globe-2" class="w-6 h-6 text-primary"></i></div>
                Community
              </h1>
              <p class="text-slate-400 text-sm font-medium">Discover stories, tips, and hidden gems from travelers.</p>
            </div>
          </div>
          <div class="flex flex-col lg:flex-row gap-4">
            <div class="relative flex-1">
              <div class="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500"><i data-lucide="search" class="w-5 h-5"></i></div>
              <input type="text" placeholder="Search destinations, tags..." onkeypress="if(event.key === 'Enter') searchCommunity(this.value)" value="${communitySearchQuery}" class="w-full bg-slate-950 border border-slate-800 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-slate-500 outline-none focus:border-primary transition-colors font-medium" />
            </div>
          </div>
        </div>
      </div>
      <div class="p-6 md:p-10 lg:p-12 max-w-[1400px] mx-auto">
        <div class="flex overflow-x-auto gap-3 pb-4 scrollbar-hide mb-8">${filterHtml}</div>
        ${posts.length > 0 ? `<div class="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">${postsHtml}</div>` : `
          <div class="text-center py-32 border-2 border-dashed border-slate-800 rounded-[3rem] bg-slate-900/50">
            <i data-lucide="telescope" class="w-16 h-16 text-slate-700 mx-auto mb-6"></i>
            <h3 class="text-2xl font-display font-bold text-white mb-3">No posts found</h3>
            <p class="text-slate-500">Try a different search or category.</p>
          </div>
        `}
      </div>
    </div>`;
}
