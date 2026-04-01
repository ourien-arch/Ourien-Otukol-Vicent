import React, { useState, useEffect } from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import { Navigation } from './components/Navigation';
import { ThemeSelector } from './components/ThemeSelector';
import { BibleView } from './views/BibleView';
import { ProjectView } from './views/ProjectView';
import { NotesView } from './views/NotesView';
import { HymnsView } from './views/HymnsView';
import { PrayerView } from './views/PrayerView';
import { RecordView } from './views/RecordView';
import { SubscriptionView } from './views/SubscriptionView';
import { ProjectorWindow } from './views/ProjectorWindow';

const MainContent: React.FC = () => {
  const { theme, currentView, isSubscribed } = useAppContext();
  const [isThemeOpen, setIsThemeOpen] = useState(false);

  // Prevent screen sleep
  useEffect(() => {
    let wakeLock: any = null;
    const requestWakeLock = async () => {
      try {
        if ('wakeLock' in navigator) {
          wakeLock = await (navigator as any).wakeLock.request('screen');
        }
      } catch (err) {
        console.log('Wake Lock error:', err);
      }
    };
    
    requestWakeLock();
    
    const handleVisibilityChange = () => {
      if (wakeLock !== null && document.visibilityState === 'visible') {
        requestWakeLock();
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (wakeLock !== null) {
        wakeLock.release();
      }
    };
  }, []);

  const themeClasses = {
    dark: 'bg-gray-950 text-gray-100',
    light: 'bg-[#fdfbf7] text-gray-900',
    midnight: 'bg-[#0b1120] text-blue-50',
    sepia: 'bg-[#4a3728] text-[#f4ecd8]',
  };

  if (!isSubscribed) {
    return (
      <div className={`min-h-screen w-full flex flex-col md:flex-row transition-colors duration-300 ${themeClasses[theme]}`}>
        <main className="flex-1 h-screen relative overflow-hidden shadow-2xl border-x border-white/5">
          <SubscriptionView />
        </main>
      </div>
    );
  }

  return (
    <div className={`min-h-screen w-full flex flex-col md:flex-row transition-colors duration-300 ${themeClasses[theme]}`}>
      <Navigation onOpenTheme={() => setIsThemeOpen(true)} />
      <main className="flex-1 h-screen relative overflow-hidden shadow-2xl border-x border-white/5">
        {currentView === 'bible' && <BibleView />}
        {currentView === 'project' && <ProjectView />}
        {currentView === 'notes' && <NotesView />}
        {currentView === 'hymns' && <HymnsView />}
        {currentView === 'prayer' && <PrayerView />}
        {currentView === 'record' && <RecordView />}
        {currentView === 'subscription' && <SubscriptionView />}
        
        <ThemeSelector isOpen={isThemeOpen} onClose={() => setIsThemeOpen(false)} />
      </main>
    </div>
  );
};

export default function App() {
  const isProjector = new URLSearchParams(window.location.search).get('projector') === 'true';

  if (isProjector) {
    return <ProjectorWindow />;
  }

  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
