import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/app/App';
import { GoogleAuthProvider } from '@/features/google-sync';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GoogleAuthProvider>
      <App />
    </GoogleAuthProvider>
  </React.StrictMode>
);
