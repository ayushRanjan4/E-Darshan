# DarshanEase MERN Application

This repository contains a full-stack MERN (MongoDB, Express, React, Node.js) application for temple darshan slot booking and management. It includes a backend API and a React frontend.

## 📁 Project Structure

- `backend/` – Express API server with models, controllers, routes, and middleware.
- `frontend/` – React client application with services, components, and pages.

## 🚀 Setup Instructions (Windows 11)

Follow these steps to build and run the project locally.

### 1. Prerequisites

- **Node.js** (v16 or later) and **npm**
- **MongoDB** (local installation or Atlas URI)
- Git (to clone repository if not already)

### 2. Clone or Copy the Repository

```powershell
# if you have a remote repo
git clone <your-repo-url> darshan-ease
cd darshan-ease
```

> If you already have the code in `f:\javaproject\E-Darshan`, simply open that folder in VS Code.

### 3. Backend Setup

1. Open a terminal and navigate to the backend folder:
   ```powershell
   cd backend
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Copy the example environment file and configure values:
   ```powershell
   copy .env.example .env
   ```
   Fill in `MONGODB_URI`, `JWT_SECRET`, etc.
4. Start the backend server (development mode):
   ```powershell
   npm run dev
   ```
   The API will listen on http://localhost:5000 by default.

### 4. Frontend Setup

1. Open a new terminal and change to the frontend folder:
   ```powershell
   cd frontend
   ```
2. Install React dependencies:
   ```powershell
   npm install
   ```
3. Ensure `.env` file points to the backend API (it already does):
   ```text
   REACT_APP_API_URL=http://localhost:5000/api
   ```
4. Start the React development server:
   ```powershell
   npm start
   ```
   The UI will open in your browser at http://localhost:3000.

### 5. Adding Spiritual Theming and Modern UI

- A basic theme is provided at `frontend/src/styles/theme.js` using saffron and purple colors.
- Hero images and template backgrounds are located under `frontend/public/images` – replace the placeholder files with high‑quality spiritual photographs or vector art (temples, mandalas, deities, lamps, etc.).
- Use the `<Hero />` component (see `frontend/src/components/Hero.js`) as a starting point for a full‑width banner.
- Typography is set to Roboto/Montserrat; swap in any fonts that convey tradition (e.g. Poppins, Hind).
- MUI components make responsive layouts trivial; use Cards, Grid, and Lists for temple/slot displays.
- Use react‑toastify for notifications (already installed).
- Add animations (e.g. `framer-motion`, CSS transitions) for a modern feel.

The goal is to achieve an "MNC‑level" polished UI while retaining a temple‑centric, spiritual aesthetic.

You can further customize colors, typography, and spacing by editing the theme file and global CSS.

### 6. Development Tips

- Build pages under `frontend/src/pages` and reusable components in `frontend/src/components`.
- Keep service functions in `frontend/src/services` to centralize API calls.
- Use React context or Redux for global state (auth, cart, settings).
- Validate inputs with libraries like `formik` and `yup`.
- Protect routes based on user roles (USER, ADMIN, ORGANIZER).

### 7. Production Build

When ready for deployment:

```powershell
cd frontend
npm run build
```

Serve the static files via a web server or configure the Express backend to serve the `build` folder.

### 8. Next Steps

- Integrate a payment gateway (Stripe, Razorpay, etc.)
- Add email/SMS notifications
- Implement real‑time features with WebSockets
- Deploy to a cloud provider (Heroku, Azure, AWS)

---

> With the scaffold in place, continue fleshing out controllers, routes, and components. Insert spiritual imagery and modern UI elements as you build, aiming for an MNC‑level polished experience.
