import React, { useState } from 'react';
import './App.css';
import LandingPage from './pages/LandingPage';
import CreateSpacePage from './pages/CreateSpacePage';
import JoinSpacePage from './pages/JoinSpacePage';
import ChatPage from './pages/ChatPage';
import WatchSpacePage from './pages/WatchSpacePage';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [spaceData, setSpaceData] = useState(null);

  const handleNavigate = (page, data = null) => {
    setCurrentPage(page);
    if (data) {
      setSpaceData(data);
    }
  };

  return (
    <div className="App">
      {currentPage === 'landing' && (
        <LandingPage onNavigate={handleNavigate} />
      )}
      {currentPage === 'create' && (
        <CreateSpacePage onNavigate={handleNavigate} />
      )}
      {currentPage === 'join' && (
        <JoinSpacePage onNavigate={handleNavigate} />
      )}
      {currentPage === 'chat' && (
        <ChatPage spaceData={spaceData} onNavigate={handleNavigate} />
      )}
      {currentPage === 'watch' && (
        <WatchSpacePage onNavigate={handleNavigate} />
      )}
    </div>
  );
}

export default App;

