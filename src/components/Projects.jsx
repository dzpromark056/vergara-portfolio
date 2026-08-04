import React from 'react';
import { FiExternalLink } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';

export default function Projects({ isDark }) {
  const projects = [
          {
          title: 'System Design Studio',
          description:
            'A visual editor for designing cloud architectures and distributed systems, with an interactive simulation engine — animated request packets flow across connections in real time, with live CPU/memory/latency metrics, per-node failure injection, boundary grouping (VPC/cluster containers), and one-click auto-layout.',
          tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Flow', 'Zustand'],
          image: '/project-image/system-design.png',
          demo: 'https://system-design-studio-two.vercel.app',
          github: 'system-design-studio-52mheih18-jhon-mark-vergaras-projects.vercel.app',
    },
    {
      title: 'NovaSwap',
      description:
        'A decentralized exchange (DEX) with a custom constant-product AMM — swap tokens, provide liquidity, and track pool analytics, all running on live smart contracts on Ethereum Sepolia testnet.',
      tech: ['React', 'Solidity', 'Ethers.js', 'Hardhat', 'Tailwind CSS'],
      image: '/project-image/NovaSwap.png',
      demo: 'https://nova-swap-phi.vercel.app',
      github: 'nova-swap-git-main-jhon-mark-vergaras-projects.vercel.app',
    },
      {
      title: 'AI Model Simulator',
      description:
        'An interactive AWS Cloud Architecture Simulator with a 3D animated canvas for designing, validating, and visualizing cloud infrastructure. Features real-time connection validation against AWS best practices, animated data-flow edges, drag-and-drop service nodes, and a full undo/redo history system.',
      tech: ['React', 'JavaScript', 'SVG Animation', 'CSS 3D Transforms', 'Vite'],
      image: '/project-image/AI-Model.png',
      demo: 'https://ai-model-simulator.vercel.app',
      github:
        'https://ai-model-simulator-git-main-jhon-mark-vergaras-projects.vercel.app',
    },
    {
      title: 'Network Simulator',
      description:
        'An interactive network simulation platform that visualizes how devices communicate across a network. Build custom topologies, configure routers, switches, and hosts, simulate packet transmission, and analyze routing behavior to better understand networking concepts and protocols.',
      tech: ['React', 'JavaScript', 'Tailwind CSS', 'React Flow', 'Framer Motion'],
      image: '/project-image/network-simulator.png',
      demo: 'https://networ-simulator.vercel.app',
      github: 'https://main-git-main-jhon-mark-vergaras-projects.vercel.app',
    },
    {
      title: 'DSA Learning Platform',
      description:
        'An interactive platform to learn Data Structures & Algorithms with animated visualizations and step-by-step explanations.',
      tech: ['React', 'TypeScript', 'Tailwind CSS'],
      image: '/project-image/DSA-Learn.png',
      demo: 'https://dsa-learn-seven.vercel.app',
      github: 'https://dsa-learn-seven.vercel.app',
    },
    {
      title: 'AWS Visualizer',
      description:
        'A hands-on AWS learning simulator that allows users to build, configure, and visualize cloud architectures.',
      tech: ['React', 'TypeScript', 'AWS SDK'],
      image: '/project-image/AWS-Virtual.png',
      demo: 'https://aws-architect-simulator.vercel.app',
      github:
        'https://github.com/dzpromark056/AWS-ARCHITECT-SIMULATOR',
    },
 
  ];

  return (
    <section id="projects" className="py-20 px-4 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl font-bold">Featured Projects</h2>

          <a
            href="https://github.com/dzpromark056"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-400 hover:text-purple-300 transition-colors"
          >
            View All Projects →
          </a>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              onClick={() => window.open(project.demo, '_blank')}
              className={`rounded-2xl overflow-hidden cursor-pointer ${
                isDark
                  ? 'bg-slate-800/30 border-2 border-purple-500/30'
                  : 'bg-slate-100/30 border border-slate-300'
              } backdrop-blur-sm hover:border-purple-400/60 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20 hover:-translate-y-2 group`}
            >
              {/* Project Image */}
            
                    <div
                      className={`h-48 flex items-center justify-center overflow-hidden ${
                        isDark
                          ? 'bg-gradient-to-br from-slate-700/50 to-slate-900/50 border-b-2 border-purple-500/20'
                          : 'bg-gradient-to-br from-slate-200/50 to-slate-300/50'
                      }`}>
                      {project.image.startsWith('/') ? (
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <span className="text-8xl group-hover:scale-105 transition-transform duration-300">
                          {project.image}
                        </span>
                      )}
                    </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>

                <p
                  className={`${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  } mb-6 leading-relaxed`}
                >
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className={`text-xs px-3 py-1 rounded-full ${
                        isDark
                          ? 'bg-slate-700/50 border border-purple-500/30 text-slate-300'
                          : 'bg-slate-200/70 text-slate-700'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-700/20">
                  <div className="flex items-center gap-2 text-purple-400 font-medium">
                    <FiExternalLink size={16} />
                    <span>Open Project</span>
                  </div>

                  {/* GitHub Button */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2 text-slate-400 hover:text-purple-400 transition-colors"
                  >
                    <FaGithub size={18} />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}