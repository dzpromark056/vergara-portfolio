import React from 'react';

export default function Contact({ isDark }) {
  return (
    <section id="contact" className="py-20 px-4 relative z-10">
      <div className="max-w-4xl mx-auto">
        <div className={`rounded-2xl ${isDark ? 'bg-gradient-to-r from-purple-900/40 to-blue-900/40 border-2 border-purple-500/40' : 'bg-gradient-to-r from-purple-100/40 to-blue-100/40 border border-purple-300'} backdrop-blur-lg p-12 hover:border-amber-400/60 transition-all duration-300 shadow-lg`}>
          <div className="relative">
            {/* Decorative accent */}
            <div className="absolute -top-2 -right-2 w-20 h-20 border-2 border-amber-400/30 rounded-full opacity-50"></div>

            <h2 className="text-4xl font-bold mb-4">Let's Build Something Amazing</h2>
            <p className={`mb-8 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              I'm open to collaborations, interesting projects, and opportunities. Let's connect and create something extraordinary together!
            </p>

            <div className="grid md:grid-cols-3 gap-6 pt-4">
              <a href="mailto:jhonmarkvergara@gmail.com" className={`flex items-center gap-4 p-4 rounded-lg ${isDark ? 'bg-slate-800/50 border border-purple-500/30 hover:border-amber-400/60 hover:bg-slate-700/60' : 'bg-white/50 border border-slate-300'} transition-all group`}>
                <div className="text-1xl group-hover:scale-110 transition-transform">📧</div>
                <div className='overflow-hidden'>
                  <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Email</p>
                  <p className="text-sm font-semibold hover:text-purple-400 transition-colors truncate">vergarajhonmark99@gmail.com</p>
                </div>
              </a>

              <div className={`flex items-center gap-4 p-4 rounded-lg ${isDark ? 'bg-slate-800/50 border border-purple-500/30' : 'bg-white/50 border border-slate-300'}`}>
                <div className="text-2xl">📍</div>
                <div>
                  <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Location</p>
                  <p className="font-semibold">Philippines</p>
                </div>
              </div>

              <div className={`flex items-center gap-4 p-4 rounded-lg ${isDark ? 'bg-slate-800/50 border border-purple-500/30' : 'bg-white/50 border border-slate-300'}`}>
                <div className="text-2xl">🚀</div>
                <div>
                  <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Status</p>
                  <p className="font-semibold text-purple-400">Let's Connect!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
