import React from 'react';
import { Book, Projector, FileText, Music, Heart, Mic, Palette, MonitorUp, Crown, LogOut } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { View } from '../types';

export const Navigation: React.FC<{ onOpenTheme: () => void }> = ({ onOpenTheme }) => {
  const { currentView, setCurrentView, setIsSubscribed } = useAppContext();

  const handleLaunchProjector = () => {
    window.open('?projector=true', 'ProjectorWindow', 'width=1280,height=720,menubar=no,toolbar=no,location=no,status=no');
  };

  const navItems: { id: View; label: string; icon: React.FC<any> }[] = [
    { id: 'bible', label: 'Bible', icon: Book },
    { id: 'project', label: 'Project', icon: Projector },
    { id: 'notes', label: 'Notes', icon: FileText },
    { id: 'hymns', label: 'Hymns', icon: Music },
    { id: 'prayer', label: 'Prayer', icon: Heart },
    { id: 'record', label: 'Record', icon: Mic },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 md:static md:w-24 md:h-screen bg-black/20 backdrop-blur-md border-t md:border-t-0 md:border-r border-white/10 p-2 z-50 flex-shrink-0">
      <div className="max-w-md mx-auto md:max-w-none md:h-full flex md:flex-col justify-between items-center md:py-6">
        <div className="flex md:flex-col justify-between md:justify-start items-center w-full md:gap-6 overflow-x-auto no-scrollbar">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`flex flex-col items-center p-2 min-w-[60px] rounded-lg transition-colors ${isActive ? 'text-blue-400' : 'text-gray-400 hover:text-gray-200'}`}
              >
                <Icon size={24} className={isActive ? 'opacity-100' : 'opacity-70'} />
                <span className="text-[10px] mt-1 font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
        <div className="flex md:flex-col items-center gap-2 md:gap-6 md:mt-auto">
          <button
            onClick={handleLaunchProjector}
            className="flex flex-col items-center p-2 rounded-lg text-blue-400 hover:text-blue-300 transition-colors"
            title="Launch Display"
          >
            <MonitorUp size={24} className="opacity-100" />
            <span className="text-[10px] mt-1 font-medium">Display</span>
          </button>
          <button
            onClick={onOpenTheme}
            className="flex flex-col items-center p-2 rounded-lg text-gray-400 hover:text-gray-200 transition-colors"
          >
            <Palette size={24} className="opacity-70" />
            <span className="text-[10px] mt-1 font-medium">Theme</span>
          </button>
          <button
            onClick={() => setIsSubscribed(false)}
            className="flex flex-col items-center p-2 rounded-lg text-gray-400 hover:text-gray-200 transition-colors"
            title="Sign Out"
          >
            <LogOut size={24} className="opacity-70" />
            <span className="text-[10px] mt-1 font-medium">Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
};
