export type Stream = 'PCM' | 'PCB' | 'Commerce' | 'Arts' | 'General';
export type ClassLevel = '9' | '10' | '11' | '12';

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

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index of options
  explanation: string;
}

export interface Quiz {
  id: string;
  chapterId: string;
  questions: Question[];
}

export interface UserProgress {
  completedChapters: string[]; // chapterId
  bookmarks: string[]; // chapterId
  quizScores: Record<string, { score: number; total: number; date: string }>; // chapterId -> score
  selectedStream: Stream | null;
  selectedClass: ClassLevel | null;
}
