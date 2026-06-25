import React from 'react';

export default function Hero({ isDark }) {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-32 pb-20 px-4 relative">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Left content */}
        <div className="space-y-8 relative z-10">
          {/* Greeting */}
          <div>
            <p className="text-base md:text-lg text-purple-400 font-medium mb-4">Kumusta! 👋 I'm</p>

            {/* Name */}
            <div className="mb-0">
              <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
                Jhon Mark
              </h1>
            </div>

            {/* Last name with gradient */}
            <div className="mb-8">
              <h2 className="text-6xl md:text-7xl font-bold leading-tight bg-gradient-to-r from-purple-400 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                Vergara
              </h2>
            </div>
          </div>

          {/* Subtitle */}
          <div className="space-y-4">
            <h3 className="text-lg md:text-xl font-semibold text-gray-300">
              Building Interactive Web Apps & Learning Platforms
            </h3>
            <p className="text-base text-gray-400 leading-relaxed max-w-md">
              I craft modern, scalable, and interactive digital experiences that make complex ideas simple and engaging.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105 border border-purple-400/40 flex items-center gap-2 group">
              <span>View My Work</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
            <button className="px-8 py-3 border-2 border-gray-500 rounded-full font-semibold text-gray-300 hover:border-purple-400 hover:text-purple-400 transition-all flex items-center gap-2 group">
              <span>Download Resume</span>
              <span className="group-hover:translate-y-1 transition-transform">↓</span>
            </button>
          </div>

          {/* Tech Stack */}
          <div className="pt-8 border-t border-gray-700/50">
            <p className="text-xs font-bold text-gray-500 mb-4 tracking-widest uppercase">Tech I Work With</p>
            <div className="flex flex-wrap gap-3">
              <div className="px-3 py-2 rounded-lg bg-slate-800/40 border border-slate-700/60 text-sm flex items-center gap-1 hover:border-purple-400/60 transition-colors cursor-pointer">
                <span className="text-lg">⚛️</span>
                <span>React</span>
              </div>
              <div className="px-3 py-2 rounded-lg bg-slate-800/40 border border-slate-700/60 text-sm flex items-center gap-1 hover:border-purple-400/60 transition-colors cursor-pointer">
                <span className="text-lg">∠</span>
                <span>React Native</span>
              </div>
              <div className="px-3 py-2 rounded-lg bg-slate-800/40 border border-slate-700/60 text-sm flex items-center gap-1 hover:border-purple-400/60 transition-colors cursor-pointer">
                <span className="text-lg">☁️</span>
                <span>AWS</span>
              </div>
              <div className="px-3 py-2 rounded-lg bg-slate-800/40 border border-slate-700/60 text-sm flex items-center gap-1 hover:border-purple-400/60 transition-colors cursor-pointer">
                <span className="text-lg">🟢</span>
                <span>Node.js</span>
              </div>
              <div className="px-3 py-2 rounded-lg bg-slate-800/40 border border-slate-700/60 text-sm flex items-center gap-1 hover:border-purple-400/60 transition-colors cursor-pointer">
                <span className="font-bold text-sm">TS</span>
                <span>Express</span>
              </div>
              <div className="px-3 py-2 rounded-lg bg-slate-800/40 border border-slate-700/60 text-sm flex items-center gap-1 hover:border-purple-400/60 transition-colors cursor-pointer">
                <span className="text-lg">⚙️</span>
                <span>Others</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Detailed Isometric 3D Illustration */}
        <div className="relative h-full min-h-96 flex items-center justify-center">
          {/* Background card */}
          <div className={`absolute inset-0 rounded-3xl border-2 border-purple-500/30 ${isDark ? 'bg-slate-800/20' : 'bg-white/20'} backdrop-blur-xl`}></div>

          {/* Isometric illustration SVG */}
          <svg className="w-full h-full max-w-md" viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
            <defs>
              {/* Gradients */}
              <linearGradient id="laptopScreen" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e40af" />
                <stop offset="100%" stopColor="#0c1540" />
              </linearGradient>
              <linearGradient id="laptopBezel" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1a2940" />
                <stop offset="100%" stopColor="#0f1820" />
              </linearGradient>
            </defs>

            {/* Laptop - Main Body (3D isometric) */}
            <g>
              {/* Left side of laptop base */}
              <polygon points="80,200 80,320 180,380 180,260" fill="#0c1015" stroke="#7c3aed" strokeWidth="1.5" opacity="0.6" />

              {/* Right side of laptop base */}
              <polygon points="180,260 180,380 420,380 420,260" fill="#1a1f2e" stroke="#6b21a8" strokeWidth="1.5" opacity="0.5" />

              {/* Top edge of base */}
              <polygon points="80,200 180,260 420,260 320,200" fill="#262d3d" stroke="#7c3aed" strokeWidth="1.5" opacity="0.7" />
            </g>

            {/* Laptop Screen */}
            <g>
              {/* Screen bezel */}
              <polygon points="100,80 100,180 400,180 400,80" fill="url(#laptopBezel)" stroke="#a855f7" strokeWidth="2.5" />

              {/* Screen display area */}
              <polygon points="120,100 120,170 380,170 380,100" fill="url(#laptopScreen)" stroke="#a855f7" strokeWidth="1.5" />

              {/* Code window */}
              <rect x="130" y="110" width="240" height="50" fill="#0c1540" stroke="#7c3aed" strokeWidth="1" opacity="0.8" rx="2" />

              {/* Code syntax highlighting */}
              <g strokeWidth="0.8" opacity="0.9">
                {/* Red keyword */}
                <line x1="135" y1="120" x2="165" y2="120" stroke="#f87171" />
                {/* Blue text */}
                <line x1="170" y1="120" x2="230" y2="120" stroke="#60a5fa" />

                {/* Green function */}
                <line x1="135" y1="130" x2="220" y2="130" stroke="#4ade80" />
                {/* Purple brackets */}
                <line x1="225" y1="130" x2="240" y2="130" stroke="#c084fc" />

                {/* Orange text */}
                <line x1="135" y1="140" x2="250" y2="140" stroke="#fb923c" />

                {/* Multiple colors */}
                <line x1="135" y1="150" x2="360" y2="150" stroke="#10b981" />
                {/* Comment */}
                <line x1="360" y1="150" x2="370" y2="150" stroke="#64748b" />

                {/* Last line */}
                <line x1="135" y1="160" x2="310" y2="160" stroke="#f59e0b" />
              </g>

              {/* Window controls - red, yellow, green dots */}
              <circle cx="135" cy="112" r="1.5" fill="#ef4444" />
              <circle cx="142" cy="112" r="1.5" fill="#eab308" />
              <circle cx="149" cy="112" r="1.5" fill="#22c55e" />
            </g>

            {/* Chart visualization - floating left */}
            <g transform="translate(50, 280)">
              {/* Chart background */}
              <rect x="0" y="0" width="110" height="100" fill="rgba(15, 23, 42, 0.7)" stroke="#d4af37" strokeWidth="1.5" rx="6" opacity="0.9" />

              {/* Chart axes */}
              <line x1="10" y1="85" x2="100" y2="85" stroke="#9ca3af" strokeWidth="1" opacity="0.6" />
              <line x1="10" y1="10" x2="10" y2="85" stroke="#9ca3af" strokeWidth="1" opacity="0.6" />

              {/* Bar chart - gold bars */}
              <rect x="18" y="60" width="14" height="25" fill="#fbbf24" opacity="0.9" rx="1" />
              <rect x="37" y="40" width="14" height="45" fill="#fbbf24" opacity="0.9" rx="1" />
              <rect x="56" y="50" width="14" height="35" fill="#fbbf24" opacity="0.9" rx="1" />
              <rect x="75" y="25" width="14" height="60" fill="#f59e0b" opacity="0.9" rx="1" />
            </g>

            {/* Side panel - floating right */}
            <g transform="translate(380, 260)">
              {/* Panel background */}
              <rect x="0" y="0" width="60" height="90" fill="rgba(88, 28, 135, 0.5)" stroke="#a855f7" strokeWidth="1.5" rx="4" opacity="0.85" />

              {/* Panel content lines */}
              <line x1="8" y1="12" x2="52" y2="12" stroke="#a855f7" strokeWidth="1" opacity="0.7" />
              <line x1="8" y1="25" x2="52" y2="25" stroke="#a855f7" strokeWidth="1" opacity="0.7" />
              <line x1="8" y1="38" x2="52" y2="38" stroke="#a855f7" strokeWidth="1" opacity="0.6" />
              <line x1="8" y1="51" x2="52" y2="51" stroke="#a855f7" strokeWidth="1" opacity="0.6" />

              {/* Toggle switch */}
              <rect x="8" y="60" width="20" height="10" fill="rgba(168, 85, 247, 0.4)" stroke="#a855f7" strokeWidth="1" rx="5" />
              <circle cx="16" cy="65" r="3" fill="#a855f7" />
            </g>

            {/* Code brackets icon - floating top right */}
            <g transform="translate(340, 90)">
              <g stroke="#a855f7" strokeWidth="2.5" fill="none" opacity="0.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M 15 5 L 5 20 L 15 35" />
                <path d="M 5 5 L 15 20 L 5 35" />
              </g>
            </g>

            {/* Decorative geometric circles */}
            <circle cx="100" cy="350" r="10" fill="none" stroke="#d4af37" strokeWidth="1.5" opacity="0.6" />
            <circle cx="320" cy="320" r="8" fill="none" stroke="#a855f7" strokeWidth="1" opacity="0.5" />
          </svg>

          {/* Quote box - positioned at bottom */}
          <div className={`absolute bottom-8 left-8 right-8 p-5 rounded-xl ${isDark ? 'bg-slate-900/80 border-2 border-purple-500/50' : 'bg-white/80 border border-slate-300'} backdrop-blur-lg`}>
            <p className={`text-sm italic ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              <span className="mr-2">💬</span>"Code is my craft. Curiosity is my compass."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
