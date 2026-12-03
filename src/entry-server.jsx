import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App.jsx';
import { BASE } from './lib/media.js';

export { routes } from './routes.js';
export { BASE };

// `path` is a route path without the base, e.g. '/amenities/'.
export function render(path) {
  return renderToString(
    <StaticRouter basename={BASE || '/'} location={BASE + path}>
      <App />
    </StaticRouter>
  );
}
