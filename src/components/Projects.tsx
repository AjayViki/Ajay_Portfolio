"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Brain, Layers, Code2, ChevronRight, Sparkles, Lock, Building2 } from "lucide-react";
import { projects } from "@/lib/data";

const categories = ["All", "AI", "Full Stack", "Frontend"];

const categoryIcons = {
  "AI": Brain,
  "Full Stack": Layers,
  "Frontend": Code2,
};

const categoryColors = {
  "AI": "from-orange-500/20 to-red-500/20 border-orange-500/20",
  "Full Stack": "from-blue-500/20 to-cyan-500/20 border-blue-500/20",
  "Frontend": "from-green-500/20 to-emerald-500/20 border-green-500/20",
};

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 bg-dark-300 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-primary-400 text-sm font-semibold tracking-wider uppercase">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2">
            Featured Projects
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Production-ready applications built with MERN stack and AI integrations
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-primary-600 text-white shadow-lg shadow-primary-600/25"
                  : "bg-dark-100 text-gray-400 hover:text-white hover:bg-dark-200 border border-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const Icon = categoryIcons[project.category as keyof typeof categoryIcons] || Code2;
              const gradientClass = categoryColors[project.category as keyof typeof categoryColors] || "from-gray-500/20 to-gray-600/20 border-gray-500/20";

              return (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className={`group relative p-6 sm:p-8 rounded-2xl bg-gradient-to-br ${gradientClass} border backdrop-blur-sm hover:shadow-xl transition-all overflow-hidden`}
                >
                  {/* Badges */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
                    {project.category === "AI" && (
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-400 text-xs font-semibold">
                        <Sparkles size={12} />
                        AI Powered
                      </div>
                    )}
                    {!project.hasCode && (
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-500/20 border border-gray-500/30 text-gray-400 text-xs font-medium">
                        <Lock size={12} />
                        Private Source
                      </div>
                    )}
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2.5 rounded-xl bg-dark-300/80">
                        <Icon size={22} className="text-primary-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{project.title}</h3>
                        <p className="text-sm text-gray-400">{project.subtitle}</p>
                      </div>
                    </div>

                    {/* Company badge for private projects */}
                    {!project.hasCode && (
                      <div className="flex items-center gap-2 mb-3 px-3 py-1.5 rounded-lg bg-dark-100/50 border border-white/5 w-fit">
                        <Building2 size={14} className="text-gray-400" />
                        <span className="text-xs text-gray-400">{project.company} — Client Project</span>
                      </div>
                    )}

                    <p className="text-gray-400 mb-4 leading-relaxed text-sm">
                      {project.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2 mb-6">
                      {project.features.slice(0, 3).map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                          <ChevronRight size={14} className="text-primary-500 mt-1 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-dark-300/80 border border-white/5 text-gray-300 text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-4">
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                        >
                          <Github size={16} />
                          <span>Source Code</span>
                        </a>
                      ) : (
                        <span className="flex items-center gap-2 text-sm text-gray-600 cursor-default">
                          <Lock size={16} />
                          <span>Private Repository</span>
                        </span>
                      )}
                      {project.demo ? (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-primary-400 hover:text-primary-300 transition-colors"
                        >
                          <ExternalLink size={16} />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        <span className="flex items-center gap-2 text-sm text-gray-600 cursor-default">
                          <ExternalLink size={16} />
                          <span>Internal Deploy</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Hover Glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-primary-500/5 to-transparent pointer-events-none" />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
