import React from 'react';
import { Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDashboard } from '../hooks/useDashboard';
import HoldingsRow from './HoldingsRow';

const HoldingsTable = () => {
  const {
    holdings,
    selectedHoldings,
    viewAll,
    handleToggleSelect,
    handleSelectAll,
    toggleViewAll
  } = useDashboard();

  const allSelected = holdings.length > 0 && holdings.every(h => selectedHoldings.has(h.id));
  const someSelected = holdings.some(h => selectedHoldings.has(h.id)) && !allSelected;

  // Limit display to 5 rows initially, show all when viewAll is expanded
  const displayedHoldings = viewAll ? holdings : holdings.slice(0, 5);

  return (
    <div className="dashboard-card holdings-card" aria-label="Crypto holdings dynamic calculator table">
      <div className="holdings-card-header">
        <h2 className="holdings-title">Holdings</h2>
      </div>

      <div className="table-responsive-wrapper">
        <table className="holdings-table">
          <thead>
            <tr>
              {/* Header Checkbox (Keyboard accessible) */}
              <th className="col-checkbox">
                <div 
                  className={`custom-checkbox-wrapper ${allSelected ? 'checked' : ''} ${someSelected ? 'indeterminate' : ''}`}
                  onClick={handleSelectAll}
                  tabIndex={0}
                  role="checkbox"
                  aria-checked={allSelected ? "true" : someSelected ? "mixed" : "false"}
                  aria-label="Select or deselect all assets"
                  onKeyDown={(e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                      e.preventDefault();
                      handleSelectAll();
                    }
                  }}
                >
                  <input 
                    type="checkbox" 
                    checked={allSelected}
                    onChange={handleSelectAll}
                    className="hidden-checkbox"
                    tabIndex={-1}
                    aria-hidden="true"
                  />
                  <motion.div 
                    className="checkbox-box"
                    animate={{ 
                      backgroundColor: allSelected || someSelected ? 'var(--color-primary-blue)' : 'transparent',
                      borderColor: allSelected || someSelected ? 'var(--color-primary-blue)' : 'var(--text-secondary)'
                    }}
                    transition={{ duration: 0.12 }}
                  >
                    {allSelected && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.08 }}
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <Check size={11} strokeWidth={3} className="checkmark-icon" style={{ color: 'white' }} />
                      </motion.div>
                    )}
                    {someSelected && (
                      <div className="checkbox-indeterminate-line" />
                    )}
                  </motion.div>
                </div>
              </th>
              <th className="align-left sticky-col">Asset</th>
              <th className="align-left">
                <div className="th-stacked">
                  <span>Holdings</span>
                  <span className="th-subtext">Current Market Rate</span>
                </div>
              </th>
              <th className="align-left">Total Current Value</th>
              <th className="align-left">Short-term</th>
              <th className="align-left">Long-Term</th>
              <th className="align-left">Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {displayedHoldings.map((asset) => (
                <HoldingsRow 
                  key={asset.id} 
                  asset={asset} 
                  isSelected={selectedHoldings.has(asset.id)}
                  onToggleSelect={handleToggleSelect} 
                />
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {holdings.length > 5 && (
        <div className="holdings-card-footer">
          <button 
            onClick={toggleViewAll} 
            className="view-all-link-btn" 
            aria-label={viewAll ? "Collapse table to view less rows" : "Expand table to view all holding rows"}
          >
            {viewAll ? 'View less' : 'View all'}
            <span className="link-underline"></span>
          </button>
        </div>
      )}
    </div>
  );
};

export default HoldingsTable;
