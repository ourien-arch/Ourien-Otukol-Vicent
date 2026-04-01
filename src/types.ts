export type Theme = 'dark' | 'light' | 'midnight' | 'sepia';
export type View = 'bible' | 'project' | 'notes' | 'hymns' | 'prayer' | 'record' | 'subscription';

export interface Note {
  id: string;
  title: string;
  content: string;
  reference?: string;
  updatedAt: number;
}

export interface PrayerRequest {
  id: string;
  text: string;
  answered: boolean;
  createdAt: number;
}

export interface ProjectedContent {
  text: string;
  reference?: string;
  size: 'SM' | 'MD' | 'LG' | 'XL';
  mode: 'light' | 'dark';
  color?: string;
  bgColor?: string;
  align?: 'left' | 'center' | 'right' | 'justify';
  fontFamily?: string;
}

export interface BibleVerse {
  book: string;
  chapter: number;
  verse: number;
  text: string;
}

export interface Hymn {
  id: string;
  title: string;
  author: string;
  verses: string[];
}
