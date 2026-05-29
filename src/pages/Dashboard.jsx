import React from 'react';
import Navbar from '../components/Navbar';
import PageHeader from '../components/PageHeader';
import DisclaimerAccordion from '../components/DisclaimerAccordion';
import SummaryCards from '../components/SummaryCards';
import HoldingsTable from '../components/HoldingsTable';
import SkeletonLoader from '../components/SkeletonLoader';
import ErrorFallback from '../components/ErrorFallback';
import { useDashboard } from '../hooks/useDashboard';

const Dashboard = () => {
  const { loading, error, retryFetch } = useDashboard();

  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <PageHeader />
        
        {loading ? (
          <SkeletonLoader />
        ) : error ? (
          <ErrorFallback message={error} onRetry={retryFetch} />
        ) : (
          <>
            <DisclaimerAccordion />
            <SummaryCards />
            <HoldingsTable />
          </>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
