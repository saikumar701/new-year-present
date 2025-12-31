import { ArrowLeft, Heart, Sparkles, Star } from 'lucide-react';

interface WishPageProps {
  onBack: () => void;
}

function WishPage({ onBack }: WishPageProps) {
  return (
    <div className="wish-container">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft className="back-icon" />
        Back
      </button>

      <div className="confetti-animation">
        <div className="confetti"></div>
        <div className="confetti"></div>
        <div className="confetti"></div>
        <div className="confetti"></div>
        <div className="confetti"></div>
        <div className="confetti"></div>
        <div className="confetti"></div>
        <div className="confetti"></div>
      </div>

      <div className="floating-hearts-wish">
        <Heart className="heart-float" />
        <Heart className="heart-float" />
        <Heart className="heart-float" />
        <Heart className="heart-float" />
      </div>

      <div className="wish-content">
        <div className="wish-header">
          <Sparkles className="wish-icon" />
          <Star className="wish-icon" />
          <Sparkles className="wish-icon" />
        </div>

        <h1 className="wish-title">My Wish for You, Adithi 💖</h1>

        <div className="wish-message-box">
          <p className="wish-paragraph">
            As we step into this brand new year together, my dearest Panduu,
            I wish for you a year filled with endless joy, boundless love, and magical moments.
          </p>

          <p className="wish-paragraph">
            May every sunrise bring you new hope, every sunset paint your world with peace,
            and every moment in between be sprinkled with the kind of happiness that makes your heart dance.
          </p>

          <p className="wish-paragraph">
            I wish for all your dreams to take flight, for your laughter to echo through every day,
            and for our bond to grow stronger with each passing moment.
          </p>

          <p className="wish-paragraph">
            You make my world brighter, and I'm so grateful to have you in my life.
            Here's to making 2026 our most beautiful year yet!
          </p>

          <p className="wish-signature">
            Forever yours,<br />
            With all my heart 💕✨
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

export default WishPage;
