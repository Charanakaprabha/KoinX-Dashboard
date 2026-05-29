import React from 'react';
import { motion } from 'framer-motion';
import { useDashboard } from '../hooks/useDashboard';
import { formatCurrency } from '../utils/taxCalculator';
import { Sparkles } from 'lucide-react';

const SummaryCards = () => {
  const { calculations } = useDashboard();

  if (!calculations) return null;

  const { pre, after, savings } = calculations;

  return (
    <div className="summary-cards-container">
      {/* 1. Pre Harvesting Card */}
      <motion.div 
        className="dashboard-card summary-card pre-harvest-card"
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
      >
        <h2 className="summary-card-title">Pre Harvesting</h2>
        
        <div className="summary-table">
          <div className="summary-table-header">
            <span className="col-label"></span>
            <span className="col-val">Short-term</span>
            <span className="col-val">Long-term</span>
          </div>
          
          <div className="summary-table-row">
            <span className="col-label text-muted">Profits</span>
            <span className="col-val font-medium">{formatCurrency(pre.shortTerm.profits)}</span>
            <span className="col-val font-medium">{formatCurrency(pre.longTerm.profits)}</span>
          </div>
          
          <div className="summary-table-row">
            <span className="col-label text-muted">Losses</span>
            <span className="col-val font-medium">{formatCurrency(-pre.shortTerm.losses)}</span>
            <span className="col-val font-medium">{formatCurrency(-pre.longTerm.losses)}</span>
          </div>
          
          <div className="summary-table-divider"></div>
          
          <div className="summary-table-row net-row">
            <span className="col-label">Net Capital Gains</span>
            <span className="col-val font-semibold">{formatCurrency(pre.shortTerm.net)}</span>
            <span className="col-val font-semibold">{formatCurrency(pre.longTerm.net)}</span>
          </div>
        </div>
        
        <div className="summary-footer-strip">
          <span className="footer-label">Realised Capital Gains:</span>
          <span className="footer-value">{formatCurrency(pre.realisedGains)}</span>
        </div>
      </motion.div>

      {/* 2. After Harvesting Card */}
      <motion.div 
        className="dashboard-card summary-card after-harvest-card"
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
      >
        <h2 className="summary-card-title text-white">After Harvesting</h2>
        
        <div className="summary-table text-white">
          <div className="summary-table-header text-white-muted">
            <span className="col-label"></span>
            <span className="col-val">Short-term</span>
            <span className="col-val">Long-term</span>
          </div>
          
          <div className="summary-table-row text-white">
            <span className="col-label text-white-muted">Profits</span>
            <span className="col-val font-medium">{formatCurrency(after.shortTerm.profits)}</span>
            <span className="col-val font-medium">{formatCurrency(after.longTerm.profits)}</span>
          </div>
          
          <div className="summary-table-row text-white">
            <span className="col-label text-white-muted">Losses</span>
            <span className="col-val font-medium">{formatCurrency(-after.shortTerm.losses)}</span>
            <span className="col-val font-medium">{formatCurrency(-after.longTerm.losses)}</span>
          </div>
          
          <div className="summary-table-divider white-divider"></div>
          
          <div className="summary-table-row net-row text-white">
            <span className="col-label">Net Capital Gains</span>
            <span className="col-val font-semibold">{formatCurrency(after.shortTerm.net)}</span>
            <span className="col-val font-semibold">{formatCurrency(after.longTerm.net)}</span>
          </div>
        </div>
        
        <div className="summary-footer-strip text-white">
          <span className="footer-label">Effective Capital Gains:</span>
          <span className="footer-value">{formatCurrency(after.effectiveGains)}</span>
        </div>
        
        {savings.show && (
          <div className="savings-banner-strip">
            <Sparkles size={16} className="savings-icon" style={{ color: '#FFFFFF' }} />
            <span className="savings-text">
              You are going to save upto <strong className="savings-amount">{formatCurrency(savings.amount)}</strong>
            </span>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default SummaryCards;
