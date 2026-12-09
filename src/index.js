import 'react-app-polyfill/ie9';
import 'core-js/features/array/includes';
import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')).render(<App />);

if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(new URL('../public/service-worker.js', import.meta.url), { type: 'module' })
      .catch(error => console.error('Could not enable offline access:', error));
  });
}
