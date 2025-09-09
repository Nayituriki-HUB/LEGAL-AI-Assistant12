import React from 'react';
import { TOOLS, PROFILES } from '../constants';
import { Tool, ToolId, ProfileId } from '../types';
import { Icon } from './common/Icon';

interface SidebarProps {
  activeTool: ToolId;
  setActiveTool: (toolId: ToolId) => void;
  activeProfile: ProfileId;
  setActiveProfile: (profileId: ProfileId) => void;
  onLogout: () => void;
  isPro: boolean;
  openUpgradeModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeTool, 
  setActiveTool, 
  activeProfile, 
  setActiveProfile, 
  onLogout,
  isPro,
  openUpgradeModal 
}) => {
  const selectedProfile = PROFILES.find(p => p.id === activeProfile);

  const handleToolClick = (tool: Tool) => {
    if (tool.isPro && !isPro) {
      openUpgradeModal();
    } else {
      setActiveTool(tool.id);
    }
  };

  return (
    <aside className="w-64 bg-slate-800/50 flex-shrink-0 p-4 border-r border-slate-700/50 flex flex-col">
      <div className="flex items-center gap-3 px-2 mb-6">
        <div className="bg-blue-600 p-2 rounded-lg">
           <Icon>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
           </Icon>
        </div>
        <h1 className="text-xl font-bold text-slate-100">Legal AI</h1>
      </div>

      <div className="px-2 mb-8">
        <label htmlFor="profile-selector" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Current Role</label>
        <div className="relative mt-1.5">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-300">
            {selectedProfile?.icon}
          </div>
          <select
            id="profile-selector"
            value={activeProfile}
            onChange={(e) => setActiveProfile(e.target.value as ProfileId)}
            className="w-full block pl-10 pr-8 py-2 bg-slate-700/50 border border-slate-600 rounded-md text-slate-100 focus:ring-2 focus:ring-blue-500 focus:outline-none appearance-none cursor-pointer"
            aria-label="Select user profile"
          >
            {PROFILES.map(profile => (
              <option key={profile.id} value={profile.id}>{profile.name}</option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
            <svg className="w-5 h-5 text-slate-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M10 3a.75.75 0 01.53.22l3.5 3.5a.75.75 0 01-1.06 1.06L10 4.81 7.53 7.28a.75.75 0 01-1.06-1.06l3.5-3.5A.75.75 0 0110 3zm-3.5 9.5a.75.75 0 011.06 0L10 15.19l2.47-2.47a.75.75 0 111.06 1.06l-3.5 3.5a.75.75 0 01-1.06 0l-3.5-3.5a.75.75 0 010-1.06z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>

      <nav className="flex-1 flex flex-col gap-2 overflow-y-auto">
        {TOOLS.map((tool) => (
          <div key={tool.id} className="relative group">
            <button
              onClick={() => handleToolClick(tool)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors duration-200
                ${activeTool === tool.id 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-slate-300 hover:bg-slate-700 hover:text-slate-100'
                }`}
            >
              {tool.icon}
              <span className="flex-grow text-left">{tool.name}</span>
              {tool.isPro && (
                  <span className={`text-xs font-bold ${isPro ? 'text-yellow-300 bg-yellow-800/50 border-yellow-600/50' : 'text-blue-300 bg-blue-800/50 border-blue-600/50'} px-1.5 py-0.5 rounded-full`}>
                    PRO
                  </span>
              )}
            </button>
            {tool.description && (
                <div 
                    className="absolute left-full ml-3 top-1/2 -translate-y-1/2 w-56 bg-slate-900 border border-slate-700/80 text-slate-300 text-xs rounded-lg p-2.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-200 pointer-events-none z-20 shadow-lg"
                    role="tooltip"
                >
                    <p className="font-semibold text-slate-100 mb-1">{tool.name}</p>
                    <p>{tool.description}</p>
                </div>
            )}
          </div>
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-4 pt-4">
        {!isPro && (
            <button
            onClick={openUpgradeModal}
            className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-md text-sm font-medium transition-colors duration-200 bg-yellow-600/20 text-yellow-300 hover:bg-yellow-600/40 border border-yellow-500/50"
            >
            <Icon>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.562L16.25 21.75l-.648-1.188a2.25 2.25 0 01-1.47-1.47L12.964 18l1.188-.648a2.25 2.25 0 011.47-1.47L16.25 15l.648 1.188a2.25 2.25 0 011.47 1.47L19.536 18l-1.188.648a2.25 2.25 0 01-1.47 1.47z" />
            </Icon>
            <span>Upgrade to PRO</span>
            </button>
        )}
        <button
          onClick={onLogout}
          className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-md text-sm font-medium transition-colors duration-200 text-slate-300 hover:bg-red-800/50 hover:text-slate-100 border border-slate-700 hover:border-red-700"
        >
          <Icon>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m-3 0l3-3m0 0l-3-3m3 3H9" />
          </Icon>
          <span>Logout</span>
        </button>
        <div className="text-center text-xs text-slate-500">
            <p>For Informational Purposes Only.</p>
            <p>Always consult with a qualified professional.</p>
        </div>
      </div>
    </aside>
  );
};