import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TOOLS } from './constants';
import { ToolId, ProfileId } from './types';
import AuthPage from './components/AuthPage';
import UpgradeModal from './components/UpgradeModal';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isPro, setIsPro] = useState(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [activeTool, setActiveTool] = useState<ToolId>('summarizer');
  const [activeProfile, setActiveProfile] = useState<ProfileId>('lawyer');

  const loadUserStatus = () => {
    const loggedInUserEmail = localStorage.getItem('loggedInUserEmail');
    if (!loggedInUserEmail) {
      setIsPro(false);
      return;
    }
    const storedUser = localStorage.getItem('legalAiUser');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (user.email === loggedInUserEmail) {
        setIsPro(user.isPro || false);
      } else {
        setIsPro(false);
      }
    } else {
      setIsPro(false);
    }
  };

  useEffect(() => {
    const loggedInUser = localStorage.getItem('isLoggedIn');
    if (loggedInUser === 'true') {
      setIsAuthenticated(true);
      loadUserStatus();
    }
  }, []);

  const handleLoginSuccess = () => {
    localStorage.setItem('isLoggedIn', 'true');
    setIsAuthenticated(true);
    loadUserStatus();
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('loggedInUserEmail');
    setIsAuthenticated(false);
    setIsPro(false);
  };

  const handleUpgradeSuccess = () => {
    const loggedInUserEmail = localStorage.getItem('loggedInUserEmail');
    if (!loggedInUserEmail) return;

    const storedUser = localStorage.getItem('legalAiUser');
    if (storedUser) {
        const user = JSON.parse(storedUser);
        if (user.email === loggedInUserEmail) {
            user.isPro = true;
            localStorage.setItem('legalAiUser', JSON.stringify(user));
            setIsPro(true);
            setIsUpgradeModalOpen(false);
        }
    }
  };

  if (!isAuthenticated) {
    return <AuthPage onLoginSuccess={handleLoginSuccess} />;
  }

  const ActiveToolComponent = TOOLS.find(tool => tool.id === activeTool)?.component;

  return (
    <>
      <div className="flex h-screen bg-slate-900 text-slate-200">
        <Sidebar 
          activeTool={activeTool} 
          setActiveTool={setActiveTool}
          activeProfile={activeProfile}
          setActiveProfile={setActiveProfile}
          onLogout={handleLogout}
          isPro={isPro}
          openUpgradeModal={() => setIsUpgradeModalOpen(true)}
        />
        <main className="flex-1 p-6 sm:p-8 md:p-10 overflow-y-auto">
          {ActiveToolComponent ? <ActiveToolComponent activeProfile={activeProfile} /> : <div>Select a tool</div>}
        </main>
      </div>
      <UpgradeModal 
        isOpen={isUpgradeModalOpen}
        onClose={() => setIsUpgradeModalOpen(false)}
        onUpgradeSuccess={handleUpgradeSuccess}
      />
    </>
  );
};

export default App;