import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import CryptoIcon from './CryptoIcon';

const HoldingsRow = ({ asset, isSelected, onToggleSelect }) => {
  // Format total value to dollar currency format
  const formatTotalValue = (val) => {
    return `$ ${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  // Render colored gains/losses figures
  const renderProfitLoss = (val, qty) => {
    const isNeg = val < 0;
    const sign = isNeg ? '-' : '+';
    const absVal = Math.abs(val).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    
    return (
      <div className="profit-loss-cell">
        <span className={isNeg ? 'value-red' : 'value-green'}>
          {sign}${absVal}
        </span>
        <span className="profit-loss-qty text-muted">
          {qty.toLocaleString(undefined, { maximumFractionDigits: 3 })} {asset.symbol}
        </span>
      </div>
    );
  };

  return (
    <motion.tr
      className={`holdings-table-row ${isSelected ? 'row-selected' : ''}`}
      whileHover={{ backgroundColor: 'var(--bg-row-hover)' }}
      transition={{ duration: 0.1 }}
      onClick={() => onToggleSelect(asset.id)}
      style={{ cursor: 'pointer' }}
    >
      {/* 1. Checkbox Column (Keyboard accessible) */}
      <td className="col-checkbox" onClick={(e) => e.stopPropagation()}>
        <div 
          className={`custom-checkbox-wrapper ${isSelected ? 'checked' : ''}`}
          onClick={() => onToggleSelect(asset.id)}
          tabIndex={0}
          role="checkbox"
          aria-checked={isSelected}
          aria-label={`Select ${asset.name} holding`}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              onToggleSelect(asset.id);
            }
          }}
        >
          <input 
            type="checkbox" 
            checked={isSelected}
            onChange={() => onToggleSelect(asset.id)}
            className="hidden-checkbox"
            tabIndex={-1}
            aria-hidden="true"
          />
          <motion.div 
            className="checkbox-box"
            animate={{ 
              backgroundColor: isSelected ? 'var(--color-primary-blue)' : 'transparent',
              borderColor: isSelected ? 'var(--color-primary-blue)' : 'var(--text-secondary)'
            }}
            transition={{ duration: 0.12 }}
          >
            {isSelected && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.08 }}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <Check size={11} strokeWidth={3} className="checkmark-icon" style={{ color: 'white' }} />
              </motion.div>
            )}
          </motion.div>
        </div>
      </td>

      {/* 2. Asset Column (Sticky) */}
      <td className="col-asset sticky-col">
        <div className="asset-info-cell">
          <CryptoIcon symbol={asset.symbol} size={32} />
          <div className="asset-details">
            <span className="asset-name">{asset.name}</span>
            <span className="asset-ticker">{asset.symbol}</span>
          </div>
        </div>
      </td>

      {/* 3. Holdings Column */}
      <td className="col-holdings">
        <div className="holdings-cell">
          <span className="holdings-qty">{asset.holdingsQty.toLocaleString()} {asset.symbol}</span>
          <span className="holdings-rate text-muted">$ {asset.marketRate.toLocaleString()}/{asset.symbol}</span>
        </div>
      </td>

      {/* 4. Total Current Value */}
      <td className="col-total-value">
        <span className="total-value-text">{formatTotalValue(asset.totalValue)}</span>
      </td>

      {/* 5. Short-term */}
      <td className="col-short-term">
        {renderProfitLoss(asset.shortTerm.value, asset.shortTerm.qty)}
      </td>

      {/* 6. Long-Term */}
      <td className="col-long-term">
        {renderProfitLoss(asset.longTerm.value, asset.longTerm.qty)}
      </td>

      {/* 7. Amount to Sell (Populated only when checked) */}
      <td className="col-amount-to-sell">
        <span className={`amount-to-sell-text ${isSelected ? 'sell-active' : ''}`}>
          {isSelected ? `${asset.holdingsQty.toLocaleString()} ${asset.symbol}` : '-'}
        </span>
      </td>
    </motion.tr>
  );
};

export default HoldingsRow;
