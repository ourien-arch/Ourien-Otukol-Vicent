import React, { useState, useMemo, useEffect } from 'react';
import { Search, Projector, FilePlus, ChevronLeft, ChevronRight, Loader2, MonitorUp } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { BIBLE_BOOKS_DATA, BIBLE_VERSES } from '../data';
import { BibleVerse } from '../types';

export const BibleView: React.FC = () => {
  const { projectedContent, setProjectedContent, setCurrentView, saveNote } = useAppContext();
  const [bookSearchQuery, setBookSearchQuery] = useState('');
  const [verseSearchQuery, setVerseSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState<{ name: string; chapters: number } | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);
  const [fetchedVerses, setFetchedVerses] = useState<BibleVerse[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch verses when book and chapter are selected
  useEffect(() => {
    if (!selectedBook || !selectedChapter) return;
    
    let isMounted = true;
    setIsLoading(true);
    setError('');
    
    // Using bible-api.com to fetch the specific chapter
    fetch(`https://bible-api.com/${selectedBook.name}+${selectedChapter}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch chapter');
        return res.json();
      })
      .then(data => {
        if (isMounted) {
          setFetchedVerses(data.verses.map((v: any) => ({
            book: v.book_name,
            chapter: v.chapter,
            verse: v.verse,
            text: v.text.trim()
          })));
          setIsLoading(false);
        }
      })
      .catch(err => {
        if (isMounted) {
          console.error(err);
          setError('Could not load verses. Please check your connection.');
          setIsLoading(false);
        }
      });

    return () => { isMounted = false; };
  }, [selectedBook, selectedChapter]);

  const filteredBooks = useMemo(() => {
    if (!bookSearchQuery.trim()) return BIBLE_BOOKS_DATA;
    const lowerQuery = bookSearchQuery.toLowerCase();
    return BIBLE_BOOKS_DATA.filter(b => b.name.toLowerCase().includes(lowerQuery));
  }, [bookSearchQuery]);

  const filteredVerses = useMemo(() => {
    if (!selectedBook) {
      // If no book selected, we can search the curated verses as a fallback
      if (verseSearchQuery.trim()) {
        const lowerQuery = verseSearchQuery.toLowerCase();
        return BIBLE_VERSES.filter(v => 
          v.text.toLowerCase().includes(lowerQuery) ||
          v.book.toLowerCase().includes(lowerQuery)
        );
      }
      return [];
    }
    
    // If a chapter is loaded, filter within that chapter
    if (verseSearchQuery.trim()) {
      const lowerQuery = verseSearchQuery.toLowerCase();
      return fetchedVerses.filter(v => v.text.toLowerCase().includes(lowerQuery));
    }
    
    return fetchedVerses;
  }, [verseSearchQuery, selectedBook, fetchedVerses]);

  const handleProject = (verse: BibleVerse) => {
    setProjectedContent({
      ...projectedContent,
      text: verse.text,
      reference: `${verse.book} ${verse.chapter}:${verse.verse}`
    });
    setCurrentView('project');
  };

  const handleSync = (verse: BibleVerse) => {
    setProjectedContent({
      ...projectedContent,
      text: verse.text,
      reference: `${verse.book} ${verse.chapter}:${verse.verse}`
    });
  };

  const handleAddNote = (verse: BibleVerse) => {
    const newNote = {
      id: Date.now().toString(),
      title: `${verse.book} ${verse.chapter}:${verse.verse}`,
      content: verse.text,
      reference: `${verse.book} ${verse.chapter}:${verse.verse}`,
      updatedAt: Date.now()
    };
    saveNote(newNote);
    setCurrentView('notes');
  };

  return (
    <div className="flex flex-col h-full pb-20 md:pb-6">
      <div className="sticky top-0 z-10 p-4 backdrop-blur-md bg-inherit border-b border-gray-200/10">
        <div className="max-w-4xl mx-auto relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder={selectedBook ? `Search in ${selectedBook.name} ${selectedChapter}...` : "Search Books..."}
            value={selectedBook ? verseSearchQuery : bookSearchQuery}
            onChange={e => selectedBook ? setVerseSearchQuery(e.target.value) : setBookSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/5 border border-gray-500/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto">
          {!selectedBook && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
              {filteredBooks.map(book => (
                <button
                  key={book.name}
                  onClick={() => {
                    setSelectedBook(book);
                    setSelectedChapter(1); // Default to chapter 1
                    setBookSearchQuery('');
                    setVerseSearchQuery('');
                  }}
                  className="p-3 text-left rounded-lg border border-gray-500/20 hover:bg-black/5 transition-colors"
                >
                  <span className="font-medium">{book.name}</span>
                </button>
              ))}
              {filteredBooks.length === 0 && (
                <div className="col-span-full text-center py-8 opacity-50">
                  No books found matching "{bookSearchQuery}"
                </div>
              )}
            </div>
          )}

          {selectedBook && (
            <div>
              <div className="flex items-center mb-6">
                <button 
                  onClick={() => {
                    setSelectedBook(null);
                    setSelectedChapter(null);
                    setFetchedVerses([]);
                  }}
                  className="mr-2 p-2 rounded-full hover:bg-black/5"
                >
                  <ChevronLeft size={24} />
                </button>
                <h2 className="text-2xl font-bold">{selectedBook.name}</h2>
              </div>
              
              <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
                {Array.from({ length: selectedBook.chapters }, (_, i) => i + 1).map(ch => (
                  <button
                    key={ch}
                    onClick={() => {
                      setSelectedChapter(ch);
                      setVerseSearchQuery('');
                    }}
                    className={`px-4 py-2 rounded-full whitespace-nowrap flex-shrink-0 ${
                      selectedChapter === ch 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-black/5 hover:bg-black/10'
                    }`}
                  >
                    Chapter {ch}
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedBook && isLoading && (
            <div className="flex flex-col items-center justify-center py-20 opacity-50">
              <Loader2 size={40} className="animate-spin mb-4 text-blue-500" />
              <p>Loading {selectedBook.name} {selectedChapter}...</p>
            </div>
          )}

          {selectedBook && error && (
            <div className="text-center py-12 text-red-500 bg-red-500/10 rounded-xl border border-red-500/20">
              <p>{error}</p>
              <button 
                onClick={() => setSelectedChapter(selectedChapter)}
                className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg"
              >
                Retry
              </button>
            </div>
          )}

          {selectedBook && !isLoading && !error && (
            <div className="space-y-4">
              {filteredVerses.map((verse, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-gray-500/20 bg-black/5 group">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-sm opacity-70">
                      {verse.book} {verse.chapter}:{verse.verse}
                    </span>
                    <div className="flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleSync(verse)}
                        className="p-2 rounded-lg bg-indigo-500/10 text-indigo-500 hover:bg-indigo-500/20"
                        title="Sync to Projector"
                      >
                        <MonitorUp size={18} />
                      </button>
                      <button 
                        onClick={() => handleProject(verse)}
                        className="p-2 rounded-lg bg-blue-500/10 text-blue-500 hover:bg-blue-500/20"
                        title="Project & Go to Controls"
                      >
                        <Projector size={18} />
                      </button>
                      <button 
                        onClick={() => handleAddNote(verse)}
                        className="p-2 rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500/20"
                        title="Add to Note"
                      >
                        <FilePlus size={18} />
                      </button>
                    </div>
                  </div>
                  <p className="text-lg leading-relaxed">{verse.text}</p>
                </div>
              ))}
              
              {filteredVerses.length === 0 && verseSearchQuery && (
                <div className="text-center py-12 opacity-50">
                  <p>No verses found matching "{verseSearchQuery}".</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
