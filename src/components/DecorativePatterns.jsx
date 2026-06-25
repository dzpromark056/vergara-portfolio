import React from 'react';

export default function DecorativePatterns() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Top-left geometric pattern */}
      <svg className="absolute top-0 left-0 w-96 h-96 opacity-30" viewBox="0 0 400 400">
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d4af37" />
            <stop offset="50%" stopColor="#aa8c2c" />
            <stop offset="100%" stopColor="#8b7520" />
          </linearGradient>
        </defs>

        {/* Diamond patterns */}
        <g stroke="url(#goldGradient)" strokeWidth="1.5" fill="none">
          {/* Large diamond */}
          <polygon points="100,20 180,100 100,180 20,100" />
          {/* Nested diamonds */}
          <polygon points="100,50 150,100 100,150 50,100" />
          {/* Grid lines */}
          <line x1="20" y1="20" x2="180" y2="180" />
          <line x1="180" y1="20" x2="20" y2="180" />

          {/* Second diamond set */}
          <polygon points="250,80 330,160 250,240 170,160" />
          <polygon points="250,120 290,160 250,200 210,160" />

          {/* Connecting lines */}
          <line x1="100" y1="180" x2="250" y2="80" strokeOpacity="0.5" />
          <line x1="20" y1="100" x2="170" y2="160" strokeOpacity="0.5" />
        </g>
      </svg>

      {/* Bottom-right starburst pattern */}
      <svg className="absolute bottom-20 right-20 w-32 h-32 opacity-40" viewBox="0 0 200 200">
        <defs>
          <radialGradient id="starGradient">
            <stop offset="0%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#8b7520" />
          </radialGradient>
        </defs>

        {/* Central circle */}
        <circle cx="100" cy="100" r="8" fill="url(#starGradient)" />

        {/* Rays */}
        <g stroke="url(#starGradient)" strokeWidth="1.5" opacity="0.7">
          <line x1="100" y1="20" x2="100" y2="60" />
          <line x1="100" y1="140" x2="100" y2="180" />
          <line x1="20" y1="100" x2="60" y2="100" />
          <line x1="140" y1="100" x2="180" y2="100" />

          <line x1="35" y1="35" x2="65" y2="65" />
          <line x1="135" y1="135" x2="165" y2="165" />
          <line x1="165" y1="35" x2="135" y2="65" />
          <line x1="65" y1="135" x2="35" y2="165" />
        </g>
      </svg>

      {/* Top-right geometric accents */}
      <svg className="absolute top-40 right-10 w-48 h-48 opacity-25" viewBox="0 0 200 200">
        <defs>
          <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#6b5d1f" />
          </linearGradient>
        </defs>

        <g stroke="url(#accentGradient)" strokeWidth="1" fill="none" opacity="0.6">
          <rect x="20" y="20" width="160" height="160" />
          <rect x="40" y="40" width="120" height="120" />
          <rect x="60" y="60" width="80" height="80" />

          <line x1="20" y1="100" x2="180" y2="100" />
          <line x1="100" y1="20" x2="100" y2="180" />
        </g>
      </svg>

      {/* Gradient blur circles */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl"></div>
    </div>
  );
}
