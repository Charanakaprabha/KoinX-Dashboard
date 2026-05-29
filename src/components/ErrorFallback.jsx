import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

const ErrorFallback = ({ message, onRetry }) => {
  return (
    <div className="error-fallback-container">
      <div className="error-fallback-card">
        <div className="error-icon-wrapper">
          <AlertTriangle size={48} className="error-triangle-icon" />
        </div>
        <h2 className="error-fallback-title">Unable to Load Tax Records</h2>
        <p className="error-fallback-message">{message || 'We encountered a connection issue while fetching your dashboard data.'}</p>
        <button 
          onClick={onRetry} 
          className="error-retry-btn"
          aria-label="Retry loading data"
        >
          <RefreshCw size={16} className="retry-spin-icon" />
          Retry Connection
        </button>
      </div>
    </div>
  );
};

export default ErrorFallback;
