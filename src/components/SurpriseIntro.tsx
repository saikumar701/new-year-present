import { Heart } from 'lucide-react';
import { useState } from 'react';

interface SurpriseIntroProps {
  onNext: () => void;
}

function SurpriseIntro({ onNext }: SurpriseIntroProps) {
  const [noCount, setNoCount] = useState(0);
  const [noButtonStyle, setNoButtonStyle] = useState({});

  const messages = [
    "Are you sure? 🥺",
    "Really? Come on! 💕",
    "Please say yes! 🌸",
    "Just click yes already! 💖"
  ];

  const handleNo = () => {
    setNoCount(prev => prev + 1);

    if (noCount < 3) {
      const randomX = Math.random() * 200 - 100;
      const randomY = Math.random() * 200 - 100;
      setNoButtonStyle({
        transform: `translate(${randomX}px, ${randomY}px)`,
        transition: 'transform 0.3s ease'
      });
    } else {
      onNext();
    }
  };

  return (
    <div className="surprise-container">
      <div className="floating-hearts">
        <Heart className="floating-heart" />
        <Heart className="floating-heart" />
        <Heart className="floating-heart" />
        <Heart className="floating-heart" />
      </div>

      <div className="surprise-content">
        <h1 className="surprise-title">
          Heyyy I got a surprise for u my ladyyy 💖
        </h1>

        <p className="surprise-subtitle">
          Do you want to see it, Panduu?
        </p>

        <div className="button-container">
          <button
            className="love-button yes-button"
            onClick={onNext}
          >
            <Heart className="button-icon" />
            Yes
          </button>

          <button
            className="love-button no-button"
            onClick={handleNo}
            style={noButtonStyle}
          >
            No
          </button>
        </div>

        {noCount > 0 && noCount < 3 && (
          <p className="no-message">
            {messages[noCount - 1]}
          </p>
        )}
      </div>
    </div>
  );
}

export default SurpriseIntro;