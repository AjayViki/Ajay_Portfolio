"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Code2, 
  Layers, 
  Server, 
  Brain, 
  Wrench, 
  Shield,
  Terminal,
  Database,
  GitBranch,
  Cpu
} from "lucide-react";
import { skills } from "@/lib/data";

const skillCategories = [
  {
    title: "Languages",
    icon: Code2,
    skills: skills.languages,
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400",
  },
  {
    title: "Frontend",
    icon: Layers,
    skills: skills.frontend,
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-400",
  },
  {
    title: "Backend",
    icon: Server,
    skills: skills.backend,
    color: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-400",
  },
  {
    title: "AI & ML",
    icon: Brain,
    skills: skills.ai,
    color: "from-orange-500/20 to-red-500/20",
    iconColor: "text-orange-400",
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: skills.tools,
    color: "from-yellow-500/20 to-amber-500/20",
    iconColor: "text-yellow-400",
  },
  {
    title: "Principles",
    icon: Shield,
    skills: skills.principles,
    color: "from-indigo-500/20 to-violet-500/20",
    iconColor: "text-indigo-400",
  },
];

const techIcons: Record<string, React.ReactNode> = {
  "HTML5": <Terminal size={14} />,
  "CSS3": <Layers size={14} />,
  "JavaScript": <Code2 size={14} />,
  "TypeScript": <Code2 size={14} />,
  "React.js": <Cpu size={14} />,
  "Next.js": <Cpu size={14} />,
  "Node.js": <Server size={14} />,
  "MongoDB": <Database size={14} />,
  "PostgreSQL": <Database size={14} />,
  "Git": <GitBranch size={14} />,
  "GitHub": <GitBranch size={14} />,
  "OpenAI": <Brain size={14} />,
  "RAG": <Brain size={14} />,
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 bg-dark-400 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary-600/10 rounded-full blur-[128px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 text-sm font-semibold tracking-wider uppercase">Technical Arsenal</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2">
            Skills & Technologies
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Full-stack expertise with modern AI integration capabilities
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className={`p-6 rounded-2xl bg-gradient-to-br ${category.color} border border-white/5 backdrop-blur-sm hover:border-white/10 transition-all`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`p-2.5 rounded-xl bg-dark-300/80 ${category.iconColor}`}>
                  <category.icon size={22} />
                </div>
                <h3 className="text-lg font-bold text-white">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-300/80 border border-white/5 text-gray-300 text-sm hover:border-primary-500/30 hover:text-white transition-all cursor-default"
                  >
                    {techIcons[skill] || <Code2 size={14} />}
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI Highlight Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-primary-950/80 to-purple-950/80 border border-primary-500/20"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="p-4 rounded-2xl bg-primary-500/10">
              <Brain size={40} className="text-primary-400" />
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-white mb-2">AI Integration Specialist</h3>
              <p className="text-gray-400">
                Recently upskilled in AI integrations including OpenAI APIs, Retrieval-Augmented Generation (RAG), 
                vector embeddings, and cosine similarity-based document retrieval. Built production-ready AI chatbots 
                with real-time streaming responses.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
