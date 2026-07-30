import React from "react";

export default function About({ isDark }) {
  const stats = [
    {
      value: "5+",
      label: "Projects Built",
      color: "text-amber-400",
      border: "border-purple-500/40",
      hover: "hover:border-amber-400/60",
    },
    {
      value: "2+",
      label: "Years of Coding",
      color: "text-amber-400",
      border: "border-purple-500/40",
      hover: "hover:border-amber-400/60",
    },
    {
      value: "20+",
      label: "Technologies",
      color: "text-blue-400",
      border: "border-blue-500/40",
      hover: "hover:border-blue-400/60",
    },
    {
      value: "100%",
      label: "Passion",
      color: "text-purple-400",
      border: "border-purple-500/40",
      hover: "hover:border-purple-400/60",
    },
  ];

  return (
    <section id="about" className="py-20 px-5 relative z-10">
      <div className="max-w-6xl mx-auto rounded-3xl bg-white/10 backdrop-blur-sm p-8 lg:p-12">

        <div className="grid lg:grid-cols-[220px_1fr_280px] gap-12 items-center">

          {/* Avatar */}
          <div className="flex justify-center">
            <div className="w-56 h-56 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 border-2 border-purple-500/40 flex items-center justify-center">
              <span className="text-8xl">👨‍💻</span>
            </div>
          </div>

          {/* About */}
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-violet-600 mb-5">
              About Me
            </h2>

            <p
              className={`leading-8 text-lg max-w-2xl ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              I'm a passionate full-stack developer who loves building
              interactive web applications and learning platforms that empower
              users and make learning more engaging. I enjoy turning ideas into
              real-world solutions with clean code, intuitive design, and smooth
              animations.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              {[
                "📍 Philippines",
                "🎓 Computer Science Student",
                "🚀 Lifelong Learner",
              ].map((item) => (
                <span
                  key={item}
                  className={`px-4 py-2 rounded-full text-sm ${
                    isDark
                      ? "bg-slate-800 text-slate-300"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="w-full">
            <div className="grid grid-cols-2 gap-4">

              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className={`
                    min-h-[140px]
                    rounded-2xl
                    p-5
                    flex
                    flex-col
                    justify-center
                    items-center
                    text-center
                    backdrop-blur-sm
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    ${stat.hover}
                    ${
                      isDark
                        ? `bg-slate-800/30 border-2 ${stat.border}`
                        : "bg-slate-100/30 border border-slate-300"
                    }
                  `}
                >
                  <h3 className={`text-4xl font-bold ${stat.color}`}>
                    {stat.value}
                  </h3>

                  <p
                    className={`mt-2 text-sm leading-tight ${
                      isDark ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}