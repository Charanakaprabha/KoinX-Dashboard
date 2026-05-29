import React from 'react';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Left Side: Brand Logo */}
        <div className="navbar-logo" aria-label="KoinX Logo">
          <img src="/Logo.png" alt="KoinX Logo" style={{ height: '26px', width: 'auto', display: 'block' }} />
        </div>

        {/* Right Side: Global Theme Toggle */}
        <div className="navbar-desktop-actions">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
