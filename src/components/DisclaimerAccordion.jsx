import React, { useState } from 'react';
import { Info, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Tooltip from './Tooltip';

const DisclaimerAccordion = () => {
  // Collapsed by default as per the user request
  const [isOpen, setIsOpen] = useState(false);

  const tooltipText = (
    <span>
      Lorem ipsum dolor sit amet consectetur. Euismod id posuere nibh semper mattis scelerisque tellus. Vel mattis diam duis morbi tellus dui consectetur.{' '}
      <a href="#" className="tooltip-link">
        Know More
      </a>
    </span>
  );

  const disclaimers = [
    "Tax-loss harvesting is currently not allowed under Indian tax regulations. Please consult your tax advisor before making any decisions.",
    "Tax harvesting does not apply to derivatives or futures. These are handled separately as business income under tax rules.",
    "Price and market value data is fetched from Coingecko, not from individual exchanges. As a result, values may slightly differ from the ones on your exchange.",
    "Some countries do not have a short-term / long-term bifurcation. For now, we are calculating everything as long-term.",
    "Only realized losses are considered for harvesting. Unrealized losses in held assets are not counted."
  ];

  return (
    <div className="disclaimer-accordion-card" aria-label="Disclaimer accordion wrapper">
      {/* Header Row */}
      <button 
        className="accordion-header" 
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="disclaimer-accordion-panel"
      >
        <div className="accordion-header-left">
          <Tooltip content={tooltipText}>
            <div className="info-icon-wrapper" onClick={(e) => e.stopPropagation()} tabIndex={0} aria-label="regulatory info tooltip trigger">
              <Info size={18} className="info-icon" />
            </div>
          </Tooltip>
          <span className="accordion-title">Important Notes & Disclaimers</span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="chevron-wrapper"
        >
          <ChevronDown size={18} className="chevron-icon" />
        </motion.div>
      </button>

      {/* Expanded List with Framer Motion */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id="disclaimer-accordion-panel"
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div className="accordion-content">
              <ul className="disclaimer-list">
                {disclaimers.map((item, idx) => (
                  <li key={idx} className="disclaimer-item">
                    <span className="bullet-point">•</span>
                    <span className="disclaimer-text">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DisclaimerAccordion;
