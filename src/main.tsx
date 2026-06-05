import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { SitePreferencesProvider } from './context/SitePreferences';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SitePreferencesProvider>
      <App />
    </SitePreferencesProvider>
  </StrictMode>,
);
