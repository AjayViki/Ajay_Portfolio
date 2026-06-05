"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Send, ExternalLink, Briefcase, GraduationCap } from "lucide-react";
import { personalInfo } from "@/lib/data";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: "from-red-500/20 to-orange-500/20",
    iconColor: "text-red-400",
  },
  {
    icon: Phone,
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
    color: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-400",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/AjayViki",
    href: personalInfo.github,
    color: "from-gray-500/20 to-gray-600/20",
    iconColor: "text-gray-400",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/ajay-balaraman",
    href: personalInfo.linkedin,
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-dark-300 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 text-sm font-semibold tracking-wider uppercase">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2">
            Let&apos;s Work Together
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            I&apos;m currently available for immediate joining. Open to full-time MERN Stack and AI Integration roles.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {contactLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -2 }}
                className={`group p-6 rounded-2xl bg-gradient-to-br ${link.color} border border-white/5 hover:border-white/15 transition-all`}
              >
                <div className={`p-3 rounded-xl bg-dark-300/80 w-fit mb-4 ${link.iconColor}`}>
                  <link.icon size={24} />
                </div>
                <h3 className="text-white font-semibold mb-1">{link.label}</h3>
                <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">{link.value}</p>
              </motion.a>
            ))}
          </motion.div>

          {/* Quick Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-gradient-to-br from-primary-950/50 to-dark-100/50 border border-primary-500/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-primary-500/10">
                <Send size={24} className="text-primary-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Quick Facts</h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-dark-100/50 border border-white/5">
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-primary-400" />
                  <span className="text-gray-300">Location</span>
                </div>
                <span className="text-white font-medium">{personalInfo.location}</span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-dark-100/50 border border-white/5">
                <div className="flex items-center gap-3">
                  <Briefcase size={18} className="text-green-400" />
                  <span className="text-gray-300">Availability</span>
                </div>
                <span className="text-green-400 font-medium">{personalInfo.noticePeriod}</span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-dark-100/50 border border-white/5">
                <div className="flex items-center gap-3">
                  <GraduationCap size={18} className="text-purple-400" />
                  <span className="text-gray-300">Education</span>
                </div>
                <span className="text-white font-medium text-sm text-right">BCA, K.S.R. College</span>
              </div>
            </div>

            <a
              href={`mailto:${personalInfo.email}?subject=Job Opportunity - MERN Developer`}
              className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold hover:from-primary-500 hover:to-primary-600 transition-all shadow-lg shadow-primary-600/25"
            >
              <Mail size={18} />
              Send Job Opportunity
              <ExternalLink size={16} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
