import { Music, Camera, Flower2, Gift, HeartHandshake } from 'lucide-react';

interface HappyNewYearProps {
  onNavigate: (
    page:
      | 'music'
      | 'gallery'
      | 'bouquet'
      | 'wish'
      | 'promise'
  ) => void;
}

function HappyNewYear({ onNavigate }: HappyNewYearProps) {
  return (
    <div className="newyear-container">
      <div className="fireworks-celebration">
        <div className="celebration-firework"></div>
        <div className="celebration-firework"></div>
        <div className="celebration-firework"></div>
        <div className="celebration-firework"></div>
      </div>

      <div className="floating-gifts">
        <div className="gift-icon">🎁</div>
        <div className="gift-icon">🎉</div>
        <div className="gift-icon">🎊</div>
        <div className="gift-icon">✨</div>
      </div>

      <div className="newyear-content">
        <h1 className="newyear-hero">Happy New Year 2026</h1>
        <h2 className="newyear-name">Adithi 💕</h2>

        <p className="newyear-message">
          Here's to new beginnings, beautiful moments, and endless memories together!
        </p>

        <div className="icon-grid">
          <div className="icon-card" onClick={() => onNavigate('music')}>
            <div className="icon-wrapper">
              <Music className="nav-icon" />
            </div>
            <span className="icon-label">Our Music</span>
          </div>

          <div className="icon-card" onClick={() => onNavigate('gallery')}>
            <div className="icon-wrapper">
              <Camera className="nav-icon" />
            </div>
            <span className="icon-label">Memories</span>
          </div>

          <div className="icon-card" onClick={() => onNavigate('bouquet')}>
            <div className="icon-wrapper">
              <Flower2 className="nav-icon" />
            </div>
            <span className="icon-label">For You</span>
          </div>

          <div className="icon-card" onClick={() => onNavigate('wish')}>
            <div className="icon-wrapper">
              <Gift className="nav-icon" />
            </div>
            <span className="icon-label">My Wish</span>
          </div>

          {/* 🌸 NEW PROMISE CARD */}
          <div className="icon-card" onClick={() => onNavigate('promise')}>
            <div className="icon-wrapper">
              <HeartHandshake className="nav-icon" />
            </div>
            <span className="icon-label">My Promise</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HappyNewYear;
