<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" />
  <img src="https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chart.js&logoColor=white" />
</p>

# ✈️ Traveloop — Smart Travel Planner

**Traveloop** is a feature-rich, single-page travel planning application built entirely with **Vanilla JavaScript**, **HTML5**, and **TailwindCSS** (via CDN). It provides an end-to-end travel management experience — from trip planning and packing to community sharing and admin analytics — all within a premium, responsive interface.

> **No frameworks. No build tools. Just open `index.html` and go.**

---

## 🎯 Key Features

| Module | Description |
|---|---|
| 🔐 **Authentication** | Split-screen Login & Registration with Google and Phone Number quick-login options. Separate Admin login flow. |
| 📊 **Dashboard** | At-a-glance overview of upcoming trips, quick stats, and recent activity. |
| 🗺️ **Plan a Trip (Wizard)** | Multi-step trip creation wizard — set dates, budget, travelers, travel mode, and pick from curated Indian destinations. |
| 🔍 **Explore** | Discover destinations with search and filtering capabilities. |
| 🧳 **My Trips** | View all planned, ongoing, and completed trips. Drill into individual trip details, invoices, and expense tracking. |
| 📋 **Packing Checklist** | Smart packing module with categories, mandatory items, quantity selectors, notes, search/filter, progress tracking, and offline auto-save. |
| 👥 **Community** | Share travel stories, tips, photos, and reviews. Like, comment, save, and follow other travelers. |
| 💰 **Invoice & Expense Tracking** | Full expense management with categorized entries, budget estimation, Chart.js-powered analytics, and invoice generation. |
| 📅 **Itinerary View** | Day-by-day, time-slot itinerary with activity types (Travel, Stay, Food, Activity) and inline expense tracking. |
| 👤 **Profile** | User profile with travel history, preferences, and account settings. |
| 🛡️ **Admin Panel** | Completely separate admin interface with user management, popular cities, popular activities, and interactive Chart.js analytics (line, doughnut, bar charts). |

---

## 🏗️ Project Structure

```
traveloop/
├── README.md
├── vanilla/                    # Frontend (Vanilla JS SPA)
│   ├── index.html              # Entry point — shell layout, sidebar, header
│   ├── style.css               # Custom CSS overrides
│   ├── data.js                 # Mock data (destinations, trips, user profile)
│   ├── script.js               # Core app — router, navigation, state management
│   └── js/                     # Feature modules (one file per module)
│       ├── dashboard.js
│       ├── discovery.js
│       ├── wizard.js
│       ├── profile.js
│       ├── myTrips.js
│       ├── packing.js
│       ├── community.js
│       ├── finance.js
│       ├── itinerary.js
│       ├── auth.js
│       └── admin.js
│
└── backend/                    # Backend (Python Flask REST API)
    ├── app.py                  # Application factory & entry point
    ├── config.py               # Dev/Prod configuration
    ├── extensions.py           # Shared Flask extensions (db, jwt, bcrypt, cors)
    ├── requirements.txt        # Python dependencies
    ├── models/                 # SQLAlchemy ORM models
    │   ├── user.py             # User accounts & roles
    │   ├── trip.py             # Trips, stops, itinerary items
    │   ├── packing.py          # Packing checklist items
    │   ├── community.py        # Posts, comments, likes
    │   └── expense.py          # Trip expenses
    └── routes/                 # API route blueprints
        ├── auth.py             # Register, login, token refresh, profile
        ├── trips.py            # Trip CRUD + itinerary endpoints
        ├── packing.py          # Packing checklist + duplication
        ├── community.py        # Posts, likes, comments
        ├── expenses.py         # Expense CRUD + analytics
        ├── admin.py            # Admin-only: users, analytics, popular cities
        └── destinations.py     # Public destination catalog
```

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- **Python 3.9+** (for the backend)

### Run the Frontend

```bash
cd traveloop/vanilla

# Option 1: Open index.html directly in your browser

# Option 2: Use a local server
python -m http.server 8000
# Then visit http://localhost:8000
```

- **As User**: Enter any email/password and click "Sign In"
- **As Admin**: Click the "Admin Login Demo" link below the Sign In button

### Run the Backend

```bash
cd traveloop/backend

# 1. Create a virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

# 2. Install dependencies
pip install -r requirements.txt

# 3. Start the server
python app.py
```

The API will start at `http://localhost:5000`. A default admin account is auto-seeded:
- **Email**: `admin@traveloop.com`
- **Password**: `admin123`

---

## 🔌 API Reference

All endpoints are prefixed with `/api`. Protected routes require a `Bearer` token in the `Authorization` header.

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Create a new user account |
| `POST` | `/api/auth/login` | Login and receive JWT tokens |
| `POST` | `/api/auth/refresh` | Refresh an expired access token |
| `GET`  | `/api/auth/me` | Get current user profile |
| `PUT`  | `/api/auth/me` | Update current user profile |

