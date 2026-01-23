import React, { useState, useEffect } from 'react';

interface TopPromoBarProps {
  /** Initial countdown time in seconds (default: 24 hours) */
  initialTimeSeconds?: number;
  /** Whether to hide on mobile devices (default: true) */
  hideOnMobile?: boolean;
}

export const TopPromoBar: React.FC<TopPromoBarProps> = ({
  initialTimeSeconds = 24 * 60 * 60, // 24 hours default
  hideOnMobile = true,
}) => {
  const [timeRemaining, setTimeRemaining] = useState<number>(initialTimeSeconds);

  useEffect(() => {
    // Countdown timer - decrements every second
    const timer = setInterval(() => {
      setTimeRemaining((prevTime) => {
        if (prevTime <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format time as HH:MM:SS
  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div className={`w-full ${hideOnMobile ? 'hidden sm:block' : ''}`}>
      {/* Teal Promotional Bar */}
      <div className="bg-teal-600 text-white py-2 px-4 text-center text-sm font-medium">
        Convertible Cribs
      </div>

      {/* Yellow Promotional Bar with Timer */}
      <div className="bg-yellow-400 text-gray-900 py-2 px-4 text-center">
        <div className="flex items-center justify-center gap-2 text-sm font-semibold">
          <span>10% OFF</span>
          <span className="text-gray-700">|</span>
          <span className="font-mono">{formatTime(timeRemaining)}</span>
        </div>
      </div>
    </div>
  );
};
