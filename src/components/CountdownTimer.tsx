import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

interface CountdownTimerProps {
  onComplete: () => void;
  testMode?: boolean; // ✅ added
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function CountdownTimer({ onComplete, testMode = false }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const targetDate = testMode
      ? new Date(Date.now() + 10_000) // 🔥 10 seconds from now
      : new Date('2026-01-01T00:00:00+05:30'); // 🎆 real New Year IST

    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / (1000 * 60)) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      } else {
        setIsComplete(true);
        setTimeout(onComplete, 2000);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [onComplete, testMode]);

  return (
    <div className="countdown-container">
      <div className="fireworks-bg">
        <div className="firework"></div>
        <div className="firework"></div>
        <div className="firework"></div>
      </div>

      <div className="countdown-content">
        <Sparkles className="sparkle-icon" />

        <h1 className="countdown-title">
          {isComplete ? 'Happy New Year 2026!' : 'Countdown to New Year 2026'}
        </h1>

        <div className="timer-grid">
          {(['days', 'hours', 'minutes', 'seconds'] as const).map((unit) => (
            <div key={unit} className="timer-unit">
              <div className="timer-number">
                {String(timeLeft[unit]).padStart(2, '0')}
              </div>
              <div className="timer-label">{unit}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CountdownTimer;
