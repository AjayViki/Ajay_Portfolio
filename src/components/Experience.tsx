"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, ChevronRight } from "lucide-react";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-dark-400 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary-600/10 rounded-full blur-[128px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 text-sm font-semibold tracking-wider uppercase">Career</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2">
            Work Experience
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experience.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Timeline Line */}
              {index < experience.length - 1 && (
                <div className="absolute left-6 top-16 bottom-0 w-px bg-gradient-to-b from-primary-500/50 to-transparent" />
              )}

              <div className="flex gap-6">
                {/* Timeline Dot */}
                <div className="relative z-10 shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center shadow-lg shadow-primary-600/25">
                    <Briefcase size={20} className="text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pb-12">
                  <div className="p-6 sm:p-8 rounded-2xl bg-dark-100/50 border border-white/5 hover:border-primary-500/20 transition-all">
                    <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-primary-400" />
                        {job.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-primary-400" />
                        {job.location}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-1">{job.role}</h3>
                    <p className="text-primary-400 font-medium mb-6">{job.company}</p>

                    <ul className="space-y-3">
                      {job.highlights.map((highlight, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-start gap-3 text-gray-300"
                        >
                          <ChevronRight size={16} className="text-primary-500 mt-1 shrink-0" />
                          <span className="leading-relaxed">{highlight}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
