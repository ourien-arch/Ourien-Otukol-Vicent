import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Projector, ChevronLeft, Save, FileText } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Note } from '../types';

export const NotesView: React.FC = () => {
  const { notes, saveNote, deleteNote, projectedContent, setProjectedContent, setCurrentView } = useAppContext();
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const handleCreate = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'New Note',
      content: '',
      reference: '',
      updatedAt: Date.now()
    };
    setEditingNote(newNote);
  };

  const handleSave = () => {
    if (editingNote) {
      saveNote({ ...editingNote, updatedAt: Date.now() });
      setEditingNote(null);
    }
  };

  const handleProject = (note: Note) => {
    setProjectedContent({
      ...projectedContent,
      text: note.content,
      reference: note.reference || note.title
    });
    setCurrentView('project');
  };

  if (editingNote) {
    return (
      <div className="flex flex-col h-full pb-20 md:pb-6 p-4">
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-black/5 transition-colors"
          >
            <ChevronLeft size={24} /> Back
          </button>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-bold"
          >
            <Save size={18} /> Save
          </button>
        </div>

        <div className="space-y-4 flex-1 flex flex-col">
          <input
            type="text"
            value={editingNote.title}
            onChange={e => setEditingNote({ ...editingNote, title: e.target.value })}
            placeholder="Note Title"
            className="text-2xl font-bold bg-transparent border-none outline-none w-full placeholder:opacity-30"
          />
          <input
            type="text"
            value={editingNote.reference || ''}
            onChange={e => setEditingNote({ ...editingNote, reference: e.target.value })}
            placeholder="Scripture Reference (optional)"
            className="text-sm font-medium bg-transparent border-none outline-none w-full opacity-70 placeholder:opacity-30"
          />
          <textarea
            value={editingNote.content}
            onChange={e => setEditingNote({ ...editingNote, content: e.target.value })}
            placeholder="Start typing your note..."
            className="flex-1 w-full bg-transparent border-none outline-none resize-none placeholder:opacity-30 text-lg leading-relaxed mt-4"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full pb-20 md:pb-6 p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Notes</h1>
        <button 
          onClick={handleCreate}
          className="p-3 bg-blue-600 text-white rounded-full shadow-lg hover:scale-105 transition-transform"
        >
          <Plus size={24} />
        </button>
      </div>

      {notes.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center opacity-50 text-center">
          <FileText size={48} className="mb-4 opacity-50" />
          <p className="text-lg font-medium">No notes yet</p>
          <p className="text-sm mt-2">Tap the + button to create one</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {notes.sort((a, b) => b.updatedAt - a.updatedAt).map(note => (
            <div 
              key={note.id} 
              className="p-4 rounded-xl border border-gray-500/20 bg-black/5 hover:bg-black/10 transition-colors group cursor-pointer"
              onClick={() => setEditingNote(note)}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg line-clamp-1">{note.title}</h3>
                <div className="flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity" onClick={e => e.stopPropagation()}>
                  <button 
                    onClick={() => handleProject(note)}
                    className="p-2 rounded-lg bg-blue-500/10 text-blue-500 hover:bg-blue-500/20"
                    title="Project Note"
                  >
                    <Projector size={18} />
                  </button>
                  <button 
                    onClick={() => deleteNote(note.id)}
                    className="p-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20"
                    title="Delete Note"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              {note.reference && (
                <p className="text-sm font-medium opacity-60 mb-2">{note.reference}</p>
              )}
              <p className="text-sm opacity-80 line-clamp-2">{note.content}</p>
              <p className="text-xs opacity-40 mt-4">
                {new Date(note.updatedAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
