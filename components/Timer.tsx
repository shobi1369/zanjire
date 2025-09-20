
import React, { useState, useEffect } from 'react';

interface TimerProps {
  duration: number; // in seconds
}

const Timer: React.FC<TimerProps> = ({ duration }) => {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    setProgress(100);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev <= 0) {
          clearInterval(interval);
          return 0;
        }
        return prev - 100 / (duration * 20); // Update 20 times per second
      });
    }, 50); // 1000ms / 20 = 50ms

    return () => clearInterval(interval);
  }, [duration]);

  const getBarColor = () => {
    if (progress > 60) return 'bg-green-500';
    if (progress > 25) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="w-full bg-gray-700 rounded-full h-2.5 mb-4">
      <div
        className={`h-2.5 rounded-full transition-all duration-100 ease-linear ${getBarColor()}`}
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};

export default Timer;
