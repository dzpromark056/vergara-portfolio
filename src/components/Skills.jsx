import React from 'react';

export default function Skills({ isDark }) {
  const skillGroups = [
    {
      category: 'Frontend',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Vue.js']
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express', 'Python', 'PostgreSQL', 'MongoDB']
    },
    {
      category: 'Tools & Others',
      skills: ['Git', 'Docker', 'AWS', 'Firebase', 'Figma','Photoshop']
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 relative z-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">Skills & Technologies</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((skillGroup) => (
            <div
              key={skillGroup.category}
              className={`p-8 rounded-xl ${isDark ? 'bg-slate-800/30 border border-slate-700/50' : 'bg-slate-100/30 border border-slate-300'} backdrop-blur-sm hover:border-purple-500/50 transition-colors`}
            >
              <h3 className="text-xl font-bold mb-4 text-purple-400">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1 rounded-lg text-sm ${isDark ? 'bg-slate-700/50' : 'bg-slate-200/50'} hover:bg-purple-500/30 transition-colors`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
