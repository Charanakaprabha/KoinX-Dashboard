import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info } from 'lucide-react';

const PageHeader = () => {
  const [visible, setVisible] = useState(false);
  const tooltipRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (tooltipRef.current && !tooltipRef.current.contains(event.target)) {
        setVisible(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const toggleTooltip = (e) => {
    e.preventDefault();
    setVisible(!visible);
  };

  return (
    <div className="page-header-container">
      <h1 className="page-title">Tax Harvesting</h1>
      <div 
        className="how-it-works-wrapper"
        ref={tooltipRef}
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
      >
        <a 
          href="#" 
          className="how-it-works-link"
          onClick={toggleTooltip}
        >
          How it works?
          <span className="link-underline"></span>
        </a>
        
        <AnimatePresence>
          {visible && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="how-it-works-tooltip-card"
            >
              <div className="tooltip-arrow-up" />
              <div className="tooltip-inner-content">
                <div className="tooltip-info-icon-container">
                  <Info size={18} fill="#2563EB" color="#FFFFFF" className="tooltip-info-svg" />
                </div>
                <div className="tooltip-text-content">
                  <p>Tax loss harvesting allows you to sell crypto at a loss to offset capital gains taxes.</p>
                  <p>You can reinvest the proceeds back into similar assets to maintain your exposure.</p>
                  <p>This strategy minimizes your net taxable gains and reduces your overall tax liability. <a href="#" className="tooltip-know-more">Know More</a></p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default PageHeader;
