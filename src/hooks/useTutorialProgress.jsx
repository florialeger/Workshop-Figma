import { useState, useEffect } from 'react';

const STORAGE_KEY = 'figma-tutorial-progress';

/**
 * Custom hook to manage tutorial progress in localStorage
 * States: 'not-started', 'watched', 'finished'
 */
export function useTutorialProgress(tutorialId) {
  const [progress, setProgress] = useState('not-started');

  useEffect(() => {
    // Load progress from localStorage
    const loadProgress = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const data = JSON.parse(stored);
          return data[tutorialId] || 'not-started';
        }
      } catch (error) {
        console.error('Error loading progress:', error);
      }
      return 'not-started';
    };

    setProgress(loadProgress());
  }, [tutorialId]);

  const updateProgress = (newStatus) => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const data = stored ? JSON.parse(stored) : {};
      data[tutorialId] = newStatus;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setProgress(newStatus);
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  };

  const markAsWatched = () => {
    if (progress === 'not-started') {
      updateProgress('watched');
    }
  };

  const markAsFinished = () => {
    updateProgress('finished');
  };

  return {
    progress,
    markAsWatched,
    markAsFinished,
  };
}
