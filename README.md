# Modern Developer Portfolio

A professional, responsive, and high-performance portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## 🚀 Features

- **Modern UI/UX**: Clean glassmorphism design with a SaaS landing page aesthetic.
- **Responsive**: Fully optimized for mobile, tablet, and desktop.
- **Dark Mode**: Smooth transition between light and dark themes.
- **Animations**: Subtle entry and hover effects using Framer Motion.
- **Typing Effect**: Dynamic hero section highlighting specializations.
- **Project Cards**: Detailed view of work with live and source links.
- **Certificates**: Grid layout with a built-in modal preview.
- **Contact Form**: Professional layout ready for backend integration.
- **SEO Optimized**: Meta tags and structured headings for better search visibility.

## 🛠️ Tech Stack

- **Framework**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Text Effects**: [React Simple Typewriter](https://www.npmjs.com/package/react-simple-typewriter)

## 📦 Getting Started

### Prerequisites

- Node.js (v18.0 or higher)
- npm or yarn

### Installation

1. Clone the repository (or extract the files).
2. Navigate to the project directory:
   ```bash
   cd portfolio
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

To start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:5173`.

### Building for Production

To create an optimized build:
```bash
npm run build
```
The output will be in the `dist` folder.

## ☁️ Deployment on Vercel

This project is optimized for [Vercel](https://vercel.com/).

### Option 1: Vercel Dashboard (Recommended)

1. Push your code to a GitHub/GitLab/Bitbucket repository.
2. Import the project in the Vercel Dashboard.
3. Vercel will automatically detect Vite settings.
4. Click **Deploy**.

### Option 2: Vercel CLI

```bash
npm install -g vercel
vercel
```

## 📝 Customization

- **Profile Details**: Update `src/components/Hero.jsx` and `src/components/About.jsx` with your name and info.
- **Projects**: Modify the `projects` array in `src/components/Projects.jsx`.
- **Certificates**: Add/Remove certificates in `src/components/Certificates.jsx` and update images in `src/assets`.
- **Theme Colors**: Customize primary colors in `tailwind.config.js`.

---
Built with ❤️ by Vince
