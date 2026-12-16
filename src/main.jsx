// main.jsx — Punto de entrada con fuentes CSP-strict, MotionConfig y ErrorBoundary raíz
import React from 'react';
import ReactDOM from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import App from './App.jsx';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import './styles/index.css';

const GOOGLE_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';

// Carga asíncrona sin handlers inline para respetar Content-Security-Policy estricta
if (typeof document !== 'undefined') {
  const existing = document.head.querySelector(
    `link[rel="stylesheet"][href="${GOOGLE_FONTS_HREF}"]`
  );
  if (!existing) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = GOOGLE_FONTS_HREF;
    document.head.appendChild(link);
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </ErrorBoundary>
  </React.StrictMode>
);
