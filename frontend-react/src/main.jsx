import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './app/App';
import { AuthProvider } from './app/AuthContext';
import { ToastProvider } from './components/ui/ToastProvider';
import CargaDemo from './components/demo/CargaDemo';
import { DEMO_ACTIVA } from './lib/cuentasDemo';
import './index.css';

const app = (
  <BrowserRouter>
    <AuthProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </AuthProvider>
  </BrowserRouter>
);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>{DEMO_ACTIVA ? <CargaDemo>{app}</CargaDemo> : app}</React.StrictMode>,
);
