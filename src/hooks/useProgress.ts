import { useState, useEffect } from 'react';
import { UserProgress, Stream, ClassLevel } from '../types';

const STORAGE_KEY = 'brainbite_progress';

const initialProgress: UserProgress = {
  completedChapters: [],
  bookmarks: [],
  quizScores: {},
  selectedStream: null,
  selectedClass: null,
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : initialProgress;
    return { ...initialProgress, ...parsed }; // Ensure new fields are initialized
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const toggleComplete = (chapterId: string) => {
    setProgress(prev => ({
      ...prev,
      completedChapters: prev.completedChapters.includes(chapterId)
        ? prev.completedChapters.filter(id => id !== chapterId)
        : [...prev.completedChapters, chapterId]
    }));
  };

  const toggleBookmark = (chapterId: string) => {
    setProgress(prev => ({
      ...prev,
      bookmarks: prev.bookmarks.includes(chapterId)
        ? prev.bookmarks.filter(id => id !== chapterId)
        : [...prev.bookmarks, chapterId]
    }));
  };

  const saveQuizScore = (chapterId: string, score: number, total: number) => {
    setProgress(prev => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [chapterId]: { score, total, date: new Date().toISOString() }
      }
    }));
  };

  const setStream = (stream: Stream) => setProgress(prev => ({ ...prev, selectedStream: stream }));
  const setClass = (cls: ClassLevel) => setProgress(prev => ({ ...prev, selectedClass: cls }));

  return { progress, toggleComplete, toggleBookmark, saveQuizScore, setStream, setClass };
}
