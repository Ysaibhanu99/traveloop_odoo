// --- Auth Module ---
function showToast(msg) {
  // Simple toast notification
  const existing = document.getElementById('toast-msg');
  if (existing) existing.remove();
  const el = document.createElement('div');
  el.id = 'toast-msg';
  el.className = 'fixed bottom-6 right-6 bg-primary text-white px-6 py-3 rounded-2xl shadow-xl font-bold text-sm z-50 animate-pulse';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

async function handleLoginSubmit(e, role = 'USER') {
  if (e) e.preventDefault();

  if (role === 'ADMIN') {
    // Admin demo login with real API
    showToast('Logging in as Admin...');
    const res = await apiLogin('admin@traveloop.com', 'admin123');
    if (res.error) { showToast(res.error); return; }
    setAuth(res.access_token, res.user);
    currentUserRole = 'ADMIN';
    userAvatar.src = res.user.avatar || 'https://i.pravatar.cc/150?u=default';
    navigate('ADMIN_PANEL');
    return;
  }

  // Get form values
  const form = e.target;
  const email = form.querySelector('input[type="email"]').value;
  const password = form.querySelector('input[type="password"]').value;

  showToast('Logging in...');
  const res = await apiLogin(email, password);
  if (res.error) { showToast(res.error); return; }

  setAuth(res.access_token, res.user);
  currentUserRole = res.user.role || 'USER';
  userAvatar.src = res.user.avatar || 'https://i.pravatar.cc/150?u=default';
  navigate(currentUserRole === 'ADMIN' ? 'ADMIN_PANEL' : 'DASHBOARD');
}

async function handleRegisterSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const inputs = form.querySelectorAll('input');
  const fullName = inputs[0].value;
  const email = inputs[1].value;
  const password = inputs[2].value;

  showToast('Creating account...');
  const res = await apiRegister(fullName, email, password);
  if (res.error) { showToast(res.error); return; }

  setAuth(res.access_token, res.user);
  currentUserRole = 'USER';
  userAvatar.src = res.user.avatar || 'https://i.pravatar.cc/150?u=default';
  navigate('DASHBOARD');
}

function handleSignOut() {
  clearAuth();
  currentUserRole = 'USER';
  navigate('LOGIN');
  showToast('Signed out successfully.');
}

function renderAuth() {
  const isLogin = currentPage === 'LOGIN';
  
  return `
    <div class="min-h-screen w-full flex bg-white font-sans fade-in">
      
      <!-- Left Side (Form) -->
      <div class="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 md:px-24 py-12 relative min-h-screen">
        <div class="absolute top-8 left-8 flex items-center gap-3">
          <div class="w-10 h-10 bg-coral rounded-xl flex items-center justify-center shadow-lg shadow-coral/20">
            <i data-lucide="plane" class="text-white w-6 h-6"></i>
          </div>
          <h1 class="text-2xl font-display font-bold text-primary">Traveloop</h1>
        </div>

        <div class="max-w-md w-full mx-auto">
          <h2 class="text-4xl font-display font-bold text-primary mb-3">${isLogin ? 'Welcome back' : 'Start your journey'}</h2>
          <p class="text-gray-500 font-medium mb-10">${isLogin ? 'Enter your details to access your trips and itineraries.' : 'Create an account to start planning your dream vacations.'}</p>
          
          <form onsubmit="${isLogin ? 'handleLoginSubmit(event)' : 'handleRegisterSubmit(event)'}" class="space-y-6">
            ${!isLogin ? `
            <div>
              <label class="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
              <input type="text" required placeholder="John Doe" class="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 text-gray-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
            </div>
            ` : ''}
            
            <div>
              <label class="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
              <input type="email" required placeholder="name@example.com" class="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 text-gray-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
            </div>
            
            <div>
              <div class="flex items-center justify-between mb-2">
                <label class="block text-[11px] font-black text-gray-400 uppercase tracking-widest">Password</label>
                ${isLogin ? `<a href="#" class="text-[11px] font-bold text-coral hover:text-coral/80 transition-colors">Forgot Password?</a>` : ''}
              </div>
              <input type="password" required placeholder="••••••••" class="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 text-gray-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
            </div>

            <button type="submit" class="w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all hover:-translate-y-0.5 mt-4">
              ${isLogin ? 'Sign In' : 'Create Account'}
            </button>
            
            ${isLogin ? `
            <div class="text-center mt-2">
              <button type="button" onclick="handleLoginSubmit(event, 'ADMIN')" class="text-[11px] font-bold text-gray-400 uppercase tracking-widest hover:text-primary transition-colors">
                <i data-lucide="shield" class="w-3 h-3 inline mr-1"></i> Admin Login Demo
              </button>
            </div>
            ` : ''}

            <div class="relative flex items-center justify-center mt-8">
              <div class="absolute w-full border-t border-gray-200"></div>
              <span class="bg-white px-4 text-xs font-bold text-gray-400 uppercase tracking-widest relative">Or continue with</span>
            </div>

            <div class="grid grid-cols-2 gap-4 mt-6">
              <button type="button" class="py-3 bg-white border border-gray-200 rounded-2xl font-bold text-gray-700 flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors shadow-sm">
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" class="w-5 h-5" alt="Google" /> Google
              </button>
              <button type="button" class="py-3 bg-white border border-gray-200 rounded-2xl font-bold text-gray-700 flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors shadow-sm">
                <i data-lucide="smartphone" class="w-5 h-5"></i> Phone Number
              </button>
            </div>
          </form>

          <p class="text-center text-gray-500 font-medium mt-10">
            ${isLogin ? "Don't have an account?" : "Already have an account?"} 
            <button onclick="navigate('${isLogin ? 'REGISTER' : 'LOGIN'}')" class="text-primary font-bold hover:underline ml-1">
              ${isLogin ? 'Sign up for free' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>

      <!-- Right Side (Image/Branding) -->
      <div class="hidden lg:flex w-1/2 p-4 min-h-screen">
        <div class="w-full h-full rounded-[3rem] overflow-hidden relative shadow-2xl">
          <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80" alt="Travel Cover" class="absolute inset-0 w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent"></div>
          
          <div class="absolute bottom-16 left-16 right-16">
            <div class="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[2rem]">
              <div class="flex items-center gap-4 mb-6">
                <div class="flex -space-x-4">
                  <img src="https://i.pravatar.cc/150?u=a1" class="w-12 h-12 rounded-full border-2 border-primary" />
                  <img src="https://i.pravatar.cc/150?u=a2" class="w-12 h-12 rounded-full border-2 border-primary" />
                  <img src="https://i.pravatar.cc/150?u=a3" class="w-12 h-12 rounded-full border-2 border-primary" />
                </div>
                <div class="text-white font-medium text-sm">Join <span class="font-bold text-coral">10,000+</span> travelers</div>
              </div>
              <h3 class="text-3xl font-display font-bold text-white mb-4 leading-tight">"Traveloop changed how I plan my adventures completely."</h3>
              <p class="text-white/80 font-medium">— Sarah J., Digital Nomad</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

