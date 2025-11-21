# Copilot Instructions

## Project Overview
This is a **full-stack e-commerce shopping application** built with React/Vite (frontend) and Express/MongoDB (backend). The app features product browsing, user authentication (email/password + Google OAuth), shopping cart with wishlist, and Razorpay payment integration.
```
backend/          → Node.js/Express server (port 5000)
shop/             → React/Vite frontend (port 5173)
```

## Architecture & Key Patterns

### Backend (Express + MongoDB)
- **Config**: `backend/config/db.js` - MongoDB connection via `process.env.MONGO_URI`
- **Routes**: Four main API modules under `backend/routes/`
  - `/api/products` - Product CRUD
  - `/api/users` - Auth (register, login, password reset)
  - `/api/orders` - Order management with Razorpay integration
  - `/api/files` - File uploads
- **Models**: `User` (bcrypt + JWT reset tokens), `Product`, `Order` (with shipping & payment fields)
- **Authentication**: JWT tokens (stored in Authorization header as `Bearer <token>`), validated via `backend/middleware/auth.js`
- **Key Dependencies**: `express`, `mongoose`, `jsonwebtoken`, `bcryptjs`, `cors`

### Frontend (React + Vite)
- **State Management**: Context API via `CartContext.jsx` - manages cart, wishlist, orders, search (all persisted to localStorage)
- **API Layer**: `src/services/api.js` - Axios instance with:
  - Token auto-injection from localStorage
  - Global 401 handler that clears auth and redirects to login
- **Authentication**: Firebase Auth + custom JWT. Tokens stored in localStorage, checked via `ProtectedRoute.jsx`
- **Component Pattern**: Category-based components (e.g., `Casualwear.jsx`, `Formalshoes.jsx`) that fetch and display products
- **Router**: React Router v7 with protected routes for `/add`, `/checkout`, `/payment`

### Data Flow
1. User logs in → backend returns JWT token stored in localStorage
2. API axios interceptor auto-attaches token to all requests
3. Frontend reads products from backend, stores cart/wishlist in localStorage + Context
4. Checkout flow: gather shipping details → Razorpay payment → create Order

## Development Workflow

### Setup & Installation
```bash
# Backend
cd backend && npm install && npm run seed    # Seed products with seedProducts.js

# Frontend
cd shop && npm install
```

### Running the Application
```bash
# Terminal 1: Backend server (watches for changes with nodemon)
cd backend && npm run dev          # or: npm start for production

# Terminal 2: Frontend dev server with HMR
cd shop && npm run dev             # Runs on http://localhost:5173
```

### Environment Variables
**Backend** (`.env` required):
```
MONGO_URI=<mongodb_connection_string>
JWT_SECRET=<your_secret_key>
PORT=5000
```

**Frontend** (`.env` or `.env.local`):
```
VITE_API_URL=http://localhost:5000  # Backend base URL
```
Firebase config is hardcoded in `src/Firebase.js` (public keys are safe).

### Building
```bash
cd shop && npm run build           # Creates dist/ folder
cd backend && npm start            # Production mode
```

### Code Quality
```bash
cd shop && npm run lint            # ESLint check
```

## Critical Conventions & Gotchas

### Frontend Patterns
- **Cart matching key**: Items matched by `name + size` (not product ID), supporting duplicates with different sizes
- **Price format**: Stored as strings with "₹" prefix (e.g., `"₹999"`), parsed with `.replace('₹', '')` before math
- **Protected routes**: Check `localStorage.getItem('token')` exists; no backend route protection for categories
- **No TypeScript**: Plain JavaScript/JSX; ESLint configured but not strict

### Backend Patterns
- **Response format**: Always JSON with `{ message, ... }` or `{ token, user, ... }`
- **Error handling**: 400 for validation, 401 for auth, 500 for server errors
- **Middleware order**: CORS → JSON parser → routes (see `server.js`)
- **Password reset flow**: Token expires in 15 minutes; reset link contains token (not emailed in dev)
- **No validation schema**: Requests validated inline in controllers (no Joi/Zod)

### API Conventions
- Endpoint paths use kebab-case categories (e.g., `/formal`, `/casual`, `/formalshoes`)
- Product endpoints return objects with `{ _id, name, price, description, image }`
- Auth token must be provided as `Authorization: Bearer <token>` for protected endpoints

### File Organization
- Category components are **not** in a subdirectory (flat in `src/components/`)
- CSS files co-located with components (e.g., `Cart.css` next to `Cart.jsx`)
- Login components isolated in `src/login/` directory
- Utility hooks in root `src/components/` (e.g., `useCartHook.js`)

## Integration Points

### External Services
1. **MongoDB**: Backend requires live connection; local testing uses URI from `.env`
2. **Firebase**: Google OAuth provider hardcoded; public credentials in `src/Firebase.js`
3. **Razorpay**: Payment gateway integration in `src/components/RazorpayPayment.jsx`

### API Endpoints (Commonly Used)
```
POST /api/users/register          { name, email, password }
POST /api/users/login             { email, password } → { token, user }
POST /api/products                { name, price, description, image } [protected]
GET /api/products                 → Product[]
POST /api/orders                  { userId, items[], total, shippingDetails, payment } [protected]
```

## Common Tasks

### Adding a New Product Category
1. Create component in `src/components/CategoryName.jsx` (follow `Casualwear.jsx` pattern)
2. Fetch from `/api/products` using `api.get()`
3. Add route in `App.jsx`
4. Add CSS file for styling (optional)

### Fixing Auth Issues
- Check `localStorage.getItem('token')` exists and is non-null
- Verify backend `.env` has `JWT_SECRET` set
- Test token decode at endpoints protected by `auth` middleware

### Seeding Products
```bash
cd backend && node seedProducts.js   # Populates MongoDB with test data
```

## Notes for AI Agents
- This project prioritizes **simplicity over enterprise patterns** (no validation schemas, minimal error handling)
- **Token persistence**: Frontend relies entirely on localStorage; no session backend
- **No database migrations**: Direct schema usage via Mongoose
- **Component redundancy**: Many category components (30+) follow identical patterns—refactoring opportunity
- **Incomplete error handling**: Network errors may crash components (no fallback UI)
