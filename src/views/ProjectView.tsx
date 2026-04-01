import React, { useState } from 'react';
import { Sun, Moon, Type, List, Plus, Projector, ExternalLink, AlignLeft, AlignCenter, AlignRight, AlignJustify, Palette, Type as TypeIcon, BookOpen } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { DAILY_VERSES } from '../data';

export const ProjectView: React.FC = () => {
  const { projectedContent, setProjectedContent, setCurrentView } = useAppContext();
  const [customText, setCustomText] = useState('');
  const [customRef, setCustomRef] = useState('');

  const handleProjectCustom = () => {
    if (customText.trim()) {
      setProjectedContent({
        ...projectedContent,
        text: customText,
        reference: customRef
      });
      setCustomText('');
      setCustomRef('');
    }
  };

  const handleLaunchProjector = () => {
    window.open('?projector=true', 'ProjectorWindow', 'width=1280,height=720,menubar=no,toolbar=no,location=no,status=no');
  };

  const handleProjectDaily = (verse: any) => {
    setProjectedContent({
      ...projectedContent,
      text: verse.text,
      reference: verse.reference
    });
  };

  const toggleMode = () => {
    setProjectedContent({
      ...projectedContent,
      mode: projectedContent.mode === 'light' ? 'dark' : 'light'
    });
  };

  const setSize = (size: 'SM' | 'MD' | 'LG' | 'XL') => {
    setProjectedContent({ ...projectedContent, size });
  };

  const setAlign = (align: 'left' | 'center' | 'right' | 'justify') => {
    setProjectedContent({ ...projectedContent, align });
  };

  const setColor = (color: string) => {
    setProjectedContent({ ...projectedContent, color });
  };

  const setBgColor = (bgColor: string) => {
    setProjectedContent({ ...projectedContent, bgColor });
  };

  const setFontFamily = (fontFamily: string) => {
    setProjectedContent({ ...projectedContent, fontFamily });
  };

  const sizeClasses = {
    SM: 'text-2xl',
    MD: 'text-4xl',
    LG: 'text-6xl',
    XL: 'text-8xl'
  };

  return (
    <div className="flex flex-col h-full pb-20 md:pb-6 overflow-y-auto">
      {/* Live Projection Preview */}
      <div className="p-4 sticky top-0 z-10 bg-inherit backdrop-blur-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Preview</h2>
          <button 
            onClick={handleLaunchProjector}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors"
          >
            <ExternalLink size={18} /> Launch Fullscreen
          </button>
        </div>
        <div 
          className={`aspect-video rounded-2xl flex flex-col justify-center p-8 shadow-2xl transition-colors`}
          style={{ 
            color: projectedContent.color || (projectedContent.mode === 'dark' ? '#ffffff' : '#000000'),
            backgroundColor: projectedContent.bgColor || (projectedContent.mode === 'dark' ? '#000000' : '#ffffff'),
            fontFamily: projectedContent.fontFamily || 'sans-serif'
          }}
        >
          <p 
            className={`${sizeClasses[projectedContent.size]} font-bold leading-tight transition-all w-full`}
            style={{ textAlign: projectedContent.align || 'center' }}
          >
            {projectedContent.text}
          </p>
          {projectedContent.reference && (
            <p 
              className={`mt-4 opacity-70 font-medium w-full ${
                projectedContent.size === 'SM' ? 'text-lg' :
                projectedContent.size === 'MD' ? 'text-xl' :
                projectedContent.size === 'LG' ? 'text-3xl' : 'text-4xl'
              }`}
              style={{ textAlign: projectedContent.align || 'center' }}
            >
              {projectedContent.reference}
            </p>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="px-4 space-y-6">
        <div className="flex flex-col gap-4 p-4 rounded-xl bg-black/5 border border-gray-500/20">
          <div className="flex gap-4">
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-wider opacity-50 mb-2">Screen Mode</p>
              <div className="flex gap-2">
                <button 
                  onClick={() => setProjectedContent({ ...projectedContent, mode: 'dark', color: '#ffffff', bgColor: '#000000' })}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg ${projectedContent.mode === 'dark' ? 'bg-blue-600 text-white' : 'bg-black/10'}`}
                >
                  <Moon size={18} /> Dark
                </button>
                <button 
                  onClick={() => setProjectedContent({ ...projectedContent, mode: 'light', color: '#000000', bgColor: '#ffffff' })}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg ${projectedContent.mode === 'light' ? 'bg-blue-600 text-white' : 'bg-black/10'}`}
                >
                  <Sun size={18} /> Light
                </button>
              </div>
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-wider opacity-50 mb-2">Text Size</p>
              <div className="flex gap-1 bg-black/10 p-1 rounded-lg">
                {['SM', 'MD', 'LG', 'XL'].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s as any)}
                    className={`flex-1 py-1 rounded-md text-sm font-bold ${projectedContent.size === s ? 'bg-blue-600 text-white shadow-sm' : 'hover:bg-black/5'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-wider opacity-50 mb-2">Alignment</p>
              <div className="flex gap-1 bg-black/10 p-1 rounded-lg">
                {[
                  { id: 'left', icon: AlignLeft },
                  { id: 'center', icon: AlignCenter },
                  { id: 'right', icon: AlignRight },
                  { id: 'justify', icon: AlignJustify }
                ].map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setAlign(a.id as any)}
                    className={`flex-1 flex justify-center py-1 rounded-md text-sm font-bold ${
                      (projectedContent.align || 'center') === a.id ? 'bg-blue-600 text-white shadow-sm' : 'hover:bg-black/5'
                    }`}
                  >
                    <a.icon size={18} />
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-wider opacity-50 mb-2">Text Color</p>
              <div className="flex items-center gap-3 bg-black/10 p-1 rounded-lg h-[34px] px-2">
                <input
                  type="color"
                  value={projectedContent.color || (projectedContent.mode === 'dark' ? '#ffffff' : '#000000')}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-6 h-6 rounded cursor-pointer border-0 p-0 bg-transparent"
                />
                <span className="text-xs font-medium opacity-70 uppercase">
                  {projectedContent.color || (projectedContent.mode === 'dark' ? '#ffffff' : '#000000')}
                </span>
                <button
                  onClick={() => setColor(projectedContent.mode === 'dark' ? '#ffffff' : '#000000')}
                  className="ml-auto text-[10px] px-2 py-1 bg-black/10 hover:bg-black/20 rounded font-bold uppercase"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-wider opacity-50 mb-2">Background Color</p>
              <div className="flex items-center gap-3 bg-black/10 p-1 rounded-lg h-[34px] px-2">
                <input
                  type="color"
                  value={projectedContent.bgColor || (projectedContent.mode === 'dark' ? '#000000' : '#ffffff')}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-6 h-6 rounded cursor-pointer border-0 p-0 bg-transparent"
                />
                <span className="text-xs font-medium opacity-70 uppercase">
                  {projectedContent.bgColor || (projectedContent.mode === 'dark' ? '#000000' : '#ffffff')}
                </span>
                <button
                  onClick={() => setBgColor(projectedContent.mode === 'dark' ? '#000000' : '#ffffff')}
                  className="ml-auto text-[10px] px-2 py-1 bg-black/10 hover:bg-black/20 rounded font-bold uppercase"
                >
                  Reset
                </button>
              </div>
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-wider opacity-50 mb-2">Font Family</p>
              <div className="flex gap-1 bg-black/10 p-1 rounded-lg">
                {[
                  { id: 'sans-serif', label: 'Sans' },
                  { id: 'serif', label: 'Serif' },
                  { id: 'monospace', label: 'Mono' }
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFontFamily(f.id)}
                    className={`flex-1 py-1 rounded-md text-sm font-bold ${
                      (projectedContent.fontFamily || 'sans-serif') === f.id ? 'bg-blue-600 text-white shadow-sm' : 'hover:bg-black/5'
                    }`}
                    style={{ fontFamily: f.id }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bible Link */}
        <button 
          onClick={() => setCurrentView('bible')}
          className="w-full text-left p-4 rounded-xl bg-blue-600/10 border border-blue-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-blue-600/20 transition-colors"
        >
          <div>
            <p className="font-bold text-blue-600 dark:text-blue-400 flex items-center gap-2">
              <BookOpen size={18} /> Project from Bible
            </p>
            <p className="text-sm opacity-70 mt-1">Browse and project verses directly from the Bible.</p>
          </div>
          <div className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold whitespace-nowrap">
            Open Bible
          </div>
        </button>

        {/* Custom Input */}
        <div className="p-4 rounded-xl bg-black/5 border border-gray-500/20">
          <p className="text-xs font-bold uppercase tracking-wider opacity-50 mb-3 flex items-center gap-2">
            <Type size={14} /> Custom Text
          </p>
          <div className="space-y-3">
            <textarea
              value={customText}
              onChange={e => setCustomText(e.target.value)}
              placeholder="Enter text to project..."
              className="w-full p-3 rounded-lg bg-black/10 border border-transparent focus:border-blue-500 outline-none resize-none h-24"
            />
            <div className="flex gap-3">
              <input
                type="text"
                value={customRef}
                onChange={e => setCustomRef(e.target.value)}
                placeholder="Reference (optional)"
                className="flex-1 p-3 rounded-lg bg-black/10 border border-transparent focus:border-blue-500 outline-none"
              />
              <button 
                onClick={handleProjectCustom}
                disabled={!customText.trim()}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-bold disabled:opacity-50 flex items-center gap-2"
              >
                <Projector size={18} /> Project
              </button>
            </div>
          </div>
        </div>

        {/* Daily Verses */}
        <div className="p-4 rounded-xl bg-black/5 border border-gray-500/20">
          <p className="text-xs font-bold uppercase tracking-wider opacity-50 mb-3 flex items-center gap-2">
            <List size={14} /> Daily Curated Verses
          </p>
          <div className="space-y-2">
            {DAILY_VERSES.map((verse, idx) => (
              <button
                key={idx}
                onClick={() => handleProjectDaily(verse)}
                className="w-full text-left p-3 rounded-lg hover:bg-black/5 border border-transparent hover:border-gray-500/20 transition-all group flex justify-between items-center"
              >
                <div className="pr-4">
                  <p className="font-medium line-clamp-1">{verse.text}</p>
                  <p className="text-sm opacity-60">{verse.reference}</p>
                </div>
                <Projector size={18} className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 text-blue-500 flex-shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
