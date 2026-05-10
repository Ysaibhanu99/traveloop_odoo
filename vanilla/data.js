// ============================================================
// Traveloop API Service Layer
// All data is fetched from the Flask backend at /api/*
// ============================================================

const API_BASE = 'http://localhost:5000/api';

// --- Auth token management ---
let _authToken = localStorage.getItem('traveloop_token') || null;
let _currentUser = JSON.parse(localStorage.getItem('traveloop_user') || 'null');

function setAuth(token, user) {
  _authToken = token;
  _currentUser = user;
  localStorage.setItem('traveloop_token', token);
  localStorage.setItem('traveloop_user', JSON.stringify(user));
}

function clearAuth() {
  _authToken = null;
  _currentUser = null;
  localStorage.removeItem('traveloop_token');
  localStorage.removeItem('traveloop_user');
}

function getToken() { return _authToken; }
function getCurrentUser() { return _currentUser; }

// --- Generic fetch helper ---
async function apiFetch(endpoint, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (_authToken) {
    headers['Authorization'] = `Bearer ${_authToken}`;
  }
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
    const data = await res.json();
    if (!res.ok) {
      console.error(`API error ${res.status}:`, data.error || data);
      return { error: data.error || 'Something went wrong', status: res.status };
    }
    return data;
  } catch (err) {
    console.error('Network error:', err);
    return { error: 'Network error. Is the backend running?' };
  }
}

// --- Auth API ---
async function apiLogin(email, password) {
  return apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
}

async function apiRegister(fullName, email, password, phone) {
  return apiFetch('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ full_name: fullName, email, password, phone })
  });
}

async function apiGetProfile() {
  return apiFetch('/auth/me');
}

async function apiUpdateProfile(data) {
  return apiFetch('/auth/me', { method: 'PUT', body: JSON.stringify(data) });
}

// --- Destinations API ---
async function apiGetDestinations() {
  return apiFetch('/destinations');
}

// --- Trips API ---
async function apiGetTrips(status) {
  const query = status ? `?status=${status}` : '';
  return apiFetch(`/trips${query}`);
}

async function apiCreateTrip(tripData) {
  return apiFetch('/trips', { method: 'POST', body: JSON.stringify(tripData) });
}

async function apiGetTrip(tripId) {
  return apiFetch(`/trips/${tripId}`);
}

async function apiUpdateTrip(tripId, data) {
  return apiFetch(`/trips/${tripId}`, { method: 'PUT', body: JSON.stringify(data) });
}

async function apiDeleteTrip(tripId) {
  return apiFetch(`/trips/${tripId}`, { method: 'DELETE' });
}

// --- Itinerary API ---
async function apiGetItinerary(tripId) {
  return apiFetch(`/trips/${tripId}/itinerary`);
}

async function apiAddItineraryItem(tripId, item) {
  return apiFetch(`/trips/${tripId}/itinerary`, { method: 'POST', body: JSON.stringify(item) });
}

// --- Packing API ---
async function apiGetPacking(tripId) {
  return apiFetch(`/trips/${tripId}/packing`);
}

async function apiAddPackingItem(tripId, item) {
  return apiFetch(`/trips/${tripId}/packing`, { method: 'POST', body: JSON.stringify(item) });
}

async function apiUpdatePackingItem(tripId, itemId, data) {
  return apiFetch(`/trips/${tripId}/packing/${itemId}`, { method: 'PUT', body: JSON.stringify(data) });
}

async function apiDeletePackingItem(tripId, itemId) {
  return apiFetch(`/trips/${tripId}/packing/${itemId}`, { method: 'DELETE' });
}

// --- Expenses API ---
async function apiGetExpenses(tripId) {
  return apiFetch(`/trips/${tripId}/expenses`);
}

async function apiAddExpense(tripId, expense) {
  return apiFetch(`/trips/${tripId}/expenses`, { method: 'POST', body: JSON.stringify(expense) });
}

async function apiUpdateExpense(tripId, expenseId, data) {
  return apiFetch(`/trips/${tripId}/expenses/${expenseId}`, { method: 'PUT', body: JSON.stringify(data) });
}

async function apiDeleteExpense(tripId, expenseId) {
  return apiFetch(`/trips/${tripId}/expenses/${expenseId}`, { method: 'DELETE' });
}

// --- Community API ---
async function apiGetPosts(params = {}) {
  const query = new URLSearchParams(params).toString();
  return apiFetch(`/community/posts${query ? '?' + query : ''}`);
}

async function apiCreatePost(postData) {
  return apiFetch('/community/posts', { method: 'POST', body: JSON.stringify(postData) });
}

async function apiGetPost(postId) {
  return apiFetch(`/community/posts/${postId}`);
}

async function apiDeletePost(postId) {
  return apiFetch(`/community/posts/${postId}`, { method: 'DELETE' });
}

async function apiToggleLike(postId) {
  return apiFetch(`/community/posts/${postId}/like`, { method: 'POST' });
}

async function apiAddComment(postId, content) {
  return apiFetch(`/community/posts/${postId}/comments`, {
    method: 'POST', body: JSON.stringify({ content })
  });
}

// --- Admin API ---
async function apiAdminGetUsers() {
  return apiFetch('/admin/users');
}

async function apiAdminToggleSuspend(userId) {
  return apiFetch(`/admin/users/${userId}/suspend`, { method: 'PUT' });
}

async function apiAdminGetAnalytics() {
  return apiFetch('/admin/analytics');
}

async function apiAdminGetPopularCities() {
  return apiFetch('/admin/popular-cities');
}

async function apiAdminGetPopularActivities() {
  return apiFetch('/admin/popular-activities');
}
