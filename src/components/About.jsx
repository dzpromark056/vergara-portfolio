import React from 'react';

export default function About({ isDark }) {
  return (
    <section id="about" className="py-20 px-4 relative z-10">
      <div className="max-w-7xl mx-auto bg-white/10 backdrop-blur-[2px] rounded-2xl">
        <div className="flex flex-row justify-evenly gap-20 px-10">
          {/* Profile Image */}
          <div className="flex justify-center items-center ">
            <div className="relative">
              <div className="w-50 h-50 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 border-2 border-purple-500/30 flex items-center justify-center">
                <div className="text-9xl">👨‍💻</div>
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className="space-y-6 flex flex-row gap-20 ">
            <div className='py-13'>
                <h2 className="text-4xl font-bold text-violet-600 mb-2">About Me</h2>
                <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  I'm a passionate full-stack developer who loves building interactive<br /> web applications and learning platforms that empower users and make learning<br /> more engaging. I enjoy turning ideas into real-world solutions with clean code, <br /> intuitive design, and smooth animations.
                </p>
                 <div className="flex flex-wrap justify-start items-center gap-2 py-5">
                      <span className={`px-3 py-1 rounded-full text-sm ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'}`}>📍 Philippines</span>
                      <span className={`px-3 py-1 rounded-full text-sm ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'}`}>🎓 Computer Science Student</span>
                      <span className={`px-3 py-1 rounded-full text-sm ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'}`}>🚀 Lifelong Learner</span>
                 </div>
            </div>
            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 py-8">
              <div className={`p-6 rounded-xl ${isDark ? 'bg-slate-800/30 border-2 border-purple-500/40' : 'bg-slate-100/30 border border-slate-300'} backdrop-blur-sm hover:border-amber-400/60 transition-all group`}>
                <div className="text-3xl font-bold text-amber-400 group-hover:text-amber-300 transition-colors">5+</div>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Projects Built</p>
              </div>
              <div className={`p-6 rounded-xl ${isDark ? 'bg-slate-800/30 border-2 border-purple-500/40' : 'bg-slate-100/30 border border-slate-300'} backdrop-blur-sm hover:border-amber-400/60 transition-all group`}>
                <div className="text-3xl font-bold text-amber-400 group-hover:text-amber-300 transition-colors">2+</div>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Years of Coding</p>
              </div>
              <div className={`p-6 rounded-xl ${isDark ? 'bg-slate-800/30 border-2 border-blue-500/40' : 'bg-slate-100/30 border border-slate-300'} backdrop-blur-sm hover:border-blue-400/60 transition-all group`}>
                <div className="text-3xl font-bold text-blue-400 group-hover:text-blue-300 transition-colors">20+</div>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Technologies</p>
              </div>
              <div className={`p-6 rounded-xl ${isDark ? 'bg-slate-800/30 border-2 border-purple-500/40' : 'bg-slate-100/30 border border-slate-300'} backdrop-blur-sm hover:border-purple-400/60 transition-all group`}>
                <div className="text-3xl font-bold text-purple-400 group-hover:text-purple-300 transition-colors">100%</div>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Passion</p>
              </div>
            </div>           
          </div>
          
        </div>
           
      </div>
    </section>
  );
}
