import React, { createContext, useState, useEffect, useCallback } from 'react';
import { mockApi } from '../services/mockApi';
import { calculateTaxHarvesting } from '../utils/taxCalculator';

export const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [holdings, setHoldings] = useState([]);
  const [capitalGains, setCapitalGains] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedHoldings, setSelectedHoldings] = useState(new Set()); // Unchecked initially
  const [viewAll, setViewAll] = useState(false); // view-all state

  // Fetch initial dashboard records from asynchronous mock API client
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch both APIs in parallel
      const [holdingsData, gainsData] = await Promise.all([
        mockApi.fetchHoldings(),
        mockApi.fetchCapitalGains()
      ]);
      setHoldings(holdingsData);
      setCapitalGains(gainsData);
    } catch (err) {
      setError(err.message || 'An error occurred while loading dashboard metrics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Toggle selection for an individual row
  const handleToggleSelect = useCallback((id) => {
    setSelectedHoldings((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  // Toggle selection for all rows
  const handleSelectAll = useCallback(() => {
    setSelectedHoldings((prev) => {
      const next = new Set();
      // If not all items are selected, select all of them
      const allSelected = holdings.length > 0 && holdings.every((h) => prev.has(h.id));
      if (!allSelected) {
        holdings.forEach((h) => next.add(h.id));
      }
      return next;
    });
  }, [holdings]);

  // Toggle view all / view less table row limit expansion
  const toggleViewAll = useCallback(() => {
    setViewAll((prev) => !prev);
  }, []);

  // Real-time dynamic tax harvesting calculations recomputed instantly on selection change
  const calculations = calculateTaxHarvesting(holdings, selectedHoldings, capitalGains);

  return (
    <DashboardContext.Provider
      value={{
        holdings,
        capitalGains,
        loading,
        error,
        selectedHoldings,
        viewAll,
        calculations,
        handleToggleSelect,
        handleSelectAll,
        toggleViewAll,
        retryFetch: fetchData
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};
