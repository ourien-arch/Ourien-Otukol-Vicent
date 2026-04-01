import React, { useState } from 'react';
import { Projector, ChevronLeft, ChevronRight, Music } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { HYMNS } from '../data';
import { Hymn } from '../types';

export const HymnsView: React.FC = () => {
  const { projectedContent, setProjectedContent, setCurrentView } = useAppContext();
  const [selectedHymn, setSelectedHymn] = useState<Hymn | null>(null);

  const handleProjectVerse = (verse: string, hymn: Hymn, index: number) => {
    setProjectedContent({
      ...projectedContent,
      text: verse,
      reference: `${hymn.title} - Verse ${index + 1}`
    });
    setCurrentView('project');
  };

  const handleProjectFull = (hymn: Hymn) => {
    setProjectedContent({
      ...projectedContent,
      text: hymn.verses.join('\n\n'),
      reference: hymn.title,
      size: 'SM'
    });
    setCurrentView('project');
  };

  if (selectedHymn) {
    return (
      <div className="flex flex-col h-full pb-20 md:pb-6 p-4">
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={() => setSelectedHymn(null)}
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-black/5 transition-colors"
          >
            <ChevronLeft size={24} /> Back
          </button>
          <button 
            onClick={() => handleProjectFull(selectedHymn)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-bold"
          >
            <Projector size={18} /> Project Full
          </button>
        </div>

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">{selectedHymn.title}</h1>
          <p className="text-lg opacity-70 font-medium">{selectedHymn.author}</p>
        </div>

        <div className="space-y-6">
          {selectedHymn.verses.map((verse, idx) => (
            <div 
              key={idx} 
              className="p-6 rounded-xl border border-gray-500/20 bg-black/5 hover:bg-black/10 transition-colors group cursor-pointer relative"
              onClick={() => handleProjectVerse(verse, selectedHymn, idx)}
            >
              <div className="absolute top-4 right-4 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                  <Projector size={18} />
                </div>
              </div>
              <p className="text-sm font-bold opacity-50 mb-4 uppercase tracking-wider">Verse {idx + 1}</p>
              <p className="text-xl leading-relaxed whitespace-pre-line text-center font-serif">
                {verse}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full pb-20 md:pb-6 p-4">
      <div className="flex items-center gap-3 mb-6">
        <Music size={32} className="text-blue-500" />
        <h1 className="text-3xl font-bold">Hymns</h1>
      </div>

      <div className="grid gap-4">
        {HYMNS.map(hymn => (
          <button
            key={hymn.id}
            onClick={() => setSelectedHymn(hymn)}
            className="p-4 rounded-xl border border-gray-500/20 bg-black/5 hover:bg-black/10 transition-colors flex justify-between items-center text-left group"
          >
            <div>
              <h3 className="font-bold text-lg mb-1">{hymn.title}</h3>
              <p className="text-sm opacity-60 font-medium">{hymn.author}</p>
            </div>
            <div className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity p-2 bg-black/5 rounded-full">
              <ChevronRight size={20} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
