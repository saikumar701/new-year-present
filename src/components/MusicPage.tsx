import { ArrowLeft, Play, Pause, SkipForward, SkipBack } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

// Import songs and covers from src/assets
import song1 from '../assets/audio/song1.mp3';
import song2 from '../assets/audio/song2.mp3';
import song3 from '../assets/audio/song3.mp3';

import cover1 from '../assets/covers/song1.jpg';
import cover2 from '../assets/covers/song2.jpg';
import cover3 from '../assets/covers/song3.jpg';

interface MusicPageProps {
  onBack: () => void;
}

interface Song {
  title: string;
  artist: string;
  src: string;
  cover: string;
}

function MusicPage({ onBack }: MusicPageProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);

  const songs: Song[] = [
    { title: 'I KNOW THIS IS YOUR FAV SONG 😭', artist: 'A.R. Rahman, Sid Sriram, Issrath Quadhri, Ramajogayya Sastry', src: song1, cover: cover1 },
    { title: 'SONG I DEDICATED 💖,to you', artist: 'Vishal Mishra, Hansika Pareek, Raj Shekhar', src: song2, cover: cover2 },
    { title: 'i forgot to say ,but this is my fav song too😭💖', artist: 'Sid Sriram, Kittu Vissapragada', src: song3, cover: cover3 },
  ];

  // Play audio when song changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(() => {
          console.log('Audio playback failed');
        });
      }
    }
  }, [currentSongIndex]);

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          console.log('Audio playback failed');
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextSong = () => {
    setCurrentSongIndex((prev) => (prev + 1) % songs.length);
    setIsPlaying(false);
  };

  const prevSong = () => {
    setCurrentSongIndex((prev) => (prev - 1 + songs.length) % songs.length);
    setIsPlaying(false);
  };

  return (
    <div className="music-container">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft className="back-icon" />
        Back
      </button>

      <div className="music-content">
        {/* Album art / logo */}
        <div className="music-header">
          <img
            src={songs[currentSongIndex].cover}
            alt="Album Art"
            className={`album-art-image ${isPlaying ? 'spinning' : ''}`}
          />
          <h1 className="music-title">Favorite Songs 🎵</h1>
          <p className="music-subtitle">The melodies that remind me of us & you</p>
        </div>

        {/* Song info */}
        <div className="song-info">
          <h2 className="song-title">{songs[currentSongIndex].title}</h2>
          <p className="song-artist">{songs[currentSongIndex].artist}</p>
        </div>

        {/* Player controls */}
        <div className="player-controls">
          <button className="control-button" onClick={prevSong}>
            <SkipBack />
          </button>
          <button className="control-button play-button" onClick={togglePlayPause}>
            {isPlaying ? <Pause /> : <Play />}
          </button>
          <button className="control-button" onClick={nextSong}>
            <SkipForward />
          </button>
        </div>

        <p className="music-note">
          Add your favorite songs to <code>src/assets/audio/</code> and covers to <code>src/assets/covers/</code>
        </p>

        <audio
          ref={audioRef}
          src={songs[currentSongIndex].src}
          onEnded={nextSong}
        />
      </div>

      {/* Decorative music notes */}
      <div className="music-notes-decoration">
        <span className="note">♪</span>
        <span className="note">♫</span>
        <span className="note">♪</span>
        <span className="note">♫</span>
      </div>

      {/* --- CSS can be placed in your global CSS or module --- */}
      <style>{`
        .music-container {
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          font-family: 'Poppins', sans-serif;
        }

        .back-button {
          display: flex;
          align-items: center;
          margin-bottom: 20px;
          font-size: 16px;
          cursor: pointer;
        }

        .music-content {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .album-art-image {
          width: 180px;
          height: 180px;
          border-radius: 50%;
          object-fit: cover;
          box-shadow: 0 10px 20px rgba(0,0,0,0.3);
          margin-bottom: 15px;
        }

        .album-art-image.spinning {
          animation: spin 6s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .song-info {
          text-align: center;
          margin-bottom: 15px;
        }

        .player-controls {
          display: flex;
          gap: 15px;
          margin-bottom: 10px;
        }

        .control-button {
          background: #ffdee1;
          border: none;
          padding: 10px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        }

        .play-button {
          background: #ffc0cb;
        }

        .music-note {
          font-size: 12px;
          color: #555;
          margin-top: 10px;
        }

        .music-notes-decoration {
          display: flex;
          gap: 5px;
          margin-top: 20px;
          font-size: 20px;
          color: #ff69b4;
        }
      `}</style>
    </div>
  );
}

export default MusicPage;
