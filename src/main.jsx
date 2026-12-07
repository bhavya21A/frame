import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import Dashboard from './components/Dashboard.jsx';
import './styles.css';

const isDashboard = window.location.pathname.replace(/\\/$/, '') === '/dashboard';
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>{isDashboard ? <Dashboard /> : <App />}</React.StrictMode>
);