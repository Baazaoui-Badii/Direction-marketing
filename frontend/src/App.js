// src/App.js
import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { SocketProvider } from './context/SocketContext';
import { NotificationProvider } from './context/NotificationContext';
import MarketingDashboard from './components/marketing/Dashboard/MarketingDashboard';
import NotificationCenter from './components/common/NotificationCenter/NotificationCenter';
import './App.css';

function App() {
  return (
    <SocketProvider>
      <NotificationProvider>
        <div className="App">
          <div className="app-header">
            <h1>Direction Marketing</h1>
            <NotificationCenter />
          </div>
          <MarketingDashboard />
          <ToastContainer />
        </div>
      </NotificationProvider>
    </SocketProvider>
  );
}

export default App;