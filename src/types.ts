export type Stream = 'PCM' | 'PCB' | 'Commerce' | 'Arts';
export type ClassLevel = '11' | '12';

export interface Chapter {
  id: string;
  title: string;
  description: string;
  youtubeId?: string;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  chapters: Chapter[];
}

export interface UserProgress {
  completedChapters: string[]; // chapterId
  bookmarks: string[]; // chapterId
  selectedStream: Stream | null;
  selectedClass: ClassLevel | null;
}
