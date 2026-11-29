import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import App from './App.jsx';
import './bridge.css';

/* Classic scripts in index.html are deferred and query the DOM immediately.
   Render synchronously first so they see the exact markup they expect. */
const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  flushSync(() => root.render(<App />));
  window.__TOOLIFY_REACT_ROOT__ = root;
}
