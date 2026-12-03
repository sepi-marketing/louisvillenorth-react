import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import { BASE } from './lib/media.js';
import '@fontsource/dm-serif-display/400.css';
import '@fontsource/dm-serif-display/400-italic.css';
import '@fontsource-variable/figtree/index.css';
import './styles/base.css';
import './styles/components.css';
import './styles/pages.css';

const el = document.getElementById('root');
const app = (
  <React.StrictMode>
    <BrowserRouter basename={BASE || '/'}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Prerendered pages hydrate; the dev server renders from scratch. A host serves 404.html (or a fallback page)
// for unknown URLs, so markup is hydrated only when the route it was rendered for matches the current URL.
const slash = (p) => (p.endsWith('/') ? p : `${p}/`);
const here = slash(BASE && location.pathname.startsWith(BASE) ? location.pathname.slice(BASE.length) || '/' : location.pathname);
if (el.firstElementChild && el.dataset.route === here) hydrateRoot(el, app);
else { el.textContent = ''; createRoot(el).render(app); }
