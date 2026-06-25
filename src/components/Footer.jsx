import React from 'react';

export default function Footer({ isDark }) {
  return (
    <footer className={`${isDark ? 'border-t border-amber-400/20 bg-slate-900/50' : 'border-t border-slate-300'} py-12 px-4 relative z-10 backdrop-blur-sm`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between flex-wrap gap-6">
          <div>
            <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'} mb-1`}>
              © 2024 Jhon Mark Vergara. All rights reserved.
            </p>
            <p className={`text-sm ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
              Crafted with precision and creativity
            </p>
          </div>
          <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Built with <span className="text-red-500">❤️</span> and lots of <span className="text-amber-400">☕</span>
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`p-3 rounded-full ${isDark ? 'bg-slate-800/50 hover:bg-slate-700 border border-purple-500/30' : 'hover:bg-slate-200'} transition-all hover:scale-110 transform`}
            title="Back to top"
          >
            <span className="text-xl">↑</span>
          </button>
        </div>

        {/* Decorative line */}
        <div className={`mt-8 h-px ${isDark ? 'bg-gradient-to-r from-transparent via-amber-400/30 to-transparent' : 'bg-slate-300'}`}></div>
      </div>
    </footer>
  );
}
