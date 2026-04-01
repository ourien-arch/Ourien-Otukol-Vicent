import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Theme, View, Note, PrayerRequest, ProjectedContent } from '../types';

interface AppContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  currentView: View;
  setCurrentView: (view: View) => void;
  projectedContent: ProjectedContent;
  setProjectedContent: (content: ProjectedContent) => void;
  notes: Note[];
  saveNote: (note: Note) => void;
  deleteNote: (id: string) => void;
  prayerRequests: PrayerRequest[];
  addPrayerRequest: (text: string) => void;
  togglePrayerRequest: (id: string) => void;
  deletePrayerRequest: (id: string) => void;
  isSubscribed: boolean;
  setIsSubscribed: (value: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('dark');
  const [currentView, setCurrentView] = useState<View>('bible');
  const [projectedContent, setProjectedContent] = useState<ProjectedContent>(() => {
    const saved = localStorage.getItem('worship_projected');
    return saved ? JSON.parse(saved) : {
      text: 'Welcome to Worship',
      size: 'LG',
      mode: 'dark',
      color: '#ffffff',
      bgColor: '#000000',
      align: 'center',
      fontFamily: 'sans-serif'
    };
  });

  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('worship_notes');
    return saved ? JSON.parse(saved) : [];
  });

  const [prayerRequests, setPrayerRequests] = useState<PrayerRequest[]>(() => {
    const saved = localStorage.getItem('worship_prayers');
    return saved ? JSON.parse(saved) : [];
  });

  const [isSubscribed, setIsSubscribed] = useState<boolean>(() => {
    const saved = localStorage.getItem('worship_subscribed');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('worship_projected', JSON.stringify(projectedContent));
    const channel = new BroadcastChannel('worship_projector');
    channel.postMessage({ type: 'UPDATE_CONTENT', payload: projectedContent });
    
    channel.onmessage = (event) => {
      if (event.data.type === 'REQUEST_CONTENT') {
        channel.postMessage({ type: 'UPDATE_CONTENT', payload: projectedContent });
      }
    };
    
    return () => channel.close();
  }, [projectedContent]);

  useEffect(() => {
    localStorage.setItem('worship_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('worship_prayers', JSON.stringify(prayerRequests));
  }, [prayerRequests]);

  useEffect(() => {
    localStorage.setItem('worship_subscribed', JSON.stringify(isSubscribed));
  }, [isSubscribed]);

  const saveNote = (note: Note) => {
    setNotes(prev => {
      const exists = prev.find(n => n.id === note.id);
      if (exists) {
        return prev.map(n => n.id === note.id ? note : n);
      }
      return [note, ...prev];
    });
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const addPrayerRequest = (text: string) => {
    setPrayerRequests(prev => [
      { id: Date.now().toString(), text, answered: false, createdAt: Date.now() },
      ...prev
    ]);
  };

  const togglePrayerRequest = (id: string) => {
    setPrayerRequests(prev => prev.map(p => p.id === id ? { ...p, answered: !p.answered } : p));
  };

  const deletePrayerRequest = (id: string) => {
    setPrayerRequests(prev => prev.filter(p => p.id !== id));
  };

  return (
    <AppContext.Provider value={{
      theme, setTheme,
      currentView, setCurrentView,
      projectedContent, setProjectedContent,
      notes, saveNote, deleteNote,
      prayerRequests, addPrayerRequest, togglePrayerRequest, deletePrayerRequest,
      isSubscribed, setIsSubscribed
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
