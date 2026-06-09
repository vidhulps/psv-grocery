# PSV Grocery – AI-Powered Grocery E-Commerce

A full-stack, production-ready grocery website with AI assistant, Tamil/English support, Firebase, and Razorpay payment.

---

## Project Structure

```
psv-grocery/
├── frontend/        # React + Vite customer-facing website
├── backend/         # Node.js + Express API server
└── admin/           # React + Vite admin dashboard
```

---

## Quick Start

### 1. Frontend

```bash
cd frontend
npm install
npm run dev
# Opens at http://localhost:5173
```

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
# Fill in your .env values
node server.js
# Runs at http://localhost:5000
```

### 3. Admin Panel

```bash
cd admin
npm install
npm run dev
# Opens at http://localhost:5174

# Admin credentials:
# Username: 0211v
# Password: vidhul
```

---

## Environment Variables (backend/.env)

```
PORT=5000
JWT_SECRET=your_jwt_secret_here
RAZORPAY_KEY_ID=rzp_test_SrGKeF6XBEGq0z
RAZORPAY_KEY_SECRET=0juQS8hhkgC2rbHYRODlxWuI
FIREBASE_PROJECT_ID=software-web-32ca2
FIREBASE_CLIENT_EMAIL=your_service_account_email
FIREBASE_PRIVATE_KEY=your_private_key
```

---

## Features

### Customer Website
- Home, Products, Product Detail, Cart, Checkout, Orders pages
- AI Grocery Assistant (Tamil + English)
- OCR image upload (Tesseract.js)
- Voice input (Web Speech API)
- Razorpay payment gateway
- Firebase Auth (login/register)
- Wishlist, Coupon system
- Fully responsive (mobile/tablet/desktop)

### AI Features
- Upload handwritten grocery list image → OCR detects items
- Tamil and English list detection
- Asks for missing weight/quantity
- Auto-adds to cart with price breakdown

### Admin Panel (http://localhost:5174)
- Login: username `0211v`, password `vidhul`
- Dashboard with sales stats
- Add/Edit/Delete products
- Upload product images
- Manage orders & categories

### Payment
- Razorpay Test Key: `rzp_test_SrGKeF6XBEGq0z`
- Use test card: 4111 1111 1111 1111, any future expiry, any CVV

### Coupon Codes (for testing)
- `SAVE10` – 10% off
- `FRESH20` – 20% off
- `PSV15` – 15% off

---

## Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, Zustand, i18next
- **Backend**: Node.js, Express, Firebase Admin SDK
- **Database**: Firebase Firestore
- **Auth**: Firebase Auth + JWT
- **Payment**: Razorpay
- **OCR**: Tesseract.js (Tamil + English)
- **Voice**: Web Speech API

---

## Firebase Setup
The Firebase config is already embedded in `frontend/src/firebase.js`.
For backend, download a service account key from Firebase Console → Project Settings → Service Accounts and set the values in `.env`.

---

## Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend && npm run build
# Deploy the dist/ folder
```

### Backend (Railway/Render)
```bash
cd backend
# Set environment variables in your hosting provider
# Start command: node server.js
```

### Admin (Vercel)
```bash
cd admin && npm run build
# Deploy the dist/ folder
```
