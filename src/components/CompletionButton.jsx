import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { useTutorialProgress } from '@/hooks/useTutorialProgress';

export function CompletionButton({ tutorialId }) {
  const { progress, markAsFinished } = useTutorialProgress(tutorialId);
  const [showBackLink, setShowBackLink] = useState(progress === 'finished');

  const handleComplete = () => {
    // Trigger confetti explosion
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#8FF96B', '#5AD0FB', '#F2D95B'],
    });

    // Mark as finished
    markAsFinished();

    // Show back link after 2 seconds
    setTimeout(() => {
      setShowBackLink(true);
    }, 2000);
  };

  if (progress === 'finished' || showBackLink) {
    return (
      <div className="text-center space-y-4">
        <div className="bg-status-finished text-label-primary px-8 py-4 rounded-lg inline-flex items-center gap-3 font-semibold">
          <img src="/icons/Button_Validate.svg" alt="" className="w-6 h-6" />
          <span>Completed!</span>
        </div>
        {showBackLink && (
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-fill-inverted text-label-inverted px-6 py-3 rounded-lg hover:bg-opacity-90 transition-colors"
            >
              <img src="/icons/Navigation_Back.svg" alt="" className="w-5 h-5 brightness-0 invert" />
              Back to Tutorials
            </Link>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="text-center">
      <button
        onClick={handleComplete}
        className="bg-fill-inverted text-label-inverted px-8 py-4 rounded-lg font-semibold text-h2-regular hover:bg-opacity-90 transition-all transform hover:scale-105"
      >
        I did it! Mark as Complete
      </button>
    </div>
  );
}
