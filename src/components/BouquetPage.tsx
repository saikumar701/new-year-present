import { ArrowLeft, Flower2, Heart } from 'lucide-react';

interface BouquetPageProps {
  onBack: () => void;
}

function BouquetPage({ onBack }: BouquetPageProps) {
  return (
    <div className="bouquet-container">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft className="back-icon" />
        Back
      </button>

      <div className="bouquet-content">
        <div className="flower-decoration">
          <Flower2 className="flower-icon" />
          <Flower2 className="flower-icon" />
          <Flower2 className="flower-icon" />
        </div>

        <div className="cat-bouquet">
          <div className="cute-cat">
            <div className="cat-face">
              <div className="cat-ears">
                <div className="ear left"></div>
                <div className="ear right"></div>
              </div>
              <div className="cat-head">
                <div className="cat-eyes">
                  <div className="eye left"></div>
                  <div className="eye right"></div>
                </div>
                <div className="cat-nose"></div>
                <div className="cat-whiskers">
                  <div className="whisker w1"></div>
                  <div className="whisker w2"></div>
                  <div className="whisker w3"></div>
                  <div className="whisker w4"></div>
                </div>
                <div className="cat-mouth">
                  <div className="mouth-left"></div>
                  <div className="mouth-right"></div>
                </div>
              </div>
            </div>
            <div className="cat-body">
              <div className="cat-paws">
                <div className="paw left-paw"></div>
                <div className="paw right-paw"></div>
              </div>
              <div className="bouquet-held">
                <span className="flower">🌹</span>
                <span className="flower">🌷</span>
                <span className="flower">🌺</span>
                <span className="flower">🌸</span>
                <span className="flower">🌼</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bouquet-message">
          <Heart className="message-heart" />
          <h1 className="bouquet-title">For You, Panduu 🌸</h1>
          <p className="bouquet-text">
            Just like these flowers, may your year bloom with happiness, love, and endless beautiful moments.
            You deserve all the colors of joy and the fragrance of success!
          </p>
          <p className="bouquet-signature">
            With all my love 💕
          </p>
        </div>
      </div>

      <div className="petals-falling">
        <div className="petal"></div>
        <div className="petal"></div>
        <div className="petal"></div>
        <div className="petal"></div>
        <div className="petal"></div>
      </div>
    </div>
  );
}

export default BouquetPage;
