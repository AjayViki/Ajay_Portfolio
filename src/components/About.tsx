"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { User, GraduationCap, MapPin, Clock, Award, Briefcase } from "lucide-react";
import { personalInfo, achievements } from "@/lib/data";

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 bg-dark-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-primary-400 text-sm font-semibold tracking-wider uppercase">About Me</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2">
              Professional Summary
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Info Cards */}
          <AnimatedSection>
            <div className="space-y-4">
              <div className="p-6 rounded-2xl bg-dark-100/50 border border-white/5 hover:border-primary-500/20 transition-all group">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary-500/10 text-primary-400 group-hover:bg-primary-500/20 transition-all">
                    <User size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">Who I Am</h3>
                    <p className="text-gray-400 leading-relaxed">{personalInfo.summary}</p>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-dark-100/50 border border-white/5 hover:border-primary-500/20 transition-all group">
                  <div className="flex items-center gap-3 mb-3">
                    <GraduationCap size={20} className="text-primary-400" />
                    <span className="text-gray-300 font-medium">Education</span>
                  </div>
                  <p className="text-gray-400 text-sm">{personalInfo.education}</p>
                </div>

                <div className="p-5 rounded-2xl bg-dark-100/50 border border-white/5 hover:border-primary-500/20 transition-all group">
                  <div className="flex items-center gap-3 mb-3">
                    <MapPin size={20} className="text-primary-400" />
                    <span className="text-gray-300 font-medium">Location</span>
                  </div>
                  <p className="text-gray-400 text-sm">{personalInfo.location}</p>
                </div>

                <div className="p-5 rounded-2xl bg-dark-100/50 border border-white/5 hover:border-primary-500/20 transition-all group">
                  <div className="flex items-center gap-3 mb-3">
                    <Clock size={20} className="text-green-400" />
                    <span className="text-gray-300 font-medium">Availability</span>
                  </div>
                  <p className="text-green-400 text-sm font-medium">{personalInfo.noticePeriod} Joining</p>
                </div>

                <div className="p-5 rounded-2xl bg-dark-100/50 border border-white/5 hover:border-primary-500/20 transition-all group">
                  <div className="flex items-center gap-3 mb-3">
                    <Briefcase size={20} className="text-primary-400" />
                    <span className="text-gray-300 font-medium">Experience</span>
                  </div>
                  <p className="text-gray-400 text-sm">2+ Years MERN Stack</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right Column - Achievements */}
          <AnimatedSection>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-primary-950/50 to-dark-100/50 border border-primary-500/10">
              <div className="flex items-center gap-3 mb-6">
                <Award size={24} className="text-primary-400" />
                <h3 className="text-xl font-bold text-white">Key Achievements</h3>
              </div>
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-primary-500 shrink-0" />
                    <p className="text-gray-300 leading-relaxed">{achievement}</p>
                  </motion.div>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/5">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-400">5+</div>
                  <div className="text-xs text-gray-500 mt-1">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-400">2+</div>
                  <div className="text-xs text-gray-500 mt-1">Years Exp</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-400">AI</div>
                  <div className="text-xs text-gray-500 mt-1">Specialized</div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
