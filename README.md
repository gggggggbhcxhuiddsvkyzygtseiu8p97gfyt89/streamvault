# 🎬 StreamVault

A full-featured Netflix-style streaming platform built with **React + Vite**.

## ✨ Features

- 🎠 Auto-playing hero carousel with 5 featured titles
- 🎴 Hover-to-preview movie cards with actions
- 🔍 Live search with instant dropdown results
- 📋 Persistent watchlist (localStorage)
- ▶️ Interactive video player with progress tracking
- 📂 Browse page with genre filters + sort
- 👤 Profile page with subscription plans
- 📱 Fully responsive (mobile-friendly)
- 🚀 Zero external UI libraries — pure CSS modules

---

## 🚀 Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 🌐 Deploy to GitHub Pages

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/YOUR_USERNAME/streamvault.git
git push -u origin main
```

### 2. Install gh-pages
```bash
npm install --save-dev gh-pages
```

### 3. Add to `package.json`
```json
"homepage": "https://YOUR_USERNAME.github.io/streamvault",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

### 4. Update `vite.config.js`
```js
export default defineConfig({
  plugins: [react()],
  base: '/streamvault/',   // ← your repo name
})
```

### 5. Deploy
```bash
npm run deploy
```

Your site is live at `https://YOUR_USERNAME.github.io/streamvault` 🎉

---

## 🌐 Deploy to Netlify (Easiest)

1. Push repo to GitHub
2. Go to [netlify.com](https://netlify.com) → New site from Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click Deploy — done!

---

## 🌐 Deploy to Vercel

```bash
npm install -g vercel
vercel
```

---

## 📁 Project Structure

```
streamvault/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / .module.css
│   │   ├── Hero.jsx / .module.css
│   │   ├── MovieCard.jsx / .module.css
│   │   ├── MovieRow.jsx / .module.css
│   │   └── Footer.jsx / .module.css
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Browse.jsx
│   │   ├── Watch.jsx
│   │   ├── MyList.jsx
│   │   ├── SearchResults.jsx
│   │   └── Profile.jsx
│   ├── data/
│   │   └── movies.js
│   ├── hooks/
│   │   └── index.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## 🛠 Tech Stack

- **React 18** — UI framework
- **React Router v6** — client-side routing
- **Vite** — build tool
- **CSS Modules** — scoped styling, zero runtime

---

## 🔌 Connect Real Data

To use real movie data, swap `src/data/movies.js` with calls to:
- [TMDB API](https://www.themoviedb.org/documentation/api)
- [OMDB API](https://www.omdbapi.com/)

---

MIT License
