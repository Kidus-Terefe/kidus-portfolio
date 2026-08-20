import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { GraduationCap, Award, BookOpen, CheckCircle2, Calendar, MapPin, Sparkles } from 'lucide-react';

export default function About() {
  const { education, skills } = portfolioData;

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider border border-indigo-100 dark:border-indigo-900/50">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background & Bio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Driven by Engineering & Innovation
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            A strong theoretical and practical grounding in software design principles, algorithms, and full-stack engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Education Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <GraduationCap className="w-5 h-5 text-indigo-500" />
              <span>Education Timeline</span>
            </h3>

            <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 before:h-full before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
              {education.map((edu, idx) => (
                <div key={idx} className="relative pl-10 group">
                  {/* Timeline Dot */}
                  <div className="absolute left-2.5 top-1.5 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white dark:bg-slate-900 border-2 border-indigo-600 dark:border-indigo-400 group-hover:scale-125 transition-transform"></div>

                  {/* Card Content */}
                  <div className="glass-card p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 transition-all">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                          {edu.institution}
                        </h4>
                        <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                          {edu.degree}
                        </p>
                      </div>

                      <div className="flex flex-col items-end">
                        <div className="inline-flex items-center space-x-1 text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">
                          <Calendar className="w-3 h-3" />
                          <span>{edu.period}</span>
                        </div>
                        {edu.honors && (
                          <span className="mt-1 text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-900/50">
                            ⭐ {edu.honors} ({edu.gpa})
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-1.5 text-xs text-slate-500 dark:text-slate-400 mb-3">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{edu.location}</span>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      {edu.description}
                    </p>

                    <div className="space-y-1.5 border-t border-slate-100 dark:border-slate-800 pt-3">
                      {edu.highlights.map((item, hIdx) => (
                        <div key={hIdx} className="flex items-start space-x-2 text-xs text-slate-600 dark:text-slate-400">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Coursework & Core Philosophy */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Relevant Coursework Card */}
            <div className="glass-card p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800/80">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2 mb-4">
                <BookOpen className="w-5 h-5 text-indigo-500" />
                <span>Relevant Coursework</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                Rigorous university coursework forming the backbone of my software architecture principles:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {skills.coursework.map((course, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-100/70 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 flex items-center space-x-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-indigo-400 transition-colors"
                  >
                    <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                    <span>{course}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Engineering Values Card */}
            <div className="glass-card p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-gradient-to-br from-indigo-50/50 via-white to-cyan-50/30 dark:from-slate-900/90 dark:via-slate-900 dark:to-indigo-950/30">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2 mb-3">
                <Sparkles className="w-5 h-5 text-indigo-500" />
                <span>Engineering Philosophy</span>
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start space-x-2.5">
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 text-base">01.</span>
                  <div>
                    <strong className="text-slate-900 dark:text-white">Clean OOP & Modularity:</strong> Embracing encapsulation, loose coupling, and clean repository patterns for resilient maintainability.
                  </div>
                </li>
                <li className="flex items-start space-x-2.5">
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 text-base">02.</span>
                  <div>
                    <strong className="text-slate-900 dark:text-white">Data Integrity & Design:</strong> Crafting normalized relational schemas (MySQL) and flexible document models (MongoDB) with robust constraints.
                  </div>
                </li>
                <li className="flex items-start space-x-2.5">
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 text-base">03.</span>
                  <div>
                    <strong className="text-slate-900 dark:text-white">Applied AI & Product Impact:</strong> Leveraging generative AI pipelines and batch processing to solve real-world logistical workflows.
                  </div>
                </li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
