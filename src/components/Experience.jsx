import React from "react";
import { HiOutlineComputerDesktop } from "react-icons/hi2";
import { TbCode } from "react-icons/tb";
import { PiBookOpenTextBold } from "react-icons/pi";

export default function Experience() {
  const experiences = [
    {
      period: "May 2024 - Present",
      status: "Current",
      title: "Graphic Artist",
      company: "Freelance / Personal Projects",
      description:
        "Created visual designs for social media, branding, marketing materials, and digital campaigns. Focused on creative storytelling, brand consistency, and engaging visual content.",
      icon: <HiOutlineComputerDesktop size={32} />,
      active: true,
    },
    {
      period: "Jan 2023 - Apr 2024",
      title: "Front End Developer",
      company: "Academic Projects",
      description:
        "Developed multiple responsive web apps using React, TypeScript, and modern design systems.",
      icon: <TbCode size={32} />,
      active: false,
    },
    {
      period: "2021 - 2022",
      title: "Computer Science Student",
      company: "University",
      description:
        "Studied data structures, algorithms, software engineering, and web technologies.",
      icon: <PiBookOpenTextBold size={32} />,
      active: false,
    },
  ];

  return (
    <section
      id="experience"
      className="relative py-24 px-6 overflow-hidden bg-transparent"
    >
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 w-[500px] h-full bg-purple-500/10 blur-[180px]" />
        <div className="absolute right-0 top-0 w-[400px] h-full bg-blue-500/10 blur-[180px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-white mb-16">
          Experience
        </h2>

        <div className="space-y-10">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="grid grid-cols-[180px_80px_1fr] gap-6"
            >
              {/* Date */}
              <div className="text-right pt-2">
                <p className="text-slate-400 text-lg">
                  {exp.period}
                </p>

                {exp.status && (
                  <p className="text-purple-400 font-semibold mt-2">
                    {exp.status}
                  </p>
                )}
              </div>

              {/* Timeline */}
              <div className="relative">
                {/* Vertical Line */}
                {index !== experiences.length - 1 && (
                  <div
                    className={`absolute left-1/2 top-6 -translate-x-1/2 w-[2px] h-[250px]
                    ${
                      exp.active
                        ? "bg-gradient-to-b from-purple-500 to-blue-500"
                        : "bg-slate-700"
                    }`}
                  />
                )}

                {/* Circle */}
                <div
                  className={`absolute left-1/2 top-0 -translate-x-1/2 z-20 w-6 h-6 rounded-full border-2
                  ${
                    exp.active
                      ? "bg-purple-500 border-purple-300 shadow-[0_0_20px_rgba(168,85,247,0.9)]"
                      : "bg-[#020617] border-purple-500"
                  }`}
                />

                {/* Horizontal Connector */}
                <div
                  className={`absolute top-3 left-1/2 h-[2px] w-12
                  ${
                    exp.active
                      ? "bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.8)]"
                      : "bg-slate-700"
                  }`}
                />

                {/* Curved Connector */}
                <div
                  className={`absolute top-3 left-[calc(50%+48px)] w-6 h-6 border-r border-t rounded-tr-xl
                  ${
                    exp.active
                      ? "border-purple-500"
                      : "border-slate-700"
                  }`}
                />
              </div>

              {/* Card */}
              <div
                className={`
                  relative
                  overflow-hidden
                  rounded-3xl
                  border
                  ${
                    exp.active
                      ? "border-purple-500/60"
                      : "border-slate-800"
                  }
                  bg-[#081028]/80
                  backdrop-blur-xl
                  p-8
                  hover:border-purple-500/40
                  transition-all
                  duration-300
                `}
              >
                <div className="grid lg:grid-cols-[100px_1fr_1fr] gap-8 items-center">
                  {/* Icon */}
                  <div
                    className="
                      w-20 h-20
                      rounded-2xl
                      flex items-center justify-center
                      bg-slate-800/70
                      border border-slate-700
                      text-purple-400
                    "
                  >
                    {exp.icon}
                  </div>

                  {/* Title */}
                  <div>
                    <h3 className="text-3xl font-bold text-white">
                      {exp.title}
                    </h3>

                    <p className="text-slate-400 text-xl mt-2">
                      {exp.company}
                    </p>
                  </div>

                  {/* Description */}
                  <div>
                    <p className="text-slate-400 text-lg leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>

                {/* Glow */}
                {exp.active && (
                  <div className="absolute inset-0 bg-purple-500/[0.03] pointer-events-none" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}