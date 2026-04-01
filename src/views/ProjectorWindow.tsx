import React, { useEffect, useState } from 'react';
import { ProjectedContent } from '../types';

export const ProjectorWindow: React.FC = () => {
  const [content, setContent] = useState<ProjectedContent>({
    text: 'Welcome to Worship',
    size: 'LG',
    mode: 'dark'
  });

  useEffect(() => {
    const channel = new BroadcastChannel('worship_projector');
    
    channel.onmessage = (event) => {
      if (event.data.type === 'UPDATE_CONTENT') {
        setContent(event.data.payload);
      }
    };
    
    // Request current content when the window opens
    channel.postMessage({ type: 'REQUEST_CONTENT' });
    
    return () => channel.close();
  }, []);

  const sizeClasses = {
    SM: 'text-4xl',
    MD: 'text-6xl',
    LG: 'text-8xl',
    XL: 'text-[10rem]'
  };

  return (
    <div 
      className="w-screen h-screen flex flex-col justify-center p-12 transition-colors duration-500" 
      style={{ 
        color: content.color || (content.mode === 'dark' ? '#ffffff' : '#000000'),
        backgroundColor: content.bgColor || (content.mode === 'dark' ? '#000000' : '#ffffff'),
        fontFamily: content.fontFamily || 'sans-serif'
      }}
    >
      <p 
        className={`${sizeClasses[content.size]} font-bold leading-tight transition-all w-full`}
        style={{ textAlign: content.align || 'center' }}
      >
        {content.text}
      </p>
      {content.reference && (
        <p 
          className={`mt-8 opacity-70 font-medium w-full ${
            content.size === 'SM' ? 'text-2xl' :
            content.size === 'MD' ? 'text-4xl' :
            content.size === 'LG' ? 'text-6xl' : 'text-7xl'
          }`}
          style={{ textAlign: content.align || 'center' }}
        >
          {content.reference}
        </p>
      )}
    </div>
  );
};