### Trips
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`    | `/api/trips` | List all trips (filter by `?status=`) |
| `POST`   | `/api/trips` | Create a new trip with stops |
| `GET`    | `/api/trips/:id` | Get trip details + itinerary |
| `PUT`    | `/api/trips/:id` | Update a trip |
| `DELETE` | `/api/trips/:id` | Delete a trip |
| `GET`    | `/api/trips/:id/itinerary` | Get itinerary items |
| `POST`   | `/api/trips/:id/itinerary` | Add an itinerary item |
| `DELETE` | `/api/trips/:id/itinerary/:itemId` | Remove an itinerary item |

### Packing
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`    | `/api/trips/:id/packing` | Get checklist (auto-seeds mandatory items) |
| `POST`   | `/api/trips/:id/packing` | Add a custom item |
| `PUT`    | `/api/trips/:id/packing/:itemId` | Update item (toggle packed, edit, etc.) |
| `DELETE` | `/api/trips/:id/packing/:itemId` | Delete an item |
| `POST`   | `/api/trips/:id/packing/duplicate/:sourceId` | Copy checklist from another trip |

### Expenses
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`    | `/api/trips/:id/expenses` | Get expenses + category breakdown |
| `POST`   | `/api/trips/:id/expenses` | Add an expense |
| `PUT`    | `/api/trips/:id/expenses/:expId` | Update an expense |
| `DELETE` | `/api/trips/:id/expenses/:expId` | Delete an expense |

### Community
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`    | `/api/community/posts` | List posts (search, filter, paginate) |
| `POST`   | `/api/community/posts` | Create a post |
| `GET`    | `/api/community/posts/:id` | Get post + comments |
| `DELETE` | `/api/community/posts/:id` | Delete own post |
| `POST`   | `/api/community/posts/:id/like` | Toggle like |
| `POST`   | `/api/community/posts/:id/comments` | Add comment |
| `DELETE` | `/api/community/posts/:id/comments/:cId` | Delete own comment |

### Admin (requires ADMIN role)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/admin/users` | List all users |
| `PUT` | `/api/admin/users/:id/suspend` | Toggle user suspension |
| `GET` | `/api/admin/analytics` | Platform-wide analytics |
| `GET` | `/api/admin/popular-cities` | Top visited cities |
| `GET` | `/api/admin/popular-activities` | Most common activities |

### Destinations (public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/destinations` | List all destinations |
| `GET` | `/api/destinations/:id` | Get a single destination |

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| `primary` | `#1A365D` | Deep navy — sidebar, headings, buttons |
| `coral` | `#FF6B6B` | Vibrant red-orange — accents, alerts, CTAs |
| `forest` | `#2A9D8F` | Teal green — success states, badges |
| `nomad-bg` | `#F7F9FC` | Light blue-gray — page background |

**Typography**: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) (headings) + [Inter](https://fonts.google.com/specimen/Inter) (body)

**Icons**: [Lucide Icons](https://lucide.dev/) (loaded via CDN)

**Charts**: [Chart.js](https://www.chartjs.org/) (line, bar, doughnut, pie)

---

## 🔧 Tech Stack

| Layer | Technology |
|---|---|
| **Markup** | HTML5 (semantic elements) |
| **Styling** | TailwindCSS v3 (CDN) + custom CSS |
| **Logic** | Vanilla JavaScript (ES6+) |
| **Charts** | Chart.js (CDN) |
| **Icons** | Lucide Icons (CDN) |
| **Fonts** | Google Fonts (Inter, Playfair Display) |
| **Data** | Client-side mock data (`data.js`) |
| **Storage** | `localStorage` for offline persistence |

---

## 📱 Responsive Design

Traveloop is fully responsive across all screen sizes:

- **Desktop** (1024px+): Full sidebar + header layout
- **Tablet** (768px–1024px): Collapsible sidebar
- **Mobile** (<768px): Stacked layout with mobile menu

---

## 🧭 Application Flow

```
LOGIN / REGISTER
       │
       ├── User Login ──► USER DASHBOARD
       │                      ├── Plan Trip (Wizard)
       │                      ├── Explore Destinations
       │                      ├── My Trips
       │                      │     ├── Trip Details
       │                      │     ├── Itinerary View
       │                      │     └── Expense Tracking
       │                      ├── Packing Checklist
       │                      ├── Community
       │                      └── Profile
       │
       └── Admin Login ──► ADMIN COMMAND CENTER
                               ├── Manage Users
                               ├── Popular Cities
                               ├── Popular Activities
                               └── Trends & Analytics
```

---

## 🛡️ Admin vs User Separation

Traveloop implements **role-based access control**:

- **Users** see the full travel planning interface (Dashboard, Plan Trip, Explore, My Trips, Packing, Community, Profile)
- **Admins** see a completely separate interface (Command Center) with no access to user-facing modules
- The sidebar dynamically renders different navigation items based on the logged-in role
- Sign-out safely resets the role back to default

---

## 📝 Future Roadmap

- [ ] Backend integration (Node.js/Flask + MongoDB/MySQL)
- [ ] Real authentication with JWT / OAuth
- [ ] PDF export for itineraries and invoices (jsPDF)
- [ ] Real-time notifications
- [ ] Image upload for community posts
- [ ] Trip collaboration (share trips with friends)
- [ ] Dark mode toggle
- [ ] PWA support for offline-first experience

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ for travelers, by travelers.
</p>
