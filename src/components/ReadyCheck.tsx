import { Sparkles, Heart } from 'lucide-react';
import { useState } from 'react';

interface ReadyCheckProps {
  onReady: () => void;
}

function ReadyCheck({ onReady }: ReadyCheckProps) {
  const [noCount, setNoCount] = useState(0);

  const handleNo = () => {
    setNoCount(prev => prev + 1);
    if (noCount >= 2) {
      onReady();
    }
  };

  return (
    <div className="ready-container">
      <div className="sparkle-background">
        <Sparkles className="sparkle-float" />
        <Sparkles className="sparkle-float" />
        <Sparkles className="sparkle-float" />
      </div>

      <div className="ready-content">
        <h1 className="ready-title">
          Are you ready, Panduu? ✨
        </h1>

        <p className="ready-subtitle">
          Something special is waiting for you...
        </p>

        <div className="button-container">
          <button
            className="love-button yes-button"
            onClick={onReady}
          >
            <Heart className="button-icon" />
            Yes, I'm Ready!
          </button>

          <button
            className="love-button no-button"
            onClick={handleNo}
          >
            Not Yet
          </button>
        </div>

        {noCount > 0 && (
          <p className="ready-message">
            {noCount === 1 && "Come on, don't keep the surprise waiting! 💕"}
            {noCount === 2 && "Alright, let me show you anyway! 🌸"}
          </p>
        )}
      </div>
    </div>
  );
}

export default ReadyCheck;
