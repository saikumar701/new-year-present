import { ArrowLeft, Sparkles, Star, Heart } from 'lucide-react';
import { useState } from 'react';

interface QAFeedbackPageProps {
  onBack: () => void;
}

function QAFeedbackPage({ onBack }: QAFeedbackPageProps) {
  const [rating, setRating] = useState<number>(0);
  const [journey, setJourney] = useState('');
  const [promise, setPromise] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div className="wish-container">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft className="back-icon" />
        Back
      </button>

      <div className="floating-hearts-wish">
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

        <h1 className="wish-title">One Last Thing… 💌</h1>

        {!submitted ? (
          <div className="wish-message-box">
            <p className="wish-paragraph">
              How much did you like this surprise? 🌟
            </p>

            <div className="stars-row">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  onClick={() => setRating(star)}
                  className="rating-star"
                  fill={rating >= star ? '#ffb703' : 'none'}
                />
              ))}
            </div>

            <p className="wish-paragraph">
              so wanna tell how you feel?Any wishes for me for us  justt tell anything 😭✨
            </p>
            <textarea
              className="wish-input"
              placeholder="Something you want to express..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <p className="wish-paragraph">How do you want our journey to be? 💕</p>
            <textarea
              className="wish-input"
              placeholder="Write from your heart..."
              value={journey}
              onChange={(e) => setJourney(e.target.value)}
            />

            <p className="wish-paragraph">Any promise you want to make? 🤍</p>
            <textarea
              className="wish-input"
              placeholder="A promise, a hope, a dream..."
              value={promise}
              onChange={(e) => setPromise(e.target.value)}
            />

            <p className="wish-paragraph">
              Anything you want to tell me this New Year? ✨
            </p>
            <textarea
              className="wish-input"
              placeholder="Something you want to express..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button className="wish-submit-button" onClick={handleSubmit}>
              Submit with Love 💖
            </button>
          </div>
        ) : (
          <div className="wish-message-box">
            <p className="wish-paragraph">
              Thank you for sharing your heart with me 🥹💞
            </p>
            <p className="wish-signature">
              Forever grateful,<br />
              With all my love 💕✨
            </p>
          </div>
        )}
      </div>

      {/* ✅ INLINE STYLES — SAFE FOR TS */}
      <style>{`
        .wish-message-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 18px;
          text-align: center;
        }

        .stars-row {
          display: flex;
          gap: 12px;
          justify-content: center;
        }

        .rating-star {
          width: 34px;
          height: 34px;
          cursor: pointer;
          stroke: #ffb703;
          transition: transform 0.2s ease;
        }

        .rating-star:hover {
          transform: scale(1.15);
        }

        .wish-input {
          width: 100%;
          max-width: 420px;
          min-height: 90px;
          padding: 12px 14px;
          border-radius: 12px;
          border: none;
          outline: none;
          resize: none;
          font-size: 0.95rem;
          background: rgba(255, 255, 255, 0.9);
          color: #333;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
        }

        .wish-submit-button {
          margin-top: 10px;
          padding: 14px 30px;
          border-radius: 999px;
          border: none;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          color: white;
          background: linear-gradient(135deg, #ff7eb3, #ff758c);
          box-shadow: 0 10px 25px rgba(255, 120, 180, 0.45);
          transition: all 0.25s ease;
        }

        .wish-submit-button:hover {
          transform: translateY(-2px) scale(1.03);
          box-shadow: 0 14px 30px rgba(255, 120, 180, 0.6);
        }

        .wish-submit-button:active {
          transform: scale(0.97);
        }
      `}</style>
    </div>
  );
}

export default QAFeedbackPage;
