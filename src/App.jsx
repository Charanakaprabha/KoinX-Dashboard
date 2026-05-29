import React from 'react';
import { DashboardProvider } from './context/DashboardContext';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  return (
    <DashboardProvider>
      <Dashboard />
    </DashboardProvider>
  );
}

export default App;
