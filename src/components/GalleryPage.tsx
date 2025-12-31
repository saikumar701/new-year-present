import { ArrowLeft, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { useState } from 'react';
import pic1 from '../assets/pic1.jpeg';
import pic2 from '../assets/pic2.jpeg';
import pic3 from '../assets/pic3.jpeg';
import pic4 from '../assets/pic4.jpeg';



interface GalleryPageProps {
  onBack: () => void;
}

interface Photo {
  src: string;
  caption: string;
  alt: string;
}

function GalleryPage({ onBack }: GalleryPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const photos: Photo[] = [
    {
      src: pic1,
      caption: 'Our beautiful moments together 💕,Ofcourse its my fav pic, our first date 😭',
      alt: 'Couple memory 1'
    },
        {
      src: pic4,
      caption: '“Visiting all these temples with you makes me feel truly blessed, and it fills me with the wish to keep visiting more and more temples together, seeking endless blessings by your side.” 🌸',
      alt: 'Couple memory 4'
    },
    {
      src: pic2,
      caption: 'Every moment with you is special ✨ ,and thank you for making my bdy even more special 😭',
      alt: 'Couple memory 2'
    },
    {
      src: pic3,
      caption: 'Okayy😭,our first movie 🍿🎥 "The best day of 2025 i can say💖 ',
      alt: 'Couple memory 3'
    },
  ];

  const nextPhoto = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <div className="gallery-container">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft className="back-icon" />
        Back
      </button>

      <div className="gallery-content">
        <div className="gallery-header">
          <h1 className="gallery-title">Our Memories 📷</h1>
          <p className="gallery-subtitle">Beautiful moments captured forever</p>
        </div>

        <div className="slideshow">
          <button className="nav-arrow left-arrow" onClick={prevPhoto}>
            <ChevronLeft />
          </button>

          <div className="photo-frame">
            <img
              src={photos[currentIndex].src}
              alt={photos[currentIndex].alt}
              className="gallery-photo"
            />
            <div className="photo-caption">
              <Heart className="caption-icon" />
              <p>{photos[currentIndex].caption}</p>
            </div>
          </div>

          <button className="nav-arrow right-arrow" onClick={nextPhoto}>
            <ChevronRight />
          </button>
        </div>

        <div className="photo-dots">
          {photos.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to photo ${index + 1}`}
            />
          ))}
        </div>

        <p className="gallery-note">
          hope i choosed good pics of ours 💖
        </p>
      </div>

      <div className="sparkles-decoration">
        <span className="sparkle">✨</span>
        <span className="sparkle">✨</span>
        <span className="sparkle">✨</span>
      </div>
    </div>
  );
}

export default GalleryPage;
