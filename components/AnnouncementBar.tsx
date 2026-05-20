'use client';

import React, { useState, useEffect } from 'react';

const MESSAGES = [
  '🔥 Fresh Trends & Sunny Day Savings Await!',
  '🚚 Fastest Free Shipping Over UK',
  '🔒 Secure & Safe Checkout',
];

export const AnnouncementBar: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % MESSAGES.length);
        setIsVisible(true);
      }, 300); // Allow fade out to finish
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-red-600 text-white py-2 px-4 text-center text-xs sm:text-sm font-bold tracking-wide transition-all duration-300">
      <div
        className={`transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {MESSAGES[currentIndex]}
      </div>
    </div>
  );
};
