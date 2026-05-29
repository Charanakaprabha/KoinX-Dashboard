import { useContext } from 'react';
import { DashboardContext } from '../context/DashboardContext';

/**
 * Custom hook to easily consume the Centralized DashboardContext.
 * Ensures the consumer is mounted within a DashboardProvider.
 */
export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};
