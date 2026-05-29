import React from 'react';

const SkeletonLoader = () => {
  return (
    <div className="skeleton-container">
      {/* 1. Accordion Skeleton */}
      <div className="skeleton-card skeleton-accordion">
        <div className="skeleton-bar skeleton-bar-full"></div>
      </div>

      {/* 2. Summary Cards Skeleton */}
      <div className="skeleton-grid">
        <div className="skeleton-card skeleton-summary">
          <div className="skeleton-bar skeleton-title"></div>
          <div className="skeleton-lines">
            <div className="skeleton-line-row">
              <div className="skeleton-bar skeleton-w-small"></div>
              <div className="skeleton-bar skeleton-w-med"></div>
              <div className="skeleton-bar skeleton-w-med"></div>
            </div>
            <div className="skeleton-line-row">
              <div className="skeleton-bar skeleton-w-small"></div>
              <div className="skeleton-bar skeleton-w-med"></div>
              <div className="skeleton-bar skeleton-w-med"></div>
            </div>
            <div className="skeleton-line-row">
              <div className="skeleton-bar skeleton-w-small"></div>
              <div className="skeleton-bar skeleton-w-med"></div>
              <div className="skeleton-bar skeleton-w-med"></div>
            </div>
          </div>
          <div className="skeleton-footer">
            <div className="skeleton-bar skeleton-w-large"></div>
          </div>
        </div>

        <div className="skeleton-card skeleton-summary">
          <div className="skeleton-bar skeleton-title"></div>
          <div className="skeleton-lines">
            <div className="skeleton-line-row">
              <div className="skeleton-bar skeleton-w-small"></div>
              <div className="skeleton-bar skeleton-w-med"></div>
              <div className="skeleton-bar skeleton-w-med"></div>
            </div>
            <div className="skeleton-line-row">
              <div className="skeleton-bar skeleton-w-small"></div>
              <div className="skeleton-bar skeleton-w-med"></div>
              <div className="skeleton-bar skeleton-w-med"></div>
            </div>
            <div className="skeleton-line-row">
              <div className="skeleton-bar skeleton-w-small"></div>
              <div className="skeleton-bar skeleton-w-med"></div>
              <div className="skeleton-bar skeleton-w-med"></div>
            </div>
          </div>
          <div className="skeleton-footer">
            <div className="skeleton-bar skeleton-w-large"></div>
          </div>
        </div>
      </div>

      {/* 3. Table Skeleton */}
      <div className="skeleton-card skeleton-table-container">
        <div className="skeleton-table-header">
          <div className="skeleton-bar skeleton-title"></div>
        </div>
        <div className="skeleton-table">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton-table-row">
              <div className="skeleton-circle"></div>
              <div className="skeleton-bar skeleton-w-small"></div>
              <div className="skeleton-bar skeleton-w-med"></div>
              <div className="skeleton-bar skeleton-w-large"></div>
              <div className="skeleton-bar skeleton-w-med"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkeletonLoader;
