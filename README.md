# Dushant Sewatkar - Software Developer Portfolio

A sleek, premium, and highly responsive developer portfolio website designed to showcase my B.Tech Computer Science Engineering background, tech stack, and real-world projects.

## 🚀 Live Demo
You can view the deployed website here: **[portfolio-dushant](https://portfolio-dushant.vercel.app)** 

---

## 🛠️ Tech Stack & Architecture

* **Frontend Framework:** React.js (v19) with TypeScript for robust type-safety
* **Styling:** Tailwind CSS (v4) for custom modern aesthetics, glassmorphic panels, and dark-theme controls
* **Build Tool:** Vite (v6) for lightning-fast bundling and Hot Module Replacement (HMR)
* **Icons:** Lucide React for consistent vector iconography
* **Database & Storage:** Cloud Firebase Firestore (for storing contact form submissions securely)
* **Email Notifications:** EmailJS REST API (for sending instant notification alerts directly to my Gmail inbox)

---

## ✨ Key Features

1. **Modern Hero & About Section:** Includes a professional profile layout highlighting education, based location, interest areas, current tech stacks being learned, and spoken languages.
2. **Text-Focused Featured Projects:** Clean, minimalist cards showcasing my real GitHub repositories:
   * **TeleCam:** Consent-first Python Windows webcam automation app with system tray integration, smart network monitoring, and Telegram image delivery.
   * **Aarogya Lekha:** Secure digital health ledger using QR codes.
   * **ChessMaster:** Interactive browser-based chess game.
   * **Traffic Intersection Simulator:** Round-robin intersection flow simulation using Python & Pygame.
3. **Interactive Contact Form:** A fully verified contact form featuring:
   * Input validation and submitting state loader.
   * Direct integration with Cloud Firestore to save messages.
   * Automated email notification through EmailJS sent to Gmail.
   * A custom, glassmorphic toast notification alert indicating success/failure.

---

## ⚙️ Local Development Setup

To run this project locally, follow these steps:

### 1. Clone the repository
```bash
git clone https://github.com/dushant2301/Portfolio-Dushant.git
cd Portfolio-Dushant
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env` file in the root directory (you can copy the structure from `.env.example`) and fill in your Firebase and EmailJS credentials:
```env
# Firebase Configuration
VITE_FIREBASE_API_KEY="your_api_key"
VITE_FIREBASE_AUTH_DOMAIN="your_auth_domain"
VITE_FIREBASE_PROJECT_ID="your_project_id"
VITE_FIREBASE_STORAGE_BUCKET="your_storage_bucket"
VITE_FIREBASE_MESSAGING_SENDER_ID="your_messaging_sender_id"
VITE_FIREBASE_APP_ID="your_app_id"

# EmailJS Configuration
VITE_EMAILJS_SERVICE_ID="your_service_id"
VITE_EMAILJS_TEMPLATE_ID="your_template_id"
VITE_EMAILJS_PUBLIC_KEY="your_public_key"
```

### 4. Run the development server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser to view the site.

---

## 📦 Deployment on Vercel

This repository is optimized for free deployment on **Vercel**:
1. Import the repository `Portfolio-Dushant` from your GitHub account into Vercel.
2. In the project settings, add the environment variables defined in your `.env` file.
3. Click **Deploy**. Vercel will automatically compile the site and redeploy it on every push to the `main` branch.
