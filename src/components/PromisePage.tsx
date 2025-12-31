import { ArrowLeft, HeartHandshake, Sparkles, Star, Heart } from 'lucide-react';

interface PromisePageProps {
  onBack: () => void;
}

function PromisePage({ onBack }: PromisePageProps) {
  return (
    <div className="wish-container">
      {/* Back button */}
      <button className="back-button" onClick={onBack}>
        <ArrowLeft className="back-icon" />
        Back
      </button>

      {/* Confetti */}
      <div className="confetti-animation">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="confetti"></div>
        ))}
      </div>

      {/* Floating hearts */}
      <div className="floating-hearts-wish">
        <Heart className="heart-float" />
        <Heart className="heart-float" />
        <Heart className="heart-float" />
        <Heart className="heart-float" />
      </div>

      {/* Main content */}
      <div className="wish-content">
        <div className="wish-header">
          <Sparkles className="wish-icon" />
          <HeartHandshake className="wish-icon" />
          <Sparkles className="wish-icon" />
        </div>

        <h1 className="wish-title">My Promise to You, Panduu 💞</h1>

        <div className="wish-message-box">
          <p className="wish-paragraph">
            I promise to always be by your side, supporting you through every moment —
            through every smile, every tear, and every dream you hold close to your heart.
          </p>

          <p className="wish-paragraph">
            I know the past few days may have felt overwhelming, but remember this —
            when you know, you know. And I know you deserve all the love, warmth,
            happiness, and magic this world can offer.
          </p>

          <p className="wish-paragraph">
            Through every high and every low, I promise to be there —
            cheering for you, lifting you up, believing in you,
            and standing beside you no matter what.
          </p>

          <p className="wish-paragraph">
            Let’s walk into this New Year together —
            hand in hand, hearts aligned, creating memories,
            laughter, and endless joy along the way.
          </p>

          <p className="wish-signature">
            Always yours,<br />
            With all my love 💕✨
          </p>
        </div>

        <div className="wish-stars">
          <Star className="star-decoration" />
          <Star className="star-decoration" />
          <Star className="star-decoration" />
        </div>
      </div>
    </div>
  );
}

export default PromisePage;
