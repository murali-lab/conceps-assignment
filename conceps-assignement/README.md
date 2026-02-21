# Conceps Media Works — Frontend Assignment

A complete, production-grade React SPA built for the Conceps Media Works front-end developer evaluation.

## 🚀 Quick Start

npm install
npm run dev


Visit: `http://localhost:5173`

Default login: **any valid email + 6+ char password**

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI framework |
| **React Router DOM v6** | URL-based routing |
| **Vite 5** | Dev server & build tool |
| **Lucide React** | Icon library |
| **DM Sans + Outfit** | Typography (Google Fonts CDN) |
| **CSS Modules (5 files)** | Scoped, organized styling |
| **React Context API** | Global auth + theme state |
| **localStorage** | Auth persistence |
| **Unsplash CDN** | Real product images |


## 📁 Folder Structure

src/
├── components/
│   ├── common/               # Reusable UI components
│   │   ├── Avatar.jsx
│   │   ├── Badge.jsx
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── PageHeader.jsx
│   │   ├── Pagination.jsx
│   │   └── SearchBox.jsx
│   ├── charts/
│   │   ├── BarChart.jsx
│   │   └── LineChart.jsx
│   └── layout/
│       ├── Layout.jsx
│       ├── Sidebar.jsx
│       └── Topbar.jsx
├── context/
│   ├── AuthContext.jsx
│   └── ThemeContext.jsx
├── pages/
│   ├── auth/
│   │   ├── SignIn.jsx
│   │   ├── SignUp.jsx
│   │   ├── ForgotPassword.jsx
│   │   └── VerifyOTP.jsx
│   └── app/
│       ├── Dashboard.jsx
│       ├── Orders.jsx
│       ├── EmployeeList.jsx
│       ├── ProductList.jsx
│       ├── ProductDetail.jsx
│       └── RegistrationForm.jsx
├── routes/
│   └── AppRoutes.jsx
├── styles/
│   ├── index.css
│   ├── variables.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   └── pages.css
├── utils/
│   ├── helpers.js
│   └── mockData.js
├── App.jsx
└── main.jsx


## 🔐 Auth Flow

| Action | Behavior |
|---|---|
| Sign In | Stores `isLoggedIn=true` + user JSON in localStorage → `/dashboard` |
| Sign Up | Navigates to `/signin` (not dashboard) |
| Forgot Password | Collects email → `/verify-otp` with router state |
| Verify OTP | Accepts any 6-digit code → `/signin` |
| Logout | Sets `isLoggedIn=false`, clears user from localStorage |
| Refresh | Auth state rehydrated from localStorage on load |


## 📄 Routes

| Path | Page | Guard |
|---|---|---|
| `/signin` | Sign In | Public |
| `/signup` | Sign Up | Public |
| `/forgot-password` | Forgot Password | Public |
| `/verify-otp` | Verify OTP | Public |
| `/dashboard` | Dashboard | Private |
| `/orders` | All Orders | Private |
| `/products` | Product List | Private |
| `/products/:id` | Product Detail | Private |
| `/list` | Employee List | Private |
| `/registration` | Registration Form | Private |


## ✨ Features

- ✅ All 8 required screens
- ✅ Dedicated `/orders` page (separate from employees)
- ✅ React Router DOM v6 with URL navigation
- ✅ Public & Private route guards
- ✅ localStorage auth persistence (`isLoggedIn` flag + user data)
- ✅ Dark / Light theme toggle (persisted)
- ✅ Collapsible sidebar with Lucide icons
- ✅ Real product images (Unsplash CDN)
- ✅ Interactive SVG charts with hover tooltips
- ✅ Pagination on Orders, Employees, Products
- ✅ Search + filter on all list pages
- ✅ Full form validation with error messages
- ✅ Reusable component library (Button, Input, Badge, Avatar, Pagination, SearchBox)
- ✅ Separate CSS files (5 organized partials)
- ✅ Responsive (mobile, tablet, desktop)

## 🖼 Assets

Product images are loaded from Unsplash CDN. To use local images:
1. Add files to `src/assets/`
2. Import and replace URL strings in `src/utils/mockData.js`


## 📐 Assumptions

- Auth is frontend-simulated (any valid email/password signs in)
- OTP accepts any 6-digit code (no backend)
- Data is static mock data
- Charts are custom SVG (zero chart library dependencies)
