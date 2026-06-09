# Premium Cinematic Developer Portfolio Website - Sneha S

An ultra-premium, high-end, cinematic, fully responsive personal developer portfolio website for Sneha S (Cloud Computing Enthusiast, AI/ML Learner, Python Developer, Freelancer, Web Developer). Built with React, Tailwind CSS, Framer Motion, and high-performance HTML5 canvas waves/node networks.

---

## 📁 Project Folder Structure

```
sneha-portfolio/
├── index.html                   # Entry HTML (custom typography loaded via Google Fonts)
├── package.json                 # Scripts and package definitions
├── postcss.config.js            # PostCSS configuration for Tailwind integration
├── tailwind.config.js           # Tailwind utility customization (colors, fonts, keyframes)
├── vite.config.js               # Vite configurations for React
├── README.md                    # This developer guide
├── src/
│   ├── main.jsx                 # Client entry bootstrap
│   ├── index.css                # Styling rules (scrollbar, glowing text, core animations)
│   ├── App.jsx                  # Main orchestrator (Theme toggles, layout coordinates)
│   ├── assets/
│   │   └── logo.svg             # Glowing abstract S branding logo
│   └── components/
│       ├── CustomCursor.jsx     # No-lag 5px glowing cursor dot + ring cursor trail
│       ├── WavyBackground.jsx   # 60FPS 7 rolling waves & interactive node network canvas
│       ├── LoadingScreen.jsx    # Cinematic preloader progress meter (1.5s timer)
│       ├── MarqueeTicker.jsx    # Infinite scrolling text ribbon at top viewport
│       ├── Navbar.jsx           # Floating glassmorphic navbar with indicator line
│       ├── Hero.jsx             # Typing skills rotate, social connects, interactive HUD core
│       ├── About.jsx            # Biography metrics and college timeline
│       ├── Skills.jsx           # Categorized technology stacks with progress charts
│       ├── Projects.jsx         # 3D tilting project cards (mouse coordinate followers)
│       ├── Experience.jsx       # Machine learning internship milestones timeline
│       ├── Certifications.jsx  # Grid of badges + credential details popup modal
│       ├── Hackathons.jsx       # rapid prototyping teamwork achievements
│       ├── Leetcode.jsx         # IDE visual code mock + DSA statistics
│       ├── ContentCreator.jsx   # Logic LaunchPoint stats panel (YouTube/Instagram)
│       ├── Contact.jsx          # Validation form with confetti celebrations
│       └── Footer.jsx           # Copy logs & float Back-To-Top trigger
```

---

## 🚀 Setup & Installation

### 1. Prerequisites
Make sure you have **Node.js (v18+)** and **npm** installed.

### 2. Quick Start
In your terminal, navigate to the project directory and run:

```bash
# Install all required npm packages
npm install

# Start the local development server
npm run dev
```

The app will run locally at `http://localhost:5173`. Open this URL in your browser to view the cinematic loading screen and interact with the portfolio!

---

## 📦 Installed Packages & Dependencies

Below are the libraries installed to drive the aesthetics and animations:

- **framer-motion**: Drives timeline reveals, page entry animations, and preloader slides.
- **lucide-react**: Clean, modern icon vector library.
- **react-icons**: Supplementary tech branding icons.
- **canvas-confetti**: Handles the particle explosion when contact messages send.
- **tailwindcss**, **postcss**, **autoprefixer**: Utility first styles & layouts.

---

## 🛠️ EmailJS Integration Guide

To connect the contact form to your personal email inbox:

1. Create a free account at [EmailJS](https://www.emailjs.com/).
2. Add an email service (e.g., Gmail) and note down your **Service ID**.
3. Create an email template (e.g., with fields `{{name}}`, `{{email}}`, and `{{message}}`) and note your **Template ID**.
4. Retrieve your **Public Key** from the Account settings page.
5. Setup a `.env` file in the root of the project:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id_here
   VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
   VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
   ```
6. In `src/components/Contact.jsx`, import emailjs and replace the submit placeholder:
   ```javascript
   import emailjs from '@emailjs/browser';
   
   // inside handleFormSubmit:
   emailjs.send(
     import.meta.env.VITE_EMAILJS_SERVICE_ID,
     import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
     {
       name: formData.name,
       email: formData.email,
       message: formData.message,
     },
     import.meta.env.VITE_EMAILJS_PUBLIC_KEY
   ).then(() => {
     setStatus('success');
   });
   ```

---

## ☁️ Vercel Deployment Instructions

Deploying the Vite portfolio to Vercel is free and takes less than a minute:

1. Install Vercel CLI: `npm install -g vercel` or log in on [vercel.com](https://vercel.com).
2. Push your project folder to **GitHub**.
3. Import the GitHub repository inside the Vercel Dashboard.
4. Keep the default build configurations:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. In the **Environment Variables** section, add your EmailJS credentials (if configured).
6. Click **Deploy**. Your site will be live on a secure custom domain (`snehaporta-*.vercel.app`)!
