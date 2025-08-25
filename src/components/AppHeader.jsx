import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, Bell, Settings } from 'lucide-react';

const AppHeader = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-surface border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">ICO Launchpad Pro</h1>
          <p className="text-sm text-text-secondary">Visualize, Checklist, Deploy: Your ICO Launch, Simplified</p>
        </div>
        
        <div className="flex items-center gap-4">
          <ConnectButton />
          
          <button className="p-2 text-text-secondary hover:text-text-primary transition-colors">
            <Bell size={20} />
          </button>
          
          <button className="p-2 text-text-secondary hover:text-text-primary transition-colors">
            <Settings size={20} />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-sm font-medium text-text-primary">{user?.companyName}</div>
              <div className="text-xs text-text-secondary">{user?.email}</div>
            </div>
            
            <button
              onClick={logout}
              className="p-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;