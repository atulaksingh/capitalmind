import React, { useState } from 'react';
import Sidebar from './Sidebar';
import HomePage from '../pages/HomePage';
import PortfoliosPage from '../pages/PortfoliosPage';
import ExperimentalsPage from '../pages/ExperimentalsPage';
import SlackArchivesPage from '../pages/SlackArchivesPage';
import ReferPage from '../pages/ReferPage';
import GiftPage from '../pages/GiftPage';
import AccountPage from '../pages/AccountPage';

const CapitalmindLayout = () => {
  const [activeTab, setActiveTab] = useState('home');

  const renderPage = () => {
    switch (activeTab) {
      case 'home': return <HomePage />;
      case 'portfolios': return <PortfoliosPage />;
      case 'experimentals': return <ExperimentalsPage />;
      case 'slack': return <SlackArchivesPage />;
      case 'refer': return <ReferPage />;
      case 'gift': return <GiftPage />;
      case 'account': return <AccountPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 overflow-auto">
        <div className="max-w-6xl mx-auto p-8">{renderPage()}</div>
      </div>
    </div>
  );
};

export default CapitalmindLayout;
